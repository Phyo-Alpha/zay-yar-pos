<?php
/**
 * Plugin Name:          WooCommerce Point of Sale
 * Plugin URI:           https://codecanyon.net/item/wordpress-woocommerce-pos-system-point-of-sale/21254976
 * Description:          WooCommerce Point of sale module will create offline and online stock management for the products and orders.
 * Version:              6.6.0
 * Author:               Webkul
 * Author URI:           https://webkul.com
 * License:              license.txt included with plugin
 * License URI:          https://store.webkul.com/license.html
 * Domain Path:          languages/
 * Text Domain:          wc_pos
 * Requires at least:    6.5
 * Tested up to:         6.8
 * WC requires at least: 9.0
 * WC tested up to:      10.1
 * Requires PHP:         7.4
 * Tested up to PHP:     8.4
 * Requires Plugins:     woocommerce
 *
 * HPOS Version:         2.1.1
 * WKPU_Updates:         1.1.0
 * WHATSAPP_Greetings:   2.0.0
 * WKLWDT:               202509151800
 *
 * @package WooCommerce Point of Sale
 */

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes;
use WKWC_POS\Helper\Server;
use WKWC_POS\Includes\Filters\WC_Pos_Filter_Callbacks;

// Define Constants.

! defined( 'WK_WC_POS_API' ) && define( 'WK_WC_POS_API', plugin_dir_url( __FILE__ ) );

! defined( 'WK_WC_POS_BASENAME' ) && define( 'WK_WC_POS_BASENAME', plugin_basename( __FILE__ ) );

! defined( 'WKWCPOS_SITE_URL' ) && define( 'WKWCPOS_SITE_URL', site_url() );

! defined( 'WKWCPOS_HOME_URL' ) && define( 'WKWCPOS_HOME_URL', wp_parse_url( site_url(), PHP_URL_PATH ) ? wp_parse_url( site_url(), PHP_URL_PATH ) : '' );

! defined( 'WK_WC_POS_PLUGIN_FILE' ) && define( 'WK_WC_POS_PLUGIN_FILE', plugin_dir_path( __FILE__ ) );

! define( 'WK_WC_POS_DIR', untrailingslashit( plugin_dir_path( __FILE__ ) ) );

! defined( 'WK_WC_POS_VERSION' ) && define( 'WK_WC_POS_VERSION', '6.6.0' );

if ( ! function_exists( 'wkwcpos_load_textdomain' ) ) {
	/**
	 * Loads the plugin's text domain for localization.
	 *
	 * This function ensures that the plugin's text domain is loaded, allowing for
	 * translation of the plugin's strings into different languages. It is hooked
	 * to the 'init' action with a priority of -1 to ensure early execution.
	 */
	function wkwcpos_load_textdomain() {
		load_plugin_textdomain( 'wc_pos', false, basename( __DIR__ ) . '/languages' );
	}
	add_action( 'init', 'wkwcpos_load_textdomain' );
}

if ( ! function_exists( 'wkwcpos_check_woocommerce_is_activated' ) ) {
	/**
	 * Check woocommerce is activated.
	 */
	function wkwcpos_check_woocommerce_is_activated() {

		if ( ! class_exists( 'WooCommerce' ) ) {
			add_action( 'admin_notices', 'wkwcpos_activate_woocommerce_admin_notice_in_pos' );
		} else {
			require_once WK_WC_POS_PLUGIN_FILE . '/vendor/autoload.php';
			require_once WK_WC_POS_PLUGIN_FILE . '/modules/autoload.php';
			require_once WK_WC_POS_PLUGIN_FILE . '/includes/class-wkwc-pos.php';
			wkwc_hpos_compatible( __FILE__ );
			new WKWC_POS();
		}
	}

	add_action( 'plugins_loaded', 'wkwcpos_check_woocommerce_is_activated', -1 );
}

if ( ! function_exists( 'wkwcpos_add_hpos_submodule' ) ) {
	/**
	 * Add submodules.
	 *
	 * @param array $modules Submodules.
	 *
	 * @return array
	 */
	function wkwcpos_add_hpos_submodule( $modules ) {
		if ( ! array_key_exists( 'hpos', $modules ) ) {
			$modules['hpos'] = array(
				'version' => 'HPOS Version',
				'file'    => 'wkwc-hpos/wkwc-hpos.php',
			);
		}

		if ( ! array_key_exists( 'wkpu_updates', $modules ) ) {
			$modules['wkpu_updates'] = array(
				'version' => 'WKPU_Updates',
				'file'    => 'wk-plugin-updates/class-wkpu-updates.php',
			);
		}

		if ( ! array_key_exists( 'whatsapp_greeting', $modules ) ) {
			$modules['whatsapp_greeting'] = array(
				'version' => 'WHATSAPP_Greetings',
				'file'    => 'woocommerce-pos-greetings-text-via-whatsapp/woocommerce-pos-greetings-text-via-whatsapp.php',
			);
		}

		return $modules;
	}

	add_filter( 'wkwc_modify_modules_list', 'wkwcpos_add_hpos_submodule' );
}

