<?php
/**
 * Greeting settings tabs.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */
namespace POSADDONSRGW\Templates\Admin\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Wkpossrgw_Pos_Greeting_Setting_Tabs' ) ) {

	/**
	 * Gretting tabs template class.
	 */
	class Wkpossrgw_Pos_Greeting_Setting_Tabs {
		/**
		 * Constructor
		 */
		public function __construct() {

			$this->wkpossrgw_get_setting_tab_manager_template();
		}

		/**
		 * Gretting tabs template.
		 *
		 * @return void
		 */
		public function wkpossrgw_get_setting_tab_manager_template() {
			$tab            = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$wkpossrgw_tabs = array(
				'wkpossrgw-general'    => esc_html__( 'General Settings', 'wk-pos-srgw' ),
				'wkpossrgw-api-config' => esc_html__( 'API Configuration', 'wk-pos-srgw' ),
			);

			$wkpossrgw_tabs = apply_filters( 'wkpossrgw_modify_edit_setting_tabs', $wkpossrgw_tabs );
			$current_tab    = empty( $tab ) ? 'wkpossrgw-general' : sanitize_title( $tab );
			echo '<div class="wrap outlet">';
			echo '<nav class="nav-tab-wrapper">';
			foreach ( $wkpossrgw_tabs as $name => $label ) {
				echo '<a href="' . esc_url( admin_url( 'admin.php?page=wkpossrgw-greeting-setting&tab=' . $name ) ) . '" class="nav-tab ' . ( $current_tab === $name ? 'nav-tab-active' : '' ) . '">' . esc_html( $label ) . '</a>';
			}
			echo '</nav>';
			do_action( 'wkpossrgw_setting_tab_layout_' . $current_tab );
			echo '</div>';
		}
	}

}
