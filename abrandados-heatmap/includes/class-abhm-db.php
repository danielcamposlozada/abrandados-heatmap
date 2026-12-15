<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class ABHM_DB {

	const DB_VERSION = '2';
	const CRON_HOOK  = 'abhm_hourly_aggregate';
	const RAW_DAYS   = 30;

	public static function table( string $name ): string {
		global $wpdb;
		return $wpdb->prefix . 'abhm_' . $name;
	}

	public static function install(): void {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		$charset = $wpdb->get_charset_collate();
		$events  = self::table( 'events' );
		$cells   = self::table( 'cells' );

		// Eventos crudos: se borran a los RAW_DAYS dias.
		dbDelta( "CREATE TABLE {$events} (
			id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
			created_at DATETIME NOT NULL,
			sid CHAR(20) NOT NULL,
			page_key CHAR(32) NOT NULL,
			layout_ver SMALLINT UNSIGNED NOT NULL DEFAULT 1,
			device TINYINT UNSIGNED NOT NULL DEFAULT 0,
			type TINYINT UNSIGNED NOT NULL,
			x SMALLINT UNSIGNED NOT NULL DEFAULT 0,
			y INT UNSIGNED NOT NULL DEFAULT 0,
			selector VARCHAR(190) NOT NULL DEFAULT '',
			PRIMARY KEY  (id),
			KEY created_at (created_at),
			KEY page_dev (page_key, device, created_at)
		) {$charset};" );

		// Agregados por hora/celda: se conservan.
		dbDelta( "CREATE TABLE {$cells} (
			bucket DATETIME NOT NULL,
			page_key CHAR(32) NOT NULL,
			layout_ver SMALLINT UNSIGNED NOT NULL DEFAULT 1,
			device TINYINT UNSIGNED NOT NULL,
			type TINYINT UNSIGNED NOT NULL,
			cx SMALLINT UNSIGNED NOT NULL,
			cy INT UNSIGNED NOT NULL,
			hits INT UNSIGNED NOT NULL DEFAULT 0,
			PRIMARY KEY  (bucket, page_key, layout_ver, device, type, cx, cy)
		) {$charset};" );

		// Paginas vistas: para mostrar la ruta y no solo el hash.
		$pages = self::table( 'pages' );
		dbDelta( "CREATE TABLE {$pages} (
			page_key CHAR(32) NOT NULL,
			path VARCHAR(190) NOT NULL,
			last_seen DATETIME NOT NULL,
			PRIMARY KEY  (page_key)
		) {$charset};" );

		update_option( 'abhm_db_version', self::DB_VERSION );
		if ( ! wp_next_scheduled( self::CRON_HOOK ) ) {
			wp_schedule_event( time() + 300, 'hourly', self::CRON_HOOK );
		}
	}

	public static function maybe_upgrade(): void {
		if ( get_option( 'abhm_db_version' ) !== self::DB_VERSION ) {
			self::install();
		}
	}

	public static function unschedule(): void {
		wp_clear_scheduled_hook( self::CRON_HOOK );
	}
}
