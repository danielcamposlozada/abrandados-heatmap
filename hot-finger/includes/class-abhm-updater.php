<?php
/**
 * Actualizaciones desde GitHub Releases.
 *
 * WordPress avisa en Plugins y en Escritorio > Actualizaciones cuando hay una versión nueva
 * publicada en el repositorio, y la instala con el botón habitual. La consulta es a la API
 * pública de GitHub, sin enviar datos del sitio ni de las visitas. Se desactiva con
 * define( 'ABHM_NO_UPDATES', true ); en wp-config.php.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

class ABHM_Updater {
	const REPO = 'danielcamposlozada/hot-finger';
	const KEY  = 'abhm_release_info';

	public static function init() {
		if ( defined( 'ABHM_NO_UPDATES' ) && ABHM_NO_UPDATES ) { return; }
		add_filter( 'pre_set_site_transient_update_plugins', array( __CLASS__, 'inject' ) );
		add_filter( 'plugins_api', array( __CLASS__, 'info' ), 10, 3 );
	}

	/** Última versión publicada (cache de 12 horas; si falla, se reintenta en 1 hora). */
	private static function latest() {
		$c = get_site_transient( self::KEY );
		if ( is_array( $c ) ) { return $c ?: null; }
		$r = wp_remote_get( 'https://api.github.com/repos/' . self::REPO . '/releases/latest', array(
			'timeout' => 8,
			'headers' => array( 'Accept' => 'application/vnd.github+json', 'User-Agent' => 'Hot-Finger' ),
		) );
		$out = array();
		if ( ! is_wp_error( $r ) && 200 === wp_remote_retrieve_response_code( $r ) ) {
			$j = json_decode( wp_remote_retrieve_body( $r ), true );
			if ( is_array( $j ) && ! empty( $j['tag_name'] ) ) {
				$zip = '';
				foreach ( (array) ( $j['assets'] ?? array() ) as $a ) {
					if ( isset( $a['name'], $a['browser_download_url'] ) && '.zip' === substr( $a['name'], -4 ) ) { $zip = $a['browser_download_url']; break; }
				}
				if ( $zip ) {
					$out = array( 'version' => ltrim( (string) $j['tag_name'], 'vV' ), 'zip' => $zip, 'notes' => (string) ( $j['body'] ?? '' ), 'url' => (string) ( $j['html_url'] ?? '' ) );
				}
			}
		}
		set_site_transient( self::KEY, $out, $out ? 12 * HOUR_IN_SECONDS : HOUR_IN_SECONDS );
		return $out ?: null;
	}

	public static function inject( $t ) {
		if ( ! is_object( $t ) ) { return $t; }
		$base = plugin_basename( ABHM_DIR . 'hot-finger.php' );
		$l    = self::latest();
		$item = (object) array( 'id' => 'github.com/' . self::REPO, 'slug' => 'hot-finger', 'plugin' => $base, 'new_version' => $l ? $l['version'] : ABHM_VERSION,
			'url' => 'https://noamdan.com/hot-finger', 'package' => $l ? $l['zip'] : '', 'tested' => '', 'requires_php' => '7.4' );
		if ( $l && version_compare( $l['version'], ABHM_VERSION, '>' ) ) {
			if ( ! isset( $t->response ) ) { $t->response = array(); }
			$t->response[ $base ] = $item;
		} else {
			if ( ! isset( $t->no_update ) ) { $t->no_update = array(); }
			$t->no_update[ $base ] = $item;
		}
		return $t;
	}

	/** Ficha "Ver detalles de la versión". */
	public static function info( $res, $action, $args ) {
		if ( 'plugin_information' !== $action || empty( $args->slug ) || 'hot-finger' !== $args->slug ) { return $res; }
		$l = self::latest(); if ( ! $l ) { return $res; }
		return (object) array(
			'name' => 'Hot Finger', 'slug' => 'hot-finger', 'version' => $l['version'], 'author' => '<a href="https://noamdan.com">Daniel Campos Lozada</a> con <a href="https://abrandados.com">Abrandados</a>',
			'homepage' => 'https://noamdan.com/hot-finger', 'download_link' => $l['zip'], 'requires_php' => '7.4',
			'sections' => array( 'description' => 'Hot Finger: mapa de calor gratuito y de código abierto para WordPress y WooCommerce, con medición que respeta la privacidad.', 'changelog' => nl2br( esc_html( $l['notes'] ) ) ),
		);
	}
}
