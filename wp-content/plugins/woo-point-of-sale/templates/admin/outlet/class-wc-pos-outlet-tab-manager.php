<?php
/**
 * POS outlet tab manager class file.
 *
 * @package WooCommerce Point of Sale
 * @version  1.0.0
 */

namespace WKWC_POS\Templates\Admin\Outlet;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Outlet_Tab_Manager' ) ) {

	/**
	 * POS outlet tab manager class.
	 */
	class WC_Pos_Outlet_Tab_Manager {
		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->wk_wc_pos_get_outlet_tab_manager_template();
		}

		/**
		 * Get outlet tab manager.
		 */
		public function wk_wc_pos_get_outlet_tab_manager_template() {
			$tabber        = '';
			$outlet_id     = filter_input( INPUT_GET, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet_action = filter_input( INPUT_GET, 'outlet_action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab           = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( isset( $outlet_id ) && ! empty( $outlet_id ) && isset( $outlet_action ) && 'edit' === $outlet_action ) {
				$wksa_tabs = array(
					'general'         => esc_html__( 'General', 'wc_pos' ),
					'manage-products' => esc_html__( 'Manage Products', 'wc_pos' ),
				);
				$wksa_tabs = apply_filters( 'wkwcpos_modify_edit_outlet_tabs', $wksa_tabs );
				$tabber    = '&outlet_action=edit&outlet_id=' . $outlet_id;
			} else {
				$wksa_tabs = array(
					'general' => esc_html__( 'General', 'wc_pos' ),
				);
			}
			$wksa_tabs   = apply_filters( 'wkwcpos_modify_outlet_tabs', $wksa_tabs );
			$current_tab = empty( $tab ) ? 'general' : sanitize_title( $tab );
			echo '<div class="wrap outlet">';
			echo '<nav class="nav-tab-wrapper">';
			foreach ( $wksa_tabs as $name => $label ) {
				echo '<a href="' . esc_url( admin_url( 'admin.php?page=pos-outlets&tab=' . esc_attr( $name ) . esc_html( $tabber ) ) ) . '" class="nav-tab ' . ( $current_tab === $name ? 'nav-tab-active' : '' ) . '">' . esc_html( $label ) . '</a>';
			}
			echo '</nav>';
			do_action( 'wk_add_edit_pos_' . $current_tab );
			echo '</div>';
		}
	}

}