/**
 * Admin notice function for WooCommerce not found.
 */
function wkwcpos_activate_woocommerce_admin_notice_in_pos() {
	?>
	<div class="error">
		<p>
			<?php esc_html_x( 'WooCommerce Point of Sale is enabled but not effective. It requires <a href="https://wordpress.org/plugins/woocommerce/" target="_blank">WooCommerce Plugin</a> in order to work.', 'Alert Message: WooCommerce requires', 'wc_pos' ); ?>
		</p>
	</div>
	<?php
}

if ( ! function_exists( 'wkwcpos_install_schema' ) ) {
	/**
	 * Schema install callback.
	 */
	function wkwcpos_install_schema() {
		require_once plugin_dir_path( __FILE__ ) . 'includes/install.php';
		require_once WK_WC_POS_PLUGIN_FILE . '/vendor/autoload.php';
		require_once WK_WC_POS_PLUGIN_FILE . 'includes/autoload.php';

		$obj = new Includes\WK_WC_POS_Install_Schema();
		$obj->wk_wc_pos_create_tables();

		$current_user_id = get_current_user_id();
		$filter_callback = new WC_Pos_Filter_Callbacks();
		$user            = get_userdata( $current_user_id );

		if ( ! empty( $user ) ) {
			$filter_callback->wkwcpos_remove_login_token( $current_user_id );
			$user_login = isset( $user->user_login ) ? $user->user_login : new \stdClass();
			$filter_callback->wkwcpos_set_login_token( $user_login, $user );
		}
		if ( class_exists( 'WooCommerce' ) ) {
			require_once plugin_dir_path( __FILE__ ) . 'includes/class-wkwcpos-service-worker-activator.php';
			WKWCPOS_Service_Worker_Activator::wkwcpos_activate();
		}
		if ( ! class_exists( 'WooCommerce' ) ) {
			add_action( 'admin_notices', 'wkwcpos_activate_woocommerce_admin_notice_in_pos' );
		} elseif ( get_option( 'wkwcpos_setup_finished', false ) ) {
			WC_Admin_Notices::add_custom_notice( 'wkwcpos-setup-install', wkwcpos_setup_wizard_notice() );
		}
	}

	register_activation_hook( __FILE__, 'wkwcpos_install_schema' );
}

register_deactivation_hook(
	__FILE__,
	function () {
		$server = Server\WC_Pos_Server_Helper::get_instance();
		if ( class_exists( 'WC_Admin_Notices' ) ) {
			WC_Admin_Notices::remove_notice( 'wkwcpos-setup-install' );
		}
		$cron_type = get_option( '_pos_cron_type' );
		if ( wp_next_scheduled( 'wkwcpos_cron_scheduled_tasks' ) && 'wp_cron' === $cron_type ) {
			wp_unschedule_event( time(), 'wkwcpos_cron_scheduled_tasks' );
		}
		$server->connect_disconnect_node_server( 'stop' );
		do_action( 'wkwcpos_add_custom_on_deactivation' );
	}
);

/**
 * Setup wizard notice function.
 */
function wkwcpos_setup_wizard_notice() {
	ob_start();
	?>
	<p><strong><?php echo esc_html__( 'Welcome to WooCommerce Point of Sale', 'wc_pos' ); ?></strong> <?php echo esc_html__( '&#8211; You&lsquo;re almost ready to start selling :)', 'wc_pos' ); ?></p>
	<p class="submit">
		<a href="<?php echo esc_url( admin_url( 'admin.php?page=wkwcpos-setup' ) ); ?>"
			class="button-primary"><?php esc_html_e( 'Run the Setup Wizard', 'wc_pos' ); ?></a> <a
			class="button-secondary skip"
			href="<?php echo esc_url( wp_nonce_url( add_query_arg( 'wc-hide-notice', 'wkwcpos-setup-install' ), 'woocommerce_hide_notices_nonce', '_wc_notice_nonce' ) ); ?>"><?php esc_html_e( 'Skip setup', 'wc_pos' ); ?></a>
	</p>
	<?php
	$output = ob_get_contents();
	ob_end_clean();

	return $output;
}


