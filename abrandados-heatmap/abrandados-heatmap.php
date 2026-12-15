<?php
/**
 * Plugin Name: Abrandados Heatmap
 * Description: Mapas de calor, capturas y KPIs de diseño para tiendas WordPress/WooCommerce. Producto de Abrandados.
 * Version: 0.1.2
 * Requires PHP: 7.4
 * Author: Abrandados | Brand Growth Company
 * Text Domain: abrandados-heatmap
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'ABHM_VERSION', '0.1.2' );
define( 'ABHM_DIR', plugin_dir_path( __FILE__ ) );
define( 'ABHM_URL', plugin_dir_url( __FILE__ ) );

require_once ABHM_DIR . 'includes/class-abhm-privacy.php';
require_once ABHM_DIR . 'includes/class-abhm-db.php';
require_once ABHM_DIR . 'includes/class-abhm-collector.php';
require_once ABHM_DIR . 'includes/class-abhm-rest.php';
require_once ABHM_DIR . 'includes/class-abhm-aggregator.php';

register_activation_hook( __FILE__, array( 'ABHM_DB', 'install' ) );
register_deactivation_hook( __FILE__, array( 'ABHM_DB', 'unschedule' ) );

add_action( 'plugins_loaded', function () {
	ABHM_DB::maybe_upgrade();
	ABHM_Collector::init();
	ABHM_Rest::init();
	ABHM_Aggregator::init();
	// La clase se carga siempre: las rutas REST del panel no corren en contexto admin.
	require_once ABHM_DIR . 'admin/class-abhm-admin.php';
	ABHM_Admin::init();
} );
