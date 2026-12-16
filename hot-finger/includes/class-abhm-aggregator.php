<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Agrega eventos nuevos (cada uno una sola vez, por id), unifica dias viejos y aplica retencion. */
class ABHM_Aggregator {

	public static function init(): void {
		add_action( ABHM_DB::CRON_HOOK, array( __CLASS__, 'run' ) );
	}

	/** Para el panel: agrega si hace mas de 45 s que no corre. */
	public static function run_if_stale(): void {
		if ( time() - (int) get_option( 'abhm_last_run', 0 ) > 45 ) {
			self::run();
		}
	}

	public static function run(): void {
		global $wpdb;
		$lock = 'abhm_agg_' . $wpdb->prefix;
		if ( ! (int) $wpdb->get_var( $wpdb->prepare( 'SELECT GET_LOCK(%s, 0)', $lock ) ) ) {
			return;
		}
		try {
			$ev    = ABHM_DB::table( 'events' );
			$cells = ABHM_DB::table( 'cells' );
			$secs  = ABHM_DB::table( 'secs' );
			$elems = ABHM_DB::table( 'elems' );
			$last  = (int) get_option( 'abhm_last_id', 0 );
			$max   = (int) $wpdb->get_var( $wpdb->prepare( "SELECT MAX(id) FROM {$ev} WHERE id > %d", $last ) );
			if ( $max > $last ) {
				$w = $wpdb->prepare( 'id > %d AND id <= %d', $last, $max );
				$wpdb->query( "INSERT INTO {$cells} (bucket, page_key, layout_ver, device, type, cx, cy, hits)
					SELECT DATE_FORMAT(created_at, '%Y-%m-%d %H:00:00'), page_key, layout_ver, device, type, FLOOR(x / 10), FLOOR(y / 20), SUM(n)
					FROM {$ev} WHERE {$w} AND type IN (1,2,3,4,6)
					GROUP BY 1, page_key, layout_ver, device, type, 6, 7
					ON DUPLICATE KEY UPDATE hits = hits + VALUES(hits)" );
				$wpdb->query( "INSERT INTO {$secs} (bucket, page_key, layout_ver, device, sec_hash, sec, views, dwell, clicks, rage, dead)
					SELECT DATE(created_at), page_key, layout_ver, device, LEFT(MD5(sec), 16), MAX(sec), SUM(type = 5), SUM(y), 0, 0, 0
					FROM {$ev} WHERE {$w} AND type IN (5,7) AND sec <> ''
					GROUP BY 1, page_key, layout_ver, device, 5
					ON DUPLICATE KEY UPDATE views = views + VALUES(views), dwell = dwell + VALUES(dwell)" );
				$wpdb->query( "INSERT INTO {$secs} (bucket, page_key, layout_ver, device, sec_hash, sec, views, dwell, clicks, rage, dead)
					SELECT DATE(created_at), page_key, layout_ver, device, LEFT(MD5(sec), 16), MAX(sec), 0, 0, SUM(type = 1), SUM(type = 2), SUM(type = 4)
					FROM {$ev} WHERE {$w} AND type IN (1,2,4) AND sec <> ''
					GROUP BY 1, page_key, layout_ver, device, 5
					ON DUPLICATE KEY UPDATE clicks = clicks + VALUES(clicks), rage = rage + VALUES(rage), dead = dead + VALUES(dead)" );
				$wpdb->query( "INSERT INTO {$elems} (bucket, page_key, device, sel_hash, selector, clicks, rage, dead)
					SELECT DATE(created_at), page_key, device, LEFT(MD5(selector), 16), MAX(selector), SUM(type = 1), SUM(type = 2), SUM(type = 4)
					FROM {$ev} WHERE {$w} AND type IN (1,2,4) AND selector <> ''
					GROUP BY 1, page_key, device, 4
					ON DUPLICATE KEY UPDATE clicks = clicks + VALUES(clicks), rage = rage + VALUES(rage), dead = dead + VALUES(dead)" );
				update_option( 'abhm_last_id', $max, false );
			}
			update_option( 'abhm_last_run', time(), false );

			if ( time() - (int) get_option( 'abhm_maint_ts', 0 ) > 3600 ) {
				update_option( 'abhm_maint_ts', time(), false );
				self::maintain();
			}
			if ( time() - (int) get_option( 'abhm_alert_ts', 0 ) > 6 * 3600 ) {
				update_option( 'abhm_alert_ts', time(), false );
				ABHM_Alerts::check();
			}
		} finally {
			$wpdb->query( $wpdb->prepare( 'SELECT RELEASE_LOCK(%s)', $lock ) );
		}
	}

	/** Retencion y unificacion de dias viejos (cada hora). */
	private static function maintain(): void {
		global $wpdb;
		$ev    = ABHM_DB::table( 'events' );
		$cells = ABHM_DB::table( 'cells' );
		$days  = max( 7, (int) get_option( 'abhm_raw_days', ABHM_DB::RAW_DAYS ) );
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$ev} WHERE id <= %d AND created_at < DATE_SUB(UTC_TIMESTAMP(), INTERVAL %d DAY) LIMIT 20000", (int) get_option( 'abhm_last_id', 0 ), $days ) );
		foreach ( array( 'secs', 'elems' ) as $t ) {
			$wpdb->query( 'DELETE FROM ' . ABHM_DB::table( $t ) . ' WHERE bucket < DATE_SUB(UTC_TIMESTAMP(), INTERVAL 400 DAY) LIMIT 20000' );
		}
		// Unifica horas de mas de 3 dias en una fila por dia (un dia por pasada).
		$cut = gmdate( 'Y-m-d H:00:00', time() - 3 * DAY_IN_SECONDS );
		$day = $wpdb->get_var( $wpdb->prepare( "SELECT DATE(MIN(bucket)) FROM {$cells} WHERE bucket < %s AND TIME(bucket) <> '00:00:00'", $cut ) );
		if ( $day ) {
			$wpdb->query( 'START TRANSACTION' );
			$a = $wpdb->query( $wpdb->prepare( "INSERT INTO {$cells} (bucket, page_key, layout_ver, device, type, cx, cy, hits)
				SELECT DATE(bucket), page_key, layout_ver, device, type, cx, cy, SUM(hits) FROM {$cells}
				WHERE DATE(bucket) = %s AND bucket < %s AND TIME(bucket) <> '00:00:00'
				GROUP BY 1, page_key, layout_ver, device, type, cx, cy
				ON DUPLICATE KEY UPDATE hits = hits + VALUES(hits)", $day, $cut ) );
			$b = $wpdb->query( $wpdb->prepare( "DELETE FROM {$cells} WHERE DATE(bucket) = %s AND bucket < %s AND TIME(bucket) <> '00:00:00'", $day, $cut ) );
			if ( $a === false || $b === false ) {
				$wpdb->query( 'ROLLBACK' );
			} else {
				$wpdb->query( 'COMMIT' );
			}
		}
	}
}
