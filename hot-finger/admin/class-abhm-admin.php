<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Panel de administracion + API privada (solo manage_options). */
class ABHM_Admin {

	public static function init(): void {
		if ( is_admin() ) {
			add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
			add_action( 'admin_enqueue_scripts', array( __CLASS__, 'assets' ) );
		}
	}

	public static function menu(): void {
		$icon_file = ABHM_DIR . 'assets/img/hot-finger-icon.svg';
		$icon      = is_readable( $icon_file ) ? 'data:image/svg+xml;base64,' . base64_encode( (string) file_get_contents( $icon_file ) ) : 'dashicons-chart-area';
		// Posicion 2.7: justo debajo de Escritorio, visible aunque haya muchos plugins.
		add_menu_page( 'Hot Finger', 'Hot Finger', 'manage_options', 'abhm', array( __CLASS__, 'page' ), $icon, '2.7' );
	}

	public static function page(): void {
		echo '<div id="abhm-app" class="abhm"></div>';
	}

	public static function assets( string $hook ): void {
		if ( $hook !== 'toplevel_page_abhm' ) {
			return;
		}
		wp_enqueue_style( 'abhm-fonts', ABHM_URL . 'assets/themes-fonts.css', array(), ABHM_VERSION );
		wp_enqueue_style( 'abhm-admin', ABHM_URL . 'assets/admin.css', array( 'abhm-fonts' ), ABHM_VERSION );
		wp_enqueue_style( 'abhm-themes', ABHM_URL . 'assets/themes.css', array( 'abhm-admin' ), ABHM_VERSION );
		wp_enqueue_script( 'abhm-admin', ABHM_URL . 'assets/js/admin.js', array(), ABHM_VERSION, true );
		wp_add_inline_script( 'abhm-admin', 'window.ABHM_ADMIN=' . wp_json_encode( array(
			'api'      => esc_url_raw( rest_url( 'abhm/v1/' ) ),
			'nonce'    => wp_create_nonce( 'wp_rest' ),
			'home'     => home_url( '/' ),
			'version'  => ABHM_VERSION,
			'settings' => self::settings(),
			'wc'       => function_exists( 'wc_get_orders' ),
		) ) . ';', 'before' );
	}

	/** Temas disponibles: el de Noamdan (base), el de Abrandados y uno por marca. */
	public const THEMES = array( 'noamdan', 'abrandados', 'electropc', 'compumar', 'compumax', 'multiplo', 'hardmaster', 'astrohard' );

	public static function theme(): string {
		$t = (string) get_option( 'abhm_theme', 'noamdan' );
		return in_array( $t, self::THEMES, true ) ? $t : 'noamdan';
	}

	public static function settings(): array {
		return array(
			'theme'    => self::theme(),
			'enabled'  => (bool) get_option( 'abhm_enabled', 0 ),
			'sample'   => (int) get_option( 'abhm_sample', 100 ),
			'raw_days' => (int) get_option( 'abhm_raw_days', ABHM_DB::RAW_DAYS ),
			'layout'   => (int) get_option( 'abhm_layout_ver', 1 ),
			'killed'   => defined( 'ABHM_DISABLED' ) && ABHM_DISABLED,
			'alert_email' => (bool) get_option( 'abhm_alert_email', 0 ),
			'snap_auto'   => (bool) get_option( 'abhm_snap_auto', 1 ),
		);
	}
}
