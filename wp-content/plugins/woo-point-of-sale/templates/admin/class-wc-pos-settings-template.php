<?php
/**
 * This file handles server settings template at admin end.
 *
 * @version 2.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\Server;

if ( ! class_exists( 'WC_Pos_Settings_Template' ) ) {

	/**
	 * Class for Admin setting template.
	 */
	class WC_Pos_Settings_Template {
		/**
		 * Manage node server helper class instance.
		 *
		 * @var object $server_helper Server helper class instance.
		 */
		private $server_helper = null;

		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {

			$this->server_helper = Server\WC_Pos_Server_Helper::get_instance();
			$this->wk_wc_pos_settings_template();
		}

		/**
		 * Setting template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_settings_template() {
			$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab  = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pid  = filter_input( INPUT_GET, 'pid', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $page ) && ! empty( $page ) ) {
				$page = sanitize_text_field( $page );
				if ( 'wc-pos-settings' === $page ) {
					$wksa_tabs = array(
						'general-settings'  => '<span class="dashicons dashicons-admin-generic"></span>' . esc_html__( 'General', 'wc_pos' ),
						'customer-settings' => '<span class="dashicons dashicons-admin-users"></span>' . esc_html__( 'Customer', 'wc_pos' ),
						'payment-option'    => '<span class="dashicons dashicons-money-alt"></span>' . esc_html__( 'Payment', 'wc_pos' ),
						'printer-settings'  => '<span class="dashicons dashicons-printer"></span>' . esc_html__( 'Invoice Printer', 'wc_pos' ),
						'theme-settings'    => '<span class="dashicons dashicons-admin-appearance"></span>' . esc_html__( 'Appearance', 'wc_pos' ),
						'endpoint-settings' => '<span class="dashicons dashicons-admin-links"></span>' . esc_html__( 'Endpoints', 'wc_pos' ),
						'custom-css-js'     => '<span class="dashicons dashicons-media-code"></span>' . esc_html__( 'Custom CSS & JS', 'wc_pos' ),
					);
					if ( $this->server_helper->get_server_tab_status() || apply_filters( 'wk_wc_pos_enable_node_server_tab', false ) ) {
						$wksa_tabs['node-server'] = '<span class="dashicons dashicons-admin-site"></span>' . esc_html__( 'Node Server', 'wc_pos' );
					}

					$centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );
					if ( ! $centralized_inventory_enabled ) {
						$wksa_tabs['assign-mass-masterstock'] = '<span class="dashicons dashicons-database-add"></span>' . esc_html__( 'POS Mass Assign', 'wc_pos' );
					}
					$wksa_tabs   = apply_filters( 'wkwcpos_modify_settings_tabs', $wksa_tabs );
					$current_tab = empty( $tab ) ? 'general-settings' : sanitize_title( $tab );
					$pid         = empty( $pid ) ? '' : '&pid=' . sanitize_text_field( $pid );
					echo '<div class="wrap">';
					echo '<h1></h1>';
					echo '<nav class="nav-tab-wrapper">';
					foreach ( $wksa_tabs as $name => $label ) {
						echo '<a href="' . esc_url( admin_url( 'admin.php?page=wc-pos-settings' . $pid . '&tab=' . $name ) ) . '" class="nav-tab ' . ( $current_tab === $name ? 'nav-tab-active' : '' ) . '">' . wp_kses( $label, array( 'span' => array( 'class' => array() ) ) ) . '</a>';
					}
					echo '</nav>';
					do_action( 'pos_' . $current_tab, $this );
					echo '</div>';
				}
			}
		}
	}
}
