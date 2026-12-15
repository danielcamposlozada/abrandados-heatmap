<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Cron horario: pasa eventos crudos a celdas agregadas y borra los viejos. */
class ABHM_Aggregator {

	public static function init(): void {
		add_action( ABHM_DB::CRON_HOOK, array( __CLASS__, 'run' ) );
	}

	public static function run(): void {
		global $wpdb;
		$ev    = ABHM_DB::table( 'events' );
		$cells = ABHM_DB::table( 'cells' );
		$last  = (int) get_option( 'abhm_last_id', 0 );
		// Solo horas completas, para no contar dos veces una hora abierta.
		$limit = gmdate( 'Y-m-d H:00:00' );
		$max   = (int) $wpdb->get_var( $wpdb->prepare( "SELECT MAX(id) FROM {$ev} WHERE id > %d AND created_at < %s", $last, $limit ) );
		if ( $max > $last ) {
			$wpdb->query( $wpdb->prepare(
				"INSERT INTO {$cells} (bucket, page_key, layout_ver, device, type, cx, cy, hits)
				 SELECT DATE_FORMAT(created_at, '%%Y-%%m-%%d %%H:00:00'), page_key, layout_ver, device, type,
				        FLOOR(x / 10), FLOOR(y / 20), COUNT(*)
				 FROM {$ev} WHERE id > %d AND id <= %d
				 GROUP BY 1, page_key, layout_ver, device, type, 6, 7
				 ON DUPLICATE KEY UPDATE hits = hits + VALUES(hits)",
				$last, $max
			) );
			update_option( 'abhm_last_id', $max, false );
		}
		// Retencion de crudos (solo los ya agregados).
		$days = max( 7, (int) get_option( 'abhm_raw_days', ABHM_DB::RAW_DAYS ) );
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$ev} WHERE id <= %d AND created_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL %d DAY) LIMIT 5000", (int) get_option( 'abhm_last_id', 0 ), $days ) );
	}
}
