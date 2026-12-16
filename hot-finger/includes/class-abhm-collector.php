<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Carga el recolector solo si es seguro: kill switch apagado,
 * pagina permitida y visitante comun.
 */
class ABHM_Collector {

	public static function init(): void {
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'enqueue' ) );
	}

	public static function enabled(): bool {
		// Kill switch: se apaga con la opcion o con la constante en wp-config.
		if ( defined( 'ABHM_DISABLED' ) && ABHM_DISABLED ) {
			return false;
		}
		return (bool) get_option( 'abhm_enabled', 0 ); // apagado por defecto
	}

	public static function enqueue(): void {
		if ( ! self::enabled() || ABHM_Privacy::is_blocked_request() ) {
			return;
		}
		wp_enqueue_script( 'abhm-collector', ABHM_URL . 'assets/js/collector.js', array(), ABHM_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
		wp_add_inline_script( 'abhm-collector', 'window.ABHM=' . wp_json_encode( array(
			'endpoint' => esc_url_raw( rest_url( 'abhm/v1/e' ) ),
			'layout'   => (int) get_option( 'abhm_layout_ver', 1 ),
			'sample'   => max( 1, min( 100, (int) get_option( 'abhm_sample', 100 ) ) ),
		) ) . ';', 'before' );
	}
}
