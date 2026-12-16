<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** API privada del panel (solo manage_options). */
class ABHM_Api {

	const RANGES = array( 'hour' => 3600, 'day' => 86400, 'week' => 604800, 'month' => 2592000, 'semester' => 15724800, 'year' => 31536000 );

	public static function init(): void {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
	}

	public static function routes(): void {
		$perm = function () {
			return current_user_can( 'manage_options' );
		};
		$g = array( 'data', 'sections', 'elements', 'funnel', 'alerts', 'notes', 'snaps', 'snap' );
		foreach ( $g as $name ) {
			register_rest_route( 'abhm/v1', '/' . $name, array( 'methods' => 'GET', 'callback' => array( __CLASS__, $name ), 'permission_callback' => $perm ) );
		}
		register_rest_route( 'abhm/v1', '/settings', array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'save' ), 'permission_callback' => $perm ) );
		register_rest_route( 'abhm/v1', '/notes', array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'note_add' ), 'permission_callback' => $perm ) );
		register_rest_route( 'abhm/v1', '/alerts/seen', array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'alerts_seen' ), 'permission_callback' => $perm ) );
		register_rest_route( 'abhm/v1', '/snap', array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'snap_take' ), 'permission_callback' => $perm ) );
	}

	/* ---------- utilidades ---------- */

	private static function win( WP_REST_Request $r ): array {
		$range = isset( self::RANGES[ $r['range'] ] ) ? $r['range'] : 'week';
		$dur   = self::RANGES[ $range ];
		$off   = max( 0, min( 3, (int) $r['offset'] ) );
		$until = time() - $off * $dur;
		return array( $range, gmdate( 'Y-m-d H:i:s', $until - $dur ), gmdate( 'Y-m-d H:i:s', $until ), $until - $dur, $until );
	}

	private static function dev( WP_REST_Request $r ): string {
		global $wpdb;
		return isset( $r['device'] ) && $r['device'] !== '' ? $wpdb->prepare( ' AND device = %d', (int) $r['device'] ) : '';
	}

	private static function pk( $v ): string {
		return preg_replace( '/[^a-f0-9]/', '', (string) $v );
	}

	private static function paths(): array {
		global $wpdb;
		$out = array();
		foreach ( (array) $wpdb->get_results( 'SELECT page_key, path FROM ' . ABHM_DB::table( 'pages' ), ARRAY_A ) as $x ) {
			$out[ $x['page_key'] ] = $x['path'];
		}
		return $out;
	}

	/* ---------- resumen, serie y celdas de una pagina ---------- */

	public static function data( WP_REST_Request $r ) {
		global $wpdb;
		ABHM_Aggregator::run_if_stale();
		$cells = ABHM_DB::table( 'cells' );
		list( $range, $since, $until, $ts0, $ts1 ) = self::win( $r );
		$dw = self::dev( $r );

		$rows = (array) $wpdb->get_results( $wpdb->prepare( "SELECT page_key, type, cx, SUM(hits) h FROM {$cells} WHERE bucket >= %s AND bucket < %s{$dw} GROUP BY page_key, type, cx", $since, $until ), ARRAY_A );
		$agg  = array();
		foreach ( $rows as $x ) {
			$k = $x['page_key'];
			if ( ! isset( $agg[ $k ] ) ) {
				$agg[ $k ] = array( 'views' => 0, 'clicks' => 0, 'rage' => 0, 'dead' => 0, 'depth_sum' => 0, 'reach50' => 0, 'reach90' => 0 );
			}
			$h = (int) $x['h'];
			switch ( (int) $x['type'] ) {
				case 1:
					$agg[ $k ]['clicks'] += $h;
					break;
				case 2:
					$agg[ $k ]['rage'] += $h;
					break;
				case 4:
					$agg[ $k ]['dead'] += $h;
					break;
				case 3:
					$agg[ $k ]['views']     += $h;
					$agg[ $k ]['depth_sum'] += $h * ( (int) $x['cx'] * 10 + 5 );
					$agg[ $k ]['reach50']   += (int) $x['cx'] >= 5 ? $h : 0;
					$agg[ $k ]['reach90']   += (int) $x['cx'] >= 9 ? $h : 0;
					break;
			}
		}
		$paths = self::paths();
		$pages = array();
		foreach ( $agg as $k => $a ) {
			$v       = max( 1, $a['views'] );
			$pages[] = array(
				'key' => $k, 'path' => isset( $paths[ $k ] ) ? $paths[ $k ] : '/', 'views' => $a['views'], 'clicks' => $a['clicks'],
				'rage' => $a['rage'], 'dead' => $a['dead'], 'scroll' => (int) round( $a['depth_sum'] / $v ),
				'r50' => (int) round( $a['reach50'] / $v * 100 ), 'r90' => (int) round( $a['reach90'] / $v * 100 ),
			);
		}
		usort( $pages, function ( $a, $b ) {
			return $b['views'] <=> $a['views'];
		} );

		// Serie temporal (para tendencias).
		$g = $range === 'hour' || $range === 'day' ? "DATE_FORMAT(bucket, '%%Y-%%m-%%d %%H:00')" : ( $range === 'semester' || $range === 'year' ? "DATE_FORMAT(bucket, '%%x-W%%v')" : "DATE_FORMAT(bucket, '%%Y-%%m-%%d')" );
		$sr = (array) $wpdb->get_results( $wpdb->prepare( "SELECT {$g} g, type, SUM(hits) h FROM {$cells} WHERE bucket >= %s AND bucket < %s AND type IN (1,2,3){$dw} GROUP BY 1, type ORDER BY 1", $since, $until ), ARRAY_A );
		$series = array();
		foreach ( $sr as $x ) {
			if ( ! isset( $series[ $x['g'] ] ) ) {
				$series[ $x['g'] ] = array( 't' => $x['g'], 'views' => 0, 'clicks' => 0, 'rage' => 0 );
			}
			$series[ $x['g'] ][ array( 1 => 'clicks', 2 => 'rage', 3 => 'views' )[ (int) $x['type'] ] ] += (int) $x['h'];
		}

		$out = array( 'pages' => $pages, 'series' => array_values( $series ), 'layout' => (int) get_option( 'abhm_layout_ver', 1 ), 'since' => $since, 'until' => $until,
			'notes' => array_values( array_filter( (array) get_option( 'abhm_notes', array() ), function ( $n ) use ( $ts0, $ts1 ) {
				return $n['ts'] >= $ts0 && $n['ts'] <= $ts1;
			} ) ) );
		if ( ! empty( $r['page'] ) ) {
			$pk  = self::pk( $r['page'] );
			$lv  = (int) get_option( 'abhm_layout_ver', 1 );
			$c   = (array) $wpdb->get_results( $wpdb->prepare( "SELECT type, cx, cy, SUM(hits) h FROM {$cells} WHERE page_key = %s AND layout_ver = %d AND bucket >= %s AND bucket < %s{$dw} GROUP BY type, cx, cy", $pk, $lv, $since, $until ), ARRAY_A );
			$out['cells'] = array();
			foreach ( $c as $x ) {
				$out['cells'][] = array( (int) $x['type'], (int) $x['cx'], (int) $x['cy'], (int) $x['h'] );
			}
		}
		return $out;
	}

	/* ---------- secciones ---------- */

	public static function sections( WP_REST_Request $r ) {
		global $wpdb;
		ABHM_Aggregator::run_if_stale();
		list( , $since, $until ) = self::win( $r );
		$pk  = self::pk( $r['page'] );
		$dw  = self::dev( $r );
		$day = gmdate( 'Y-m-d 00:00:00', strtotime( $since . ' UTC' ) );
		$s   = ABHM_DB::table( 'secs' );
		$lv  = (int) get_option( 'abhm_layout_ver', 1 );
		$rows = (array) $wpdb->get_results( $wpdb->prepare( "SELECT MAX(sec) sec, SUM(views) views, SUM(dwell) dwell, SUM(clicks) clicks, SUM(rage) rage, SUM(dead) dead FROM {$s} WHERE page_key = %s AND layout_ver = %d AND bucket >= %s AND bucket < %s{$dw} GROUP BY sec_hash", $pk, $lv, $day, $until ), ARRAY_A );
		$pv = (int) $wpdb->get_var( $wpdb->prepare( 'SELECT SUM(hits) FROM ' . ABHM_DB::table( 'cells' ) . " WHERE page_key = %s AND type = 3 AND layout_ver = %d AND bucket >= %s AND bucket < %s{$dw}", $pk, $lv, $since, $until ) );
		foreach ( $rows as &$x ) {
			foreach ( array( 'views', 'dwell', 'clicks', 'rage', 'dead' ) as $f ) {
				$x[ $f ] = (int) $x[ $f ];
			}
		}
		return array( 'sections' => $rows, 'page_views' => $pv );
	}

	/* ---------- ranking de elementos ---------- */

	public static function elements( WP_REST_Request $r ) {
		global $wpdb;
		ABHM_Aggregator::run_if_stale();
		list( , $since, $until ) = self::win( $r );
		$day = gmdate( 'Y-m-d 00:00:00', strtotime( $since . ' UTC' ) );
		$dw  = self::dev( $r );
		$pw  = ! empty( $r['page'] ) ? $wpdb->prepare( ' AND page_key = %s', self::pk( $r['page'] ) ) : '';
		$e   = ABHM_DB::table( 'elems' );
		$rows = (array) $wpdb->get_results( $wpdb->prepare( "SELECT page_key, MAX(selector) selector, SUM(clicks) clicks, SUM(rage) rage, SUM(dead) dead FROM {$e} WHERE bucket >= %s AND bucket < %s{$dw}{$pw} GROUP BY page_key, sel_hash ORDER BY clicks DESC LIMIT 200", $day, $until ), ARRAY_A );
		$paths = self::paths();
		$tot   = 0;
		foreach ( $rows as &$x ) {
			$x['path'] = isset( $paths[ $x['page_key'] ] ) ? $paths[ $x['page_key'] ] : '/';
			foreach ( array( 'clicks', 'rage', 'dead' ) as $f ) {
				$x[ $f ] = (int) $x[ $f ];
			}
			$tot += $x['clicks'];
		}
		return array( 'elements' => $rows, 'total_clicks' => $tot );
	}

	/* ---------- embudo (sin tocar carrito ni checkout) ---------- */

	public static function funnel( WP_REST_Request $r ) {
		global $wpdb;
		ABHM_Aggregator::run_if_stale();
		list( , $since, $until, $ts0, $ts1 ) = self::win( $r );
		$dw  = self::dev( $r );
		$c   = ABHM_DB::table( 'cells' );
		$p   = ABHM_DB::table( 'pages' );
		$e   = ABHM_DB::table( 'elems' );
		$all = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(hits) FROM {$c} WHERE type = 3 AND bucket >= %s AND bucket < %s{$dw}", $since, $until ) );
		$prod = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(c.hits) FROM {$c} c JOIN {$p} p ON p.page_key = c.page_key WHERE c.type = 3 AND c.bucket >= %s AND c.bucket < %s AND (p.path LIKE %s OR p.path LIKE %s)" . str_replace( 'device', 'c.device', $dw ), $since, $until, '%/producto/%', '%/product/%' ) );
		$cat  = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(c.hits) FROM {$c} c JOIN {$p} p ON p.page_key = c.page_key WHERE c.type = 3 AND c.bucket >= %s AND c.bucket < %s AND (p.path LIKE %s OR p.path LIKE %s OR p.path LIKE %s)" . str_replace( 'device', 'c.device', $dw ), $since, $until, '%/categoria/%', '%/tienda%', '%/category/%' ) );
		$day  = gmdate( 'Y-m-d 00:00:00', strtotime( $since . ' UTC' ) );
		$a2c  = (int) $wpdb->get_var( $wpdb->prepare( "SELECT SUM(clicks) FROM {$e} WHERE bucket >= %s AND bucket < %s AND selector LIKE %s{$dw}", $day, $until, '%add_to_cart%' ) );
		$orders = null;
		if ( function_exists( 'wc_get_orders' ) ) {
			$q = wc_get_orders( array( 'limit' => 1, 'paginate' => true, 'return' => 'ids', 'status' => array( 'wc-processing', 'wc-completed', 'wc-on-hold' ), 'date_created' => $ts0 . '...' . $ts1 ) );
			$orders = isset( $q->total ) ? (int) $q->total : null;
		}
		return array( 'views' => $all, 'categories' => $cat, 'products' => $prod, 'add_to_cart' => $a2c, 'orders' => $orders );
	}

	/* ---------- alertas y notas ---------- */

	public static function alerts() {
		return array_reverse( (array) get_option( 'abhm_alerts', array() ) );
	}

	public static function alerts_seen() {
		$l = (array) get_option( 'abhm_alerts', array() );
		foreach ( $l as &$a ) {
			$a['seen'] = true;
		}
		update_option( 'abhm_alerts', $l, false );
		return array_reverse( $l );
	}

	public static function notes() {
		return array_reverse( (array) get_option( 'abhm_notes', array() ) );
	}

	public static function note_add( WP_REST_Request $r ) {
		$p    = $r->get_json_params();
		$text = sanitize_text_field( (string) ( $p['text'] ?? '' ) );
		if ( $text === '' ) {
			return new WP_Error( 'abhm_note', 'Escribí una nota.', array( 'status' => 400 ) );
		}
		$ts = ! empty( $p['date'] ) ? strtotime( (string) $p['date'] . ' 12:00:00 UTC' ) : time();
		$l  = (array) get_option( 'abhm_notes', array() );
		$l[] = array( 'ts' => $ts ?: time(), 'text' => substr( $text, 0, 140 ) );
		usort( $l, function ( $a, $b ) {
			return $a['ts'] <=> $b['ts'];
		} );
		update_option( 'abhm_notes', array_slice( $l, -100 ), false );
		return self::notes();
	}

	/* ---------- capturas ---------- */

	public static function snaps( WP_REST_Request $r ) {
		global $wpdb;
		$s  = ABHM_DB::table( 'snaps' );
		$pw = ! empty( $r['page'] ) ? $wpdb->prepare( ' WHERE page_key = %s', self::pk( $r['page'] ) ) : '';
		$rows = (array) $wpdb->get_results( "SELECT id, page_key, created_at, bytes FROM {$s}{$pw} ORDER BY created_at DESC LIMIT 200", ARRAY_A );
		$paths = self::paths();
		foreach ( $rows as &$x ) {
			$x['id']    = (int) $x['id'];
			$x['bytes'] = (int) $x['bytes'];
			$x['path']  = isset( $paths[ $x['page_key'] ] ) ? $paths[ $x['page_key'] ] : '/';
			$x['ts']    = strtotime( $x['created_at'] . ' UTC' );
		}
		return $rows;
	}

	public static function snap( WP_REST_Request $r ) {
		global $wpdb;
		$row = $wpdb->get_row( $wpdb->prepare( 'SELECT id, page_key, created_at, html FROM ' . ABHM_DB::table( 'snaps' ) . ' WHERE id = %d', (int) $r['id'] ), ARRAY_A );
		if ( ! $row ) {
			return new WP_Error( 'abhm_nosnap', 'Captura no encontrada.', array( 'status' => 404 ) );
		}
		$html = @gzuncompress( $row['html'] );
		return array( 'id' => (int) $row['id'], 'created_at' => $row['created_at'], 'html' => $html === false ? '' : $html );
	}

	public static function snap_take( WP_REST_Request $r ) {
		$p    = $r->get_json_params();
		$path = isset( $p['path'] ) ? (string) $p['path'] : '';
		if ( $path === '' || $path[0] !== '/' ) {
			return new WP_Error( 'abhm_path', 'Ruta inválida.', array( 'status' => 400 ) );
		}
		$res = ABHM_Snap::capture( $path );
		return is_wp_error( $res ) ? new WP_Error( $res->get_error_code(), $res->get_error_message(), array( 'status' => 422 ) ) : $res;
	}

	/* ---------- ajustes ---------- */

	public static function save( WP_REST_Request $r ) {
		$p = $r->get_json_params();
		foreach ( array( 'enabled' => 'abhm_enabled', 'alert_email' => 'abhm_alert_email', 'snap_auto' => 'abhm_snap_auto' ) as $k => $o ) {
			if ( isset( $p[ $k ] ) ) {
				update_option( $o, $p[ $k ] ? 1 : 0 );
			}
		}
		if ( isset( $p['theme'] ) && in_array( $p['theme'], ABHM_Admin::THEMES, true ) ) {
			update_option( 'abhm_theme', $p['theme'], false );
		}
		if ( isset( $p['sample'] ) ) {
			update_option( 'abhm_sample', max( 1, min( 100, (int) $p['sample'] ) ) );
		}
		if ( isset( $p['raw_days'] ) ) {
			update_option( 'abhm_raw_days', max( 7, min( 365, (int) $p['raw_days'] ) ) );
		}
		if ( ! empty( $p['new_layout'] ) ) {
			$v = (int) get_option( 'abhm_layout_ver', 1 ) + 1;
			update_option( 'abhm_layout_ver', $v );
			$l = (array) get_option( 'abhm_notes', array() );
			$l[] = array( 'ts' => time(), 'text' => 'Nueva versión de diseño (v' . $v . ')' );
			update_option( 'abhm_notes', array_slice( $l, -100 ), false );
		}
		return ABHM_Admin::settings();
	}
}
