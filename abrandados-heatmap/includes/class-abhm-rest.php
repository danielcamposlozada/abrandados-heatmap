<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Endpoint de recepcion: valida todo, confia en nada. */
class ABHM_Rest {

	const MAX_BODY     = 16384;
	const MAX_EVENTS   = 100;
	const TYPES        = array( 1, 2, 3, 4, 5, 6, 7 );
	const RATE_PER_MIN = 20;

	public static function init(): void {
		add_action( 'rest_api_init', array( __CLASS__, 'register' ) );
	}

	public static function register(): void {
		register_rest_route( 'abhm/v1', '/e', array(
			'methods'             => 'POST',
			'callback'            => array( __CLASS__, 'handle' ),
			'permission_callback' => '__return_true',
		) );
	}

	public static function page_key( string $path ): string {
		$path = strtolower( rtrim( (string) wp_parse_url( $path, PHP_URL_PATH ), '/' ) );
		return md5( $path === '' ? '/' : $path );
	}

	public static function is_bot( string $ua ): bool {
		return $ua === '' || (bool) preg_match( '/bot|crawl|spider|slurp|headless|lighthouse|gtmetrix|pingdom|curl|python|wget/i', $ua );
	}

	private static function clean_sel( $s, int $max ): string {
		return substr( (string) preg_replace( '/[^\w#.>\-~]/', '', (string) $s ), 0, $max );
	}

	public static function handle( WP_REST_Request $req ) {
		$ok = new WP_REST_Response( null, 204 );
		if ( ! ABHM_Collector::enabled() ) {
			return $ok;
		}
		$raw = $req->get_body();
		if ( strlen( $raw ) > self::MAX_BODY ) {
			return new WP_REST_Response( null, 413 );
		}
		$ua = isset( $_SERVER['HTTP_USER_AGENT'] ) ? (string) wp_unslash( $_SERVER['HTTP_USER_AGENT'] ) : '';
		if ( self::is_bot( $ua ) ) {
			return $ok;
		}
		$origin = isset( $_SERVER['HTTP_ORIGIN'] ) ? (string) wp_unslash( $_SERVER['HTTP_ORIGIN'] ) : '';
		if ( $origin !== '' && wp_parse_url( $origin, PHP_URL_HOST ) !== wp_parse_url( home_url(), PHP_URL_HOST ) ) {
			return new WP_REST_Response( null, 403 );
		}
		$data = json_decode( $raw, true );
		if ( ! is_array( $data ) || empty( $data['ev'] ) || ! is_array( $data['ev'] ) || empty( $data['sid'] ) || ! isset( $data['path'] ) ) {
			return new WP_REST_Response( null, 400 );
		}
		$path = (string) $data['path'];
		if ( ABHM_Privacy::is_blocked_path( $path ) ) {
			return $ok;
		}
		$sid = ABHM_Privacy::session_hash( (string) $data['sid'] );

		$rk   = 'abhm_r_' . $sid;
		$hits = (int) get_transient( $rk );
		if ( $hits >= self::RATE_PER_MIN ) {
			return new WP_REST_Response( null, 429 );
		}
		set_transient( $rk, $hits + 1, 60 );

		$cap = (int) get_option( 'abhm_daily_cap', 300000 );
		$dk  = 'abhm_d_' . gmdate( 'Ymd' );
		$day = (int) get_transient( $dk );
		if ( $day >= $cap ) {
			return $ok;
		}

		global $wpdb;
		$table  = ABHM_DB::table( 'events' );
		$pk     = self::page_key( $path );
		$layout = max( 1, min( 65535, (int) ( $data['v'] ?? 1 ) ) );
		$dev    = max( 0, min( 2, (int) ( $data['dv'] ?? 0 ) ) );
		$now    = current_time( 'mysql', true );
		$n      = 0;
		$clean  = substr( (string) preg_replace( '/[^\w\/\-.%]/', '', strtolower( (string) wp_parse_url( $path, PHP_URL_PATH ) ) ), 0, 190 );
		$wpdb->query( $wpdb->prepare( 'INSERT INTO ' . ABHM_DB::table( 'pages' ) . ' (page_key, path, last_seen) VALUES (%s, %s, %s) ON DUPLICATE KEY UPDATE last_seen = VALUES(last_seen)', $pk, $clean === '' ? '/' : $clean, $now ) );
		foreach ( array_slice( $data['ev'], 0, self::MAX_EVENTS ) as $e ) {
			if ( ! is_array( $e ) || ! in_array( (int) ( $e['t'] ?? 0 ), self::TYPES, true ) ) {
				continue;
			}
			$t = (int) $e['t'];
			$wpdb->insert( $table, array(
				'created_at' => $now,
				'sid'        => $sid,
				'page_key'   => $pk,
				'layout_ver' => $layout,
				'device'     => $dev,
				'type'       => $t,
				'x'          => max( 0, min( 1000, (int) ( $e['x'] ?? 0 ) ) ),
				'y'          => max( 0, min( $t === 5 || $t === 7 ? 3600000 : 200000, (int) ( $e['y'] ?? 0 ) ) ),
				'n'          => max( 1, min( 65535, (int) ( $e['n'] ?? 1 ) ) ),
				'selector'   => self::clean_sel( $e['s'] ?? '', 190 ),
				'sec'        => self::clean_sel( $e['c'] ?? '', 120 ),
			), array( '%s', '%s', '%s', '%d', '%d', '%d', '%d', '%d', '%d', '%s', '%s' ) );
			$n++;
		}
		set_transient( $dk, $day + $n, DAY_IN_SECONDS );
		return $ok;
	}
}
