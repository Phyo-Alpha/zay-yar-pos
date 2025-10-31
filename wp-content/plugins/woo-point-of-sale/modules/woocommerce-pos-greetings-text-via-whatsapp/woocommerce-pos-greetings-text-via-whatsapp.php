<?php
/**
 * Sends WooCommerce POS receipt greetings via WhatsApp.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 2.0.0
 */

use POSADDONSRGW\Includes;

defined( 'ABSPATH' ) || exit;

// Define constants.
defined( 'POSADDONSRGW_PLUGIN_FILE' ) || define( 'POSADDONSRGW_PLUGIN_FILE', plugin_dir_path( __FILE__ ) );
defined( 'POSADDONSRGW_PLUGIN_URL' ) || define( 'POSADDONSRGW_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
defined( 'POSADDONSRGW_SCRIPT_VERSION' ) || define( 'POSADDONSRGW_SCRIPT_VERSION', '2.0.0' );

if ( ! function_exists( 'wkpossrgw_load_textdomain' ) ) {
	/**
	 * Loads the plugin's text domain for localization.
	 *
	 * This function ensures that the plugin's text domain is loaded, allowing for
	 * translation of the plugin's strings into different languages. It is hooked
	 * to the 'init' action with a priority of -1 to ensure early execution.
	 */
	function wkpossrgw_load_textdomain() {
		load_plugin_textdomain( 'wk-pos-srgw', false, basename( __DIR__ ) . '/languages' );
	}
	add_action( 'init', 'wkpossrgw_load_textdomain' );
}

if ( ! function_exists( 'wkpossrgw_includes' ) ) {

	/**
	 * Main plugin function.
	 *
	 * @version 1.0.0
	 */
	function wkpossrgw_includes() {
		if ( ! class_exists( 'WKWC_POS' ) ) {
			add_action(
				'admin_notices',
				function () {
					?>
				<div class="error">
					<?php /* translators: %s POS url */ ?>
					<p><?php printf( esc_html__( 'WooCommerce Pos Send Receipt Greetings Via Whatsapp depends on the latest version of %s plugin in order to work!', 'wk-pos-srgw' ), '<a href="https://store.webkul.com/WooCommerce-POS-System.html" target="_blank">' . esc_html__( 'WooCommerce POS', 'wk-pos-srgw' ) . '</a>' ); ?></p>
				</div>
					<?php
				}
			);
		} elseif ( ! file_exists( POSADDONSRGW_PLUGIN_FILE . 'vendor/autoload.php' ) ) {
			if ( is_admin() ) :
				?>
				<div class="error">
					<p><?php printf( esc_html__( 'WooCommerce Pos Send Receipt Greetings Via Whatsapp depends on the TWILIO SDK, kindly run command composer install inside plugin root directory', 'wk-pos-srgw' ), '<a href="http://www.woothemes.com/woocommerce/" target="_blank">' . esc_html__( 'WooCommerce', 'wk-pos-srgw' ) . '</a>' ); ?></p>
				</div>
					<?php
			endif;
		} else {
			require_once POSADDONSRGW_PLUGIN_FILE . 'inc/autoload.php';
			require_once POSADDONSRGW_PLUGIN_FILE . 'vendor/autoload.php';
			new Includes\Wkpossrgw_File_Handler();
		}
	}

	add_action( 'plugins_loaded', 'wkpossrgw_includes' );
}

if ( ! function_exists( 'wkpossrgw_add_hpos_submodule' ) ) {

	/**
	 * Add submodules.
	 *
	 * @param array $modules Submodules.
	 *
	 * @return array
	 */
	function wkpossrgw_add_hpos_submodule( $modules ) {

		if ( ! array_key_exists( 'hpos', $modules ) ) {
			$modules['hpos'] = array(
				'version' => 'HPOS Version',
				'file'    => 'wkwc-hpos/wkwc-hpos.php',
			);
		}

		return $modules;
	}

	add_filter( 'wkwc_modify_modules_list', 'wkpossrgw_add_hpos_submodule' );
}
