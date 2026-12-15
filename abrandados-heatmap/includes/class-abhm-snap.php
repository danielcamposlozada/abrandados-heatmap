<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Capturas de pagina: HTML publico (como lo ve cualquier visitante), sin scripts, comprimido. */
class ABHM_Snap {

	const MAX_BYTES = 2097152;
	const KEEP      = 60;

	public static function init(): void {
		add_action( ABHM_DB::SNAP_HOOK, array( __CLASS__, 'run' ) );
	}

	public static function sanitize( string $html ): string {
		$html = preg_replace( '#<script\b[^>]*>.*?</script>#is', '', $html );
		$html = preg_replace( '#<noscript\b[^>]*>.*?</noscript>#is', '', $html );
		$html = preg_replace( '#<meta[^>]+http-equiv=["\']?refresh[^>]*>#i', '', $html );
		$html = preg_replace( '#\son[a-z]+\s*=\s*("[^"]*"|\'[^\']*\')#i', '', $html );
		$html = preg_replace( '#<div[^>]+id=["\']wpadminbar["\'].*?</div>\s*#is', '', $html );
		// imagenes diferidas: usar la real
		$html = preg_replace_callback( '#<img\b[^>]*>#i', function ( $m ) {
			$t = $m[0];
			if ( preg_match( '#\sdata-src=["\']([^"\']+)["\']#i', $t, $d ) ) {
				$t = preg_replace( '#\ssrc=["\'][^"\']*["\']#i', '', $t );
				$t = preg_replace( '#<img\b#i', '<img src="' . esc_url( $d[1] ) . '"', $t, 1 );
			}
			return preg_replace( '#\sloading=["\']lazy["\']#i', '', $t );
		}, $html );
		if ( stripos( $html, '<head' ) !== false ) {
			$html = preg_replace( '#<head([^>]*)>#i', '<head$1><base href="' . esc_url( home_url( '/' ) ) . '">', $html, 1 );
		}
		return $html;
	}

	/** Captura (o reutiliza la ultima si no cambio). Devuelve array con id y created_at, o WP_Error. */
	public static function capture( string $path ) {
		global $wpdb;
		$path = '/' . ltrim( $path, '/' );
		if ( ABHM_Privacy::is_blocked_path( $path ) ) {
			return new WP_Error( 'abhm_blocked', 'Esta página no se captura.' );
		}
		$url = add_query_arg( 'abhm_view', '1', home_url( $path ) );
		$res = wp_remote_get( $url, array( 'timeout' => 10, 'redirection' => 2, 'user-agent' => 'Mozilla/5.0 (compatible; AbrandadosHeatmap/1.0)', 'headers' => array( 'Cookie' => '' ) ) );
		if ( is_wp_error( $res ) || (int) wp_remote_retrieve_response_code( $res ) !== 200 ) {
			return new WP_Error( 'abhm_fetch', 'No se pudo leer la página.' );
		}
		$html = (string) wp_remote_retrieve_body( $res );
		if ( strlen( $html ) < 500 || strlen( $html ) > self::MAX_BYTES ) {
			return new WP_Error( 'abhm_size', 'La página no tiene un tamaño válido.' );
		}
		$html = self::sanitize( $html );
		$hash = md5( $html );
		$pk   = ABHM_Rest::page_key( $path );
		$tb   = ABHM_DB::table( 'snaps' );
		$last = $wpdb->get_row( $wpdb->prepare( "SELECT id, created_at, hash FROM {$tb} WHERE page_key = %s ORDER BY created_at DESC LIMIT 1", $pk ), ARRAY_A );
		if ( $last && $last['hash'] === $hash ) {
			$wpdb->update( $tb, array( 'created_at' => current_time( 'mysql', true ) ), array( 'id' => (int) $last['id'] ) );
			return array( 'id' => (int) $last['id'], 'same' => true );
		}
		$z = gzcompress( $html, 6 );
		$wpdb->insert( $tb, array( 'page_key' => $pk, 'created_at' => current_time( 'mysql', true ), 'hash' => $hash, 'bytes' => strlen( $z ), 'html' => $z ), array( '%s', '%s', '%s', '%d', '%s' ) );
		$id = (int) $wpdb->insert_id;
		$wpdb->query( $wpdb->prepare( "DELETE FROM {$tb} WHERE page_key = %s AND id NOT IN (SELECT id FROM (SELECT id FROM {$tb} WHERE page_key = %s ORDER BY created_at DESC LIMIT %d) k)", $pk, $pk, self::KEEP ) );
		return array( 'id' => $id, 'same' => false );
	}

	/** Cada hora: hasta 3 de las paginas mas vistas que no tengan captura de las ultimas 20 h. */
	public static function run(): void {
		global $wpdb;
		if ( ! ABHM_Collector::enabled() || ! get_option( 'abhm_snap_auto', 1 ) ) {
			return;
		}
		$c  = ABHM_DB::table( 'cells' );
		$p  = ABHM_DB::table( 'pages' );
		$s  = ABHM_DB::table( 'snaps' );
		$rs = $wpdb->get_results( $wpdb->prepare( "SELECT c.page_key, p.path, SUM(c.hits) v FROM {$c} c JOIN {$p} p ON p.page_key = c.page_key WHERE c.type = 3 AND c.bucket >= %s GROUP BY c.page_key, p.path ORDER BY v DESC LIMIT 30", gmdate( 'Y-m-d H:i:s', time() - 7 * DAY_IN_SECONDS ) ), ARRAY_A );
		$n  = 0;
		foreach ( (array) $rs as $r ) {
			$t = $wpdb->get_var( $wpdb->prepare( "SELECT MAX(created_at) FROM {$s} WHERE page_key = %s", $r['page_key'] ) );
			if ( $t && strtotime( $t . ' UTC' ) > time() - 20 * HOUR_IN_SECONDS ) {
				continue;
			}
			self::capture( $r['path'] );
			if ( ++$n >= 3 ) {
				break;
			}
		}
	}
}
