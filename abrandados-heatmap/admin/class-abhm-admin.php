<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Panel de administracion + API privada (solo manage_options). */
class ABHM_Admin {

	const RANGES = array( 'hour' => 3600, 'day' => 86400, 'week' => 604800, 'month' => 2592000, 'semester' => 15724800, 'year' => 31536000 );

	public static function init(): void {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
		if ( is_admin() ) {
			add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
			add_action( 'admin_enqueue_scripts', array( __CLASS__, 'assets' ) );
		}
	}

	public static function menu(): void {
		$icon_file = ABHM_DIR . 'assets/img/abrandados-icon.svg';
		$icon      = is_readable( $icon_file ) ? 'data:image/svg+xml;base64,' . base64_encode( (string) file_get_contents( $icon_file ) ) : 'dashicons-chart-area';
		// Posicion 2.7: justo debajo de Escritorio, visible aunque haya muchos plugins.
		add_menu_page( 'Abrandados Heatmap', 'Abrandados Heatmap', 'manage_options', 'abhm', array( __CLASS__, 'page' ), $icon, '2.7' );
	}

	public static function page(): void {
		echo '<div id="abhm-app" class="abhm"></div>';
	}

	public static function assets( string $hook ): void {
		if ( $hook !== 'toplevel_page_abhm' ) {
			return;
		}
		wp_enqueue_style( 'abhm-admin', ABHM_URL . 'assets/admin.css', array(), ABHM_VERSION );
		wp_enqueue_script( 'abhm-admin', ABHM_URL . 'assets/js/admin.js', array(), ABHM_VERSION, true );
		wp_add_inline_script( 'abhm-admin', 'window.ABHM_ADMIN=' . wp_json_encode( array(
			'api'      => esc_url_raw( rest_url( 'abhm/v1/' ) ),
			'nonce'    => wp_create_nonce( 'wp_rest' ),
			'home'     => home_url( '/' ),
			'settings' => self::settings(),
		) ) . ';', 'before' );
	}

	public static function settings(): array {
		return array(
			'enabled'  => (bool) get_option( 'abhm_enabled', 0 ),
			'sample'   => (int) get_option( 'abhm_sample', 100 ),
			'raw_days' => (int) get_option( 'abhm_raw_days', ABHM_DB::RAW_DAYS ),
			'layout'   => (int) get_option( 'abhm_layout_ver', 1 ),
			'killed'   => defined( 'ABHM_DISABLED' ) && ABHM_DISABLED,
		);
	}

	public static function routes(): void {
		$perm = function () {
			return current_user_can( 'manage_options' );
		};
		register_rest_route( 'abhm/v1', '/data', array( 'methods' => 'GET', 'callback' => array( __CLASS__, 'data' ), 'permission_callback' => $perm ) );
		register_rest_route( 'abhm/v1', '/settings', array( 'methods' => 'POST', 'callback' => array( __CLASS__, 'save' ), 'permission_callback' => $perm ) );
	}

	public static function save( WP_REST_Request $r ) {
		$p = $r->get_json_params();
		if ( isset( $p['enabled'] ) ) {
			update_option( 'abhm_enabled', $p['enabled'] ? 1 : 0 );
		}
		if ( isset( $p['sample'] ) ) {
			update_option( 'abhm_sample', max( 1, min( 100, (int) $p['sample'] ) ) );
		}
		if ( isset( $p['raw_days'] ) ) {
			update_option( 'abhm_raw_days', max( 7, min( 365, (int) $p['raw_days'] ) ) );
		}
		if ( ! empty( $p['new_layout'] ) ) {
			update_option( 'abhm_layout_ver', (int) get_option( 'abhm_layout_ver', 1 ) + 1 );
		}
		return self::settings();
	}

