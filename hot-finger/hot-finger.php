<?php
/**
 * Plugin Name: Hot Finger
 * Plugin URI: https://noamdan.com/hot-finger
 * Description: Hot Finger: mapa de calor gratis para WordPress y WooCommerce. Clics, scroll, clics en vano y muertos, secciones, embudo e informes listos para IA, sin cookies ni IP. Creado por Daniel Campos Lozada (noamdan.com) junto a Abrandados (abrandados.com).
 * Version: 0.8.2
 * Requires PHP: 7.4
 * Author: Daniel Campos Lozada (Noamdan)
 * Author URI: https://noamdan.com
 * License: MIT
 * License URI: https://opensource.org/licenses/MIT
 * Text Domain: hot-finger
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ABHM_VERSION', '0.8.2' );
define( 'ABHM_DIR', plugin_dir_path( __FILE__ ) );
define( 'ABHM_URL', plugin_dir_url( __FILE__ ) );

require_once ABHM_DIR . 'includes/class-abhm-privacy.php';
require_once ABHM_DIR . 'includes/class-abhm-db.php';
require_once ABHM_DIR . 'includes/class-abhm-collector.php';
require_once ABHM_DIR . 'includes/class-abhm-rest.php';
require_once ABHM_DIR . 'includes/class-abhm-aggregator.php';
require_once ABHM_DIR . 'includes/class-abhm-alerts.php';
require_once ABHM_DIR . 'includes/class-abhm-snap.php';
require_once ABHM_DIR . 'includes/class-abhm-updater.php';
require_once ABHM_DIR . 'admin/class-abhm-api.php';

// Intervalo propio: debe existir antes de programar el cron (activacion y actualizacion).
add_filter( 'cron_schedules', function ( $s ) {
	$s['abhm_5min'] = array( 'interval' => 300, 'display' => 'Cada 5 minutos (Hot Finger)' );
	return $s;
} );

register_activation_hook( __FILE__, array( 'ABHM_DB', 'install' ) );
register_deactivation_hook( __FILE__, array( 'ABHM_DB', 'unschedule' ) );

add_action( 'plugins_loaded', function () {
	ABHM_DB::maybe_upgrade();
	ABHM_Collector::init();
	ABHM_Rest::init();
	ABHM_Aggregator::init();
	ABHM_Snap::init();
	ABHM_Updater::init();
	ABHM_Api::init();
	// La clase se carga siempre: las rutas REST del panel no corren en contexto admin.
	require_once ABHM_DIR . 'admin/class-abhm-admin.php';
	ABHM_Admin::init();
} );
