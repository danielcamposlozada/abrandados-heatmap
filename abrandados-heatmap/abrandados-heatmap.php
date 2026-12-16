<?php
/**
 * Plugin Name: Abrandados Heatmap
 * Plugin URI: https://noamdan.com/abrandados-heatmap
 * Description: Mapas de calor, capturas y KPIs de diseño para tiendas WordPress/WooCommerce. Producto de Abrandados; diseño y desarrollo de Daniel Campos Lozada (noamdan.com).
 * Version: 0.6.2
 * Requires PHP: 7.4
 * Author: Abrandados | Brand Growth Company
 * Author URI: https://abrandados.com
 * License: MIT
 * License URI: https://opensource.org/licenses/MIT
 * Text Domain: abrandados-heatmap
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ABHM_VERSION', '0.6.2' );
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
	$s['abhm_5min'] = array( 'interval' => 300, 'display' => 'Cada 5 minutos (Abrandados Heatmap)' );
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
