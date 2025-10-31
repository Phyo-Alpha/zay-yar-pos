<?php
/**
 * Plugin Name: Woo POS Addon - Auto Print Invoice Customization
 * Description: woocommerce point of sale addon for customization.
 * version: 1.1.0
 * Author: Webkul
 * Author URI: https://webkul.com
 * Domain Path: /languages
 * License: license.txt included with plugin
 * License URI: https://store.webkul.com/license.html
 * Text Domain: woo-auto-print-invoice
 * Requires at least: 5.0
 * Tested up to: 6.4
 * WC requires at least: 6.0
 * WC tested up to: 8.4
 * Requires PHP: 7.4
 * Tested up to PHP: 8.2
 * Requires POS: 5.1.0
 * Tested up to POS: 6.4
 *
 * Requires Plugins: woocommerce, woo-point-of-sale
 *
 * HPOS Version: 1.1.0
 *
 * @package Woo POS Addon - Customization
 */

use WKPOSAUTOPRINT\Includes;

defined( 'ABSPATH' ) || exit();

// Define Constants.
defined( 'WKPOSADN_AUTO_PRINT_PLUGIN_FILE' ) || define( 'WKPOSADN_AUTO_PRINT_PLUGIN_FILE', plugin_dir_path( __FILE__ ) );
defined( 'WKPOSADN_AUTO_PRINT_PLUGIN_URL' ) || define( 'WKPOSADN_AUTO_PRINT_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
defined( 'WKPOSADN_SCRIPT_AUTO_PRINT_VERSION' ) || define( 'WKPOSADN_SCRIPT_AUTO_PRINT_VERSION', '1.1.0' );

if ( ! function_exists( 'wkposadn_auto_print_includes' ) ) {
	/**
	 * Includes function
	 *
	 * @return void
	 */
	function wkposadn_auto_print_includes() {

		if ( ! class_exists( 'WKWC_POS' ) ) {

			add_action(
				'admin_notices',
				function () {
					?>
				<div class="error">
					<p>
					<?php
					/* translators: %s plugin url */
					printf( esc_html__( 'WooCommerce POS Addon is activated but not effective. It requires %1$sPoint of Sale%2$s in order to work at Point of Sale end.', 'woo-auto-print-invoice' ), '<a href="' . esc_url( '//codecanyon.net/item/wordpress-woocommerce-pos-system-point-of-sale/21254976' ) . '" target="_blank">', '</a>' );
					?>
					</p>
				</div>
					<?php
				}
			);

		} elseif ( is_user_logged_in() ) {
			require_once WKPOSADN_AUTO_PRINT_PLUGIN_FILE . 'inc/autoload.php';
			if ( function_exists( 'wkwc_hpos_compatible' ) ) {

				wkwc_hpos_compatible( __FILE__ );
			}
			new Includes\WKPOSADN_File_Handler();
		}
	}

	add_action( 'plugins_loaded', 'wkposadn_auto_print_includes' );
}
if ( function_exists( 'wkwc_load_text_domain' ) ) {
	function wkwc_load_text_domain() {
		load_plugin_textdomain( 'woo-auto-print-invoice', false, basename( __DIR__ ) . '/languages' );
	}
	add_action( 'init', 'wkwc_load_text_domain' );
}


