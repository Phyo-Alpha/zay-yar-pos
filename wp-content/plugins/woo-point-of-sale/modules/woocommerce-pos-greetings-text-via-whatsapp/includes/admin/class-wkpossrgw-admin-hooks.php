<?php
/**
 * Admin hooks.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

namespace POSADDONSRGW\Includes\Admin;

use POSADDONSRGW\Includes\Admin;

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'Wkpossrgw_Admin_Hooks' ) ) {
	/**
	 * Admin hooks class.
	 */
	class Wkpossrgw_Admin_Hooks {
		/**
		 * Admin Hooks.
		 */
		public function __construct() {
			$function_handler = new Wkpossrgw_Admin_Functions();

			add_action( 'admin_init', array( $function_handler, 'wkpossrgw_register_api_keys_settings' ) );

			add_action( 'wkwcpos_save_general_settings', array( $function_handler, 'wkpossrgw_register_settings' ) );

			add_action( 'admin_enqueue_scripts', array( $function_handler, 'wkpossrgw_admin_enqueue_script' ) );

			add_action( 'wk_modules_admin_page_slugs', array( $function_handler, 'wkpossrgw_admin_menu_action' ) );

			add_action( 'wkwcpos_manage_submenus', array( $function_handler, 'wkpossrgw_create_admin_menu' ) );

			add_filter( 'woocommerce_screen_ids', array( $function_handler, 'wkpossrgw_add_screen_ids' ), 10, 1 );

			add_action( 'wkpossrgw_manage_greetings', array( $function_handler, 'wkpossrgw_save_greetings' ) );

			add_filter( 'mce_buttons', array( $function_handler, 'wkpossrgw_plugin_register_buttons' ) );

			add_filter( 'mce_external_plugins', array( $function_handler, 'wkpossrgw_plugin_register_plugin' ) );

			add_filter( 'tiny_mce_before_init', array( $function_handler, 'wkpossrgw_modify_valid_children' ) );

			add_filter( 'wkwcpos_modify_settings_tabs', array( $function_handler, 'wkwcpos_modify_settings_tabs' ) );

			add_action( 'wkwcpos_after_order_and_stock_configurations', array( $function_handler, 'wkpossrgw_general_setting_layout' ) );

			add_action( 'pos_wkpossrgw-api-config', array( $function_handler, 'wkpossrgw_api_config_layout' ) );
		}
	}
}
