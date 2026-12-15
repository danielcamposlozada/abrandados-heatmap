<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class ABHM_DB {

	const DB_VERSION = '3';
	const CRON_HOOK  = 'abhm_hourly_aggregate'; // nombre historico; ahora corre cada 5 min
	const SNAP_HOOK  = 'abhm_snapshot_cron';
	const RAW_DAYS   = 30;

	public static function table( string $name ): string {
		global $wpdb;
		return $wpdb->prefix . 'abhm_' . $name;
	}

	public static function install(): void {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		$c = $wpdb->get_charset_collate();
		$t = array();
		foreach ( array( 'events', 'cells', 'pages', 'secs', 'elems', 'snaps' ) as $n ) {
			$t[ $n ] = self::table( $n );
		}

		// Eventos crudos (se borran a los RAW_DAYS dias).
		// type: 1 clic, 2 clic en vano, 3 scroll, 4 clic muerto, 5 tiempo en seccion (1a vez), 6 movimiento, 7 tiempo extra en seccion
		dbDelta( "CREATE TABLE {$t['events']} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			created_at DATETIME NOT NULL,
			sid CHAR(20) NOT NULL,
			page_key CHAR(32) NOT NULL,
			layout_ver SMALLINT UNSIGNED NOT NULL DEFAULT 1,
			device TINYINT UNSIGNED NOT NULL DEFAULT 0,
			type TINYINT UNSIGNED NOT NULL,
			x SMALLINT UNSIGNED NOT NULL DEFAULT 0,
			y INT UNSIGNED NOT NULL DEFAULT 0,
			n SMALLINT UNSIGNED NOT NULL DEFAULT 1,
			selector VARCHAR(190) NOT NULL DEFAULT '',
			sec VARCHAR(120) NOT NULL DEFAULT '',
			PRIMARY KEY  (id),
			KEY created_at (created_at),
			KEY page_dev (page_key, device, created_at)
		) {$c};" );

		// Celdas de calor (hora; los dias viejos se unifican en una sola fila por dia).
		dbDelta( "CREATE TABLE {$t['cells']} (
			bucket DATETIME NOT NULL,
			page_key CHAR(32) NOT NULL,
			layout_ver SMALLINT UNSIGNED NOT NULL DEFAULT 1,
			device TINYINT UNSIGNED NOT NULL,
			type TINYINT UNSIGNED NOT NULL,
			cx SMALLINT UNSIGNED NOT NULL,
			cy INT UNSIGNED NOT NULL,
			hits INT UNSIGNED NOT NULL DEFAULT 0,
			PRIMARY KEY  (bucket, page_key, layout_ver, device, type, cx, cy)
		) {$c};" );

		dbDelta( "CREATE TABLE {$t['pages']} (
			page_key CHAR(32) NOT NULL,
			path VARCHAR(190) NOT NULL,
			last_seen DATETIME NOT NULL,
			PRIMARY KEY  (page_key)
		) {$c};" );

		// Secciones (por dia).
		dbDelta( "CREATE TABLE {$t['secs']} (
			bucket DATETIME NOT NULL,
			page_key CHAR(32) NOT NULL,
			layout_ver SMALLINT UNSIGNED NOT NULL DEFAULT 1,
			device TINYINT UNSIGNED NOT NULL,
			sec_hash CHAR(16) NOT NULL,
			sec VARCHAR(120) NOT NULL,
			views INT UNSIGNED NOT NULL DEFAULT 0,
			dwell BIGINT UNSIGNED NOT NULL DEFAULT 0,
			clicks INT UNSIGNED NOT NULL DEFAULT 0,
			rage INT UNSIGNED NOT NULL DEFAULT 0,
			dead INT UNSIGNED NOT NULL DEFAULT 0,
			PRIMARY KEY  (bucket, page_key, layout_ver, device, sec_hash)
		) {$c};" );

		// Elementos (por dia).
		dbDelta( "CREATE TABLE {$t['elems']} (
			bucket DATETIME NOT NULL,
			page_key CHAR(32) NOT NULL,
			device TINYINT UNSIGNED NOT NULL,
			sel_hash CHAR(16) NOT NULL,
			selector VARCHAR(190) NOT NULL,
			clicks INT UNSIGNED NOT NULL DEFAULT 0,
			rage INT UNSIGNED NOT NULL DEFAULT 0,
			dead INT UNSIGNED NOT NULL DEFAULT 0,
			PRIMARY KEY  (bucket, page_key, device, sel_hash)
		) {$c};" );

		// Capturas de pagina (HTML comprimido, sin scripts).
		dbDelta( "CREATE TABLE {$t['snaps']} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			page_key CHAR(32) NOT NULL,
			created_at DATETIME NOT NULL,
			hash CHAR(32) NOT NULL,
			bytes INT UNSIGNED NOT NULL DEFAULT 0,
			html LONGBLOB NOT NULL,
			PRIMARY KEY  (id),
			KEY page_time (page_key, created_at)
		) {$c};" );

		update_option( 'abhm_db_version', self::DB_VERSION );
		self::reschedule();
	}

	public static function reschedule(): void {
		wp_clear_scheduled_hook( self::CRON_HOOK );
		wp_clear_scheduled_hook( self::SNAP_HOOK );
		wp_schedule_event( time() + 120, 'abhm_5min', self::CRON_HOOK );
		wp_schedule_event( time() + 600, 'hourly', self::SNAP_HOOK );
	}

	public static function maybe_upgrade(): void {
		if ( get_option( 'abhm_db_version' ) !== self::DB_VERSION ) {
			self::install();
		}
	}

	public static function unschedule(): void {
		wp_clear_scheduled_hook( self::CRON_HOOK );
		wp_clear_scheduled_hook( self::SNAP_HOOK );
	}
}