	/** Une celdas agregadas con eventos aun sin agregar. */
	public static function data( WP_REST_Request $r ) {
		global $wpdb;
		$cells = ABHM_DB::table( 'cells' );
		$ev    = ABHM_DB::table( 'events' );
		$pg    = ABHM_DB::table( 'pages' );
		$range = isset( self::RANGES[ $r['range'] ] ) ? $r['range'] : 'week';
		$since = gmdate( 'Y-m-d H:i:s', time() - self::RANGES[ $range ] );
		$sinceh = gmdate( 'Y-m-d H:00:00', time() - self::RANGES[ $range ] );
		$dev   = isset( $r['device'] ) && $r['device'] !== '' ? (int) $r['device'] : -1;
		$last  = (int) get_option( 'abhm_last_id', 0 );
		$dw    = $dev >= 0 ? $wpdb->prepare( ' AND device = %d', $dev ) : '';

		// Resumen por pagina (ultima version de diseno de cada una se mezcla: es un resumen).
		$rows = $wpdb->get_results( $wpdb->prepare( "SELECT page_key, type, cx, SUM(hits) h FROM {$cells} WHERE bucket >= %s{$dw} GROUP BY page_key, type, cx", $sinceh ), ARRAY_A );
		$raw  = $wpdb->get_results( $wpdb->prepare( "SELECT page_key, type, FLOOR(x/10) cx, COUNT(*) h FROM {$ev} WHERE id > %d AND created_at >= %s{$dw} GROUP BY page_key, type, 3", $last, $since ), ARRAY_A );
		$agg  = array();
		foreach ( array_merge( (array) $rows, (array) $raw ) as $x ) {
			$k = $x['page_key'];
			if ( ! isset( $agg[ $k ] ) ) {
				$agg[ $k ] = array( 'views' => 0, 'clicks' => 0, 'rage' => 0, 'depth_sum' => 0, 'reach50' => 0, 'reach90' => 0 );
			}
			$h = (int) $x['h'];
			if ( (int) $x['type'] === 1 ) {
				$agg[ $k ]['clicks'] += $h;
			} elseif ( (int) $x['type'] === 2 ) {
				$agg[ $k ]['rage'] += $h;
			} elseif ( (int) $x['type'] === 3 ) {
				$agg[ $k ]['views']     += $h;
				$agg[ $k ]['depth_sum'] += $h * ( (int) $x['cx'] * 10 + 5 );
				$agg[ $k ]['reach50']   += (int) $x['cx'] >= 5 ? $h : 0;
				$agg[ $k ]['reach90']   += (int) $x['cx'] >= 9 ? $h : 0;
			}
		}
		$paths = $wpdb->get_results( "SELECT page_key, path FROM {$pg}", OBJECT_K );
		$pages = array();
		foreach ( $agg as $k => $a ) {
			$v       = max( 1, $a['views'] );
			$pages[] = array(
				'key'    => $k,
				'path'   => isset( $paths[ $k ] ) ? $paths[ $k ]->path : '/',
				'views'  => $a['views'],
				'clicks' => $a['clicks'],
				'rage'   => $a['rage'],
				'scroll' => (int) round( $a['depth_sum'] / $v ),
				'r50'    => (int) round( $a['reach50'] / $v * 100 ),
				'r90'    => (int) round( $a['reach90'] / $v * 100 ),
			);
		}
		usort( $pages, function ( $a, $b ) {
			return $b['views'] <=> $a['views'];
		} );

		$out = array( 'pages' => $pages, 'layout' => (int) get_option( 'abhm_layout_ver', 1 ) );
		if ( ! empty( $r['page'] ) ) {
			$pk  = preg_replace( '/[^a-f0-9]/', '', (string) $r['page'] );
			$lv  = (int) get_option( 'abhm_layout_ver', 1 );
			$c   = $wpdb->get_results( $wpdb->prepare( "SELECT type, cx, cy, SUM(hits) h FROM {$cells} WHERE page_key = %s AND layout_ver = %d AND bucket >= %s{$dw} GROUP BY type, cx, cy", $pk, $lv, $sinceh ), ARRAY_A );
			$rw  = $wpdb->get_results( $wpdb->prepare( "SELECT type, FLOOR(x/10) cx, FLOOR(y/20) cy, COUNT(*) h FROM {$ev} WHERE id > %d AND page_key = %s AND layout_ver = %d AND created_at >= %s{$dw} GROUP BY type, 2, 3", $last, $pk, $lv, $since ), ARRAY_A );
			$out['cells'] = array();
			foreach ( array_merge( (array) $c, (array) $rw ) as $x ) {
				$out['cells'][] = array( (int) $x['type'], (int) $x['cx'], (int) $x['cy'], (int) $x['h'] );
			}
		}
		return $out;
	}
}
