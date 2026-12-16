<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Reglas de privacidad fijas. Las exclusiones NO son configurables:
 * carrito, checkout, cuenta y pedidos jamas se registran.
 */
class ABHM_Privacy {

	/** Fragmentos de ruta que nunca se miden. */
	const BLOCKED_PATHS = array( '/carrito', '/cart', '/checkout', '/finalizar', '/mi-cuenta', '/my-account', '/ingresar', '/wp-admin', '/wp-login' );

	public static function is_blocked_request(): bool {
		if ( isset( $_GET['abhm_view'] ) ) {
			return true; // vista del panel: no se mide a si mismo
		}
		if ( is_admin() || is_user_logged_in() && current_user_can( 'edit_posts' ) ) {
			return true;
		}
		if ( function_exists( 'is_cart' ) && ( is_cart() || is_checkout() || is_account_page() ) ) {
			return true;
		}
		return self::is_blocked_path( isset( $_SERVER['REQUEST_URI'] ) ? (string) wp_unslash( $_SERVER['REQUEST_URI'] ) : '' );
	}

	public static function is_blocked_path( string $uri ): bool {
		$path = strtolower( (string) wp_parse_url( $uri, PHP_URL_PATH ) );
		foreach ( self::BLOCKED_PATHS as $blocked ) {
			if ( strpos( $path, $blocked ) !== false ) {
				return true;
			}
		}
		return false;
	}

	/** Hash de sesion sin IP ni datos personales. */
	public static function session_hash( string $seed ): string {
		return substr( hash_hmac( 'sha256', $seed, wp_salt( 'auth' ) ), 0, 20 );
	}
}
