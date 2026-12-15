<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Alertas: compara las ultimas 24 h contra el promedio diario de los 7 dias anteriores. */
class ABHM_Alerts {

	private static function totals( string $from, string $to ): array {
		global $wpdb;
		$c = ABHM_DB::table( 'cells' );
		$r = $wpdb->get_results( $wpdb->prepare( "SELECT type, cx, SUM(hits) h FROM {$c} WHERE bucket >= %s AND bucket < %s AND type IN (1,2,3) GROUP BY type, cx", $from, $to ), ARRAY_A );
		$o = array( 'views' => 0, 'clicks' => 0, 'rage' => 0, 'depth' => 0 );
		foreach ( (array) $r as $x ) {
			$h = (int) $x['h'];
			if ( (int) $x['type'] === 1 ) {
				$o['clicks'] += $h;
			} elseif ( (int) $x['type'] === 2 ) {
				$o['rage'] += $h;
			} else {
				$o['views'] += $h;
				$o['depth'] += $h * ( (int) $x['cx'] * 10 + 5 );
			}
		}
		return $o;
	}

	public static function check(): void {
		$now  = time();
		$cur  = self::totals( gmdate( 'Y-m-d H:i:s', $now - DAY_IN_SECONDS ), gmdate( 'Y-m-d H:i:s', $now + 60 ) );
		$base = self::totals( gmdate( 'Y-m-d H:i:s', $now - 8 * DAY_IN_SECONDS ), gmdate( 'Y-m-d H:i:s', $now - DAY_IN_SECONDS ) );
		if ( $base['views'] < 700 || $cur['views'] < 50 ) {
			return; // poca muestra: mejor no alertar
		}
		$bv = $base['views'] / 7;
		$m  = array(
			array( 'views', 'Las visitas medidas', $cur['views'], $bv, true ),
			array( 'cpv', 'Los clics por visita', $cur['views'] ? $cur['clicks'] / $cur['views'] : 0, $base['clicks'] / max( 1, $base['views'] ), true ),
			array( 'rage', 'La tasa de clics en vano', $cur['clicks'] ? $cur['rage'] / $cur['clicks'] * 100 : 0, $base['clicks'] ? $base['rage'] / $base['clicks'] * 100 : 0, false ),
			array( 'depth', 'El scroll medio', $cur['views'] ? $cur['depth'] / $cur['views'] : 0, $base['views'] ? $base['depth'] / $base['views'] : 0, true ),
		);
		$list = (array) get_option( 'abhm_alerts', array() );
		foreach ( $m as $x ) {
			if ( $x[3] <= 0 ) {
				continue;
			}
			$ch = ( $x[2] - $x[3] ) / $x[3];
			if ( abs( $ch ) < 0.3 ) {
				continue;
			}
			$bad   = $x[4] ? $ch < 0 : $ch > 0;
			$id    = $x[0] . ( $ch > 0 ? '+' : '-' ) . gmdate( 'Ymd', $now ) . ( (int) gmdate( 'G', $now ) >= 12 ? 'b' : 'a' );
			$dup = false;
			foreach ( $list as $a ) {
				if ( $a['id'] === $id ) {
					$dup = true;
				}
			}
			if ( $dup ) {
				continue;
			}
			$list[] = array(
				'id'    => $id,
				'ts'    => $now,
				'level' => $bad ? 'bad' : 'good',
				'text'  => sprintf( '%s %s un %d%% en las últimas 24 h frente al promedio de los 7 días anteriores.', $x[1], $ch > 0 ? 'subió' : 'bajó', round( abs( $ch ) * 100 ) ),
				'seen'  => false,
			);
			if ( $bad && get_option( 'abhm_alert_email', 0 ) ) {
				wp_mail( get_option( 'admin_email' ), '[Abrandados Heatmap] Alerta en ' . wp_parse_url( home_url(), PHP_URL_HOST ), end( $list )['text'] );
			}
		}
		update_option( 'abhm_alerts', array_slice( $list, -60 ), false );
	}
}
