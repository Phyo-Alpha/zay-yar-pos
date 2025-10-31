<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 6.0.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Config;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Includes\Front;

/**
 * Pos user login api.
 */
class WKWCPOS_API_Config {
	/**
	 * Base name.
	 *
	 * @var string $base The route base.
	 */
	public $base = 'get-config';

	/**
	 * Namespace name.
	 *
	 * @var string $namespace The route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Database object.
	 *
	 * @var object $db Database object.
	 */
	protected $db;

	/**
	 * Error class object.
	 *
	 * @var object $error Error class object.
	 */
	public $error;

	/**
	 * Authentication class object.
	 *
	 * @var object $authentication Authentication class object.
	 */
	public $authentication;

	/**
	 * Constructor.
	 */
	public function __construct() {
		global $wpdb;

		$this->db             = $wpdb;
		$this->error          = new WKWCPOS_API_Error_Handler();
		$this->authentication = new WKWCPOS_API_Authentication();
	}

	/**
	 * Function to retrieve all configuration data for the POS system.
	 *
	 * This function handles the retrieval of configuration data for the POS system,
	 * including user details, outlet information, payment options, and various settings.
	 * It validates the user's authentication key, fetches the user's outlet, and prepares
	 * the necessary data to be sent as a response.
	 *
	 * @param array $request The request data containing the logged-in user ID.
	 *
	 * @return array An array containing the configuration data and success status.
	 *               If an error occurs, it returns an error response.
	 */
	public function get_all_config( $request ) {
		try {
			$user_id = $request['logged_in_user_id'];

			$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );
			if ( 'ok' !== $validate_auth_key ) {
				return array(
					'session_id'             => $validate_auth_key,
					'status'                 => 401,
					'invalid_auth_key_error' => esc_html__( 'Please provide valid Auth Key.', 'wc_pos' ),
					'success'                => false,
				);
			}
			$outlet_id    = $this->db->get_var( $this->db->prepare( "SELECT outlet_id FROM {$this->db->prefix}woocommerce_pos_outlet_map WHERE user_id=%d", $user_id ) );
			$outlet_data  = $this->db->get_row( $this->db->prepare( "SELECT * from {$this->db->prefix}woocommerce_pos_outlets WHERE id = %d", $outlet_id ), ARRAY_A );
			$user_data    = get_userdata( $user_id );
			$logo_invoice = get_option( '_pos_invoice_logo' );
			$dir          = wp_upload_dir();
			if ( ! empty( $logo_invoice ) ) {
				$logo_invoice = $dir['baseurl'] . $logo_invoice;
			} else {
				$logo_invoice = WK_WC_POS_API . '/assets/images/17241-200.png';
			}
			$fname       = $user_data->user_firstname;
			$lname       = $user_data->user_lastname;
			$email       = $user_data->user_email;
			$profile_pic = get_user_meta( $user_id, 'shr_pic', true );

			if ( ! empty( $profile_pic ) ) {
				$url = $dir['baseurl'];

				$profile_pic = $url . $profile_pic;
			} else {
				$profile_pic = get_avatar_url( $user_id );
			}
			$outlet_payment = array();
			if ( ! empty( $outlet_data ) ) {
						$outlet_payment = ! empty( $outlet_data['outlet_payment'] ) ? $outlet_data['outlet_payment'] : array();
				if ( ! empty( maybe_unserialize( $outlet_payment ) ) ) {
					$outlet_payment = implode( ', ', maybe_unserialize( $outlet_payment ) );
					$ids            = explode( ',', $outlet_payment );
					$ids            = array_map( 'intval', $ids );
					$placeholders   = implode( ', ', array_fill( 0, count( $ids ), '%d' ) );
					$outlet_payment = $this->db->get_results( $this->db->prepare( "SELECT id, payment_slug, payment_name from {$this->db->prefix}woocommerce_pos_payments WHERE payment_status=%d AND id IN ( $placeholders )", array_merge( array( 1 ), $ids ) ), ARRAY_A );
					$outlet_payment = maybe_unserialize( $outlet_payment );
				} else {
					$outlet_payment = array();
				}
			}
			$pos_screen_logo               = get_option( '_pos_logo_to_pos_screen' );
			$user                          = apply_filters(
				'wkwcpos_modify_default_user_data',
				array(
					'user_id'          => $user_id,
					'outlet_id'        => $outlet_id,
					'outlet_data'      => $outlet_data,
					'pos_user_phone'   => get_user_meta( $user_id, 'billing_phone', true ),
					'pos_user'         => $user_data,
					'logo_invoice'     => $logo_invoice,
					'fname'            => $fname,
					'lname'            => $lname,
					'email'            => $email,
					'profile_pic'      => $profile_pic,
					'payment_option'   => maybe_unserialize( $outlet_payment ),
					'tax_type'         => get_option( 'woocommerce_prices_include_tax' ),
					'tax_enabled'      => wc_tax_enabled(),
					'current_date'     => date_i18n( 'D M j, Y' ),
					'difference'       => ! empty( get_option( '_define_difference_after_absolute' ) ) ? intval( get_option( '_define_difference_after_absolute' ) ) : 5,
					'tax_display_cart' => get_option( 'woocommerce_tax_display_cart' ),
					'pos_screen_logo'  => $pos_screen_logo,
				)
			);
			$pos_endpoint                  = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			$logout_url                    = wp_logout_url( home_url( '/' . $pos_endpoint ) );
			$pos_variable_arr              = wkwcpos_get_all_pos_variable();
			$centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );
			$index_db_class                = new Front\WC_Pos_Index_Db();
			$global_state                  = new Front\WC_Pos_Store();
			$script_loader                 = new Front\WC_Pos_Script_Loader();
			$index_tables                  = $index_db_class->wc_pos_index_db_tables();
			$redux_store                   = $global_state->wc_pos_global_store();
			$redux_reducers                = $global_state->wc_pos_reducers();
			$mode                          = get_option( '_pos_theme_mode', 'default' );
			$primary                       = get_option( '_pos_primary_color', '#FC8019' );
			$secondary                     = get_option( '_pos_secondary_color', '#09AA29' );
			$primary_light                 = get_option( '_pos_primary_light_color', '#f7e1c9' );
			$localize_array                = array(
				'api_admin_ajax'                 => admin_url( 'admin-ajax.php' ),
				'pos_api_nonce'                  => wp_create_nonce( 'api-ajaxnonce' ),
				'logged_in'                      => $user,
				'service_worker'                 => WKWCPOS_SITE_URL . 'assets/service-worker.js',
				'logout_url'                     => $logout_url,
				'pos_tr'                         => $pos_variable_arr,
				'assets'                         => WK_WC_POS_API . 'assets',
				'orders_per_page'                => 50,
				'customers_per_page'             => 50,
				'wk_pos_validate_product_at_pay' => $centralized_inventory_enabled,
				'currency_format_num_decimals'   => esc_attr( wc_get_price_decimals() ),
				'currency_format_symbol'         => get_woocommerce_currency_symbol(),
				'currency_format_decimal_sep'    => esc_attr( wc_get_price_decimal_separator() ),
				'currency_format_thousand_sep'   => esc_attr( wc_get_price_thousand_separator() ),
				'auto_sync'                      => get_option( '_pos_auto_sync_offline_orders' ),
				'keyboard_enable'                => get_option( '_pos_enable_keyboard_shortcuts' ),
				'opening_drawer_enable'          => get_option( '_pos_opening_amount_drawer' ),
				'pos_invoice_option_enabled'     => get_option( '_pos_invoice_option' ),
				'pos_low_stock_warn'             => get_option( '_pos_low_stock_warn' ),
				'pos_payment_listing'            => get_option( '_pos_payment_method_listing', 'grid' ),
				'printer_type'                   => ! empty( get_option( '_pos_printer_type' ) ) ? get_option( '_pos_printer_type' ) : 'a4',
				'pos_path'                       => ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos',
				'currency_format'                => esc_attr( str_replace( array( '%1$s', '%2$s' ), array( '%s', '%v' ), get_woocommerce_price_format() ) ),   // For accounting JS.
				'product_image_shape'            => ! empty( get_option( '_pos_product_image_view' ) ) ? get_option( '_pos_product_image_view' ) : 'circle',
				'order_status_permission'        => get_option( '_pos_order_status_permission', 'enable' ),
				'index_tables'                   => $index_tables,
				'woocommerce_currency'           => get_woocommerce_currency(),
				'redux_store'                    => $redux_store,
				'redux_reducers'                 => $redux_reducers,
				'theme_mode'                     => $mode,
				'category_ui'                    => get_option( '_pos_category_listing_mode', 'new' ),
				'theme_colors'                   => array(
					'primary'       => $primary,
					'secondary'     => $secondary,
					'primary_light' => $primary_light,
				),
				'is_tax_enable'                  => ! empty( get_option( 'woocommerce_calc_taxes' ) ) ? get_option( 'woocommerce_calc_taxes' ) : 'no',
				'is_coupon_enable'               => ! empty( get_option( 'woocommerce_enable_coupons' ) ) ? get_option( 'woocommerce_enable_coupons' ) : 'yes',
				'wkwcpos_order_prefix'           => get_option( '_pos_order_id_prefix', '' ),
				'wkwcpos_toast_duration'         => 2000,
				'report_translation'             => $script_loader->get_report_translation(),
				'wc_order_statuses'              => wc_get_order_statuses(),
				'version'                        => WK_WC_POS_VERSION,
			);
			$site_url                      = WKWCPOS_SITE_URL;
			$rest_url                      = rest_url();
			$api_url                       = esc_url( "{$rest_url}pos/v1" );
			$wkwcpos_variables             = array(
				'PLUGIN_PATH'                      => esc_url( WK_WC_POS_API ),
				'HOME_URL'                         => esc_url( WKWCPOS_HOME_URL ),
				'POS_URL'                          => esc_url( WKWCPOS_HOME_URL . '/' . $pos_endpoint ),
				'POS_PATH'                         => esc_html( $pos_endpoint ),
				'WKWCPOS_SITE_URL'                 => esc_url( $site_url ),
				'WK_GET_JWT_TOKEN_ENDPOINT'        => esc_url( "{$api_url}/get-jwt-token" ),
				'WK_GET_CONFIG_ENDPOINT'           => esc_url( "{$api_url}/get-config" ),
				'WK_GET_SESSION_ID_ENDPOINT'       => esc_url( "{$api_url}/get-session-id" ),
				'WK_GET_ORDERS_ENDPOINT'           => esc_url( "{$api_url}/get-orders" ),
				'WK_GET_ORDERS_COUNT_ENDPOINT'     => esc_url( "{$api_url}/get-orders-count" ),
				'WK_UPDATE_ORDER_STATUS'           => esc_url( "{$api_url}/update-order-status" ),
				'WK_GET_ALL_PRODUCTS_IDS_ENDPOINT' => esc_url( "{$api_url}/get-products-id" ),
				'WK_PIN_PRODUCT_ENDPOINT'          => esc_url( "{$api_url}/pin-product" ),
				'WK_GET_POPULAR_PRODUCTS_ENDPOINT' => esc_url( "{$api_url}/get-products" ),
				'WK_CREATE_CUSTOMER_ENDPOINT'      => esc_url( "{$api_url}/create-customer" ),
				'WK_DELETE_CUSTOMER_ENDPOINT'      => esc_url( "{$api_url}/delete-customer" ),
				'WK_GET_CUSTOMERS_ENDPOINT'        => esc_url( "{$api_url}/get-customers" ),
				'WK_GET_CUSTOMERS_COUNT_ENDPOINT'  => esc_url( "{$api_url}/get-customers-count" ),
				'WK_GET_CUSTOMERS_SEARCH_ENDPOINT' => esc_url( "{$api_url}/get-customers-search" ),
				'WK_CREATE_ORDER_ENDPOINT'         => esc_url( "{$api_url}/create-order" ),
				'WK_CREATE_OFFLINE_ORDER_ENDPOINT' => esc_url( "{$api_url}/create-offline-order" ),
				'WK_CHECK_STOCK_ENDPOINT'          => esc_url( "{$api_url}/check-stock" ),
				'WK_CHECK_COUPON_ENDPOINT'         => esc_url( "{$api_url}/check-coupon" ),
				'WK_GET_TAX_DETAILS_ENDPOINT'      => esc_url( "{$api_url}/get-tax-details" ),
				'WK_GET_ALL_CATEGORIES_ENDPOINT'   => esc_url( "{$api_url}/get-all-categories" ),
				'WK_UPDATE_MANAGER_ENDPOINT'       => esc_url( "{$api_url}/update-manager" ),
				'WK_GET_COUNTRIES_ENDPOINT'        => esc_url( "{$api_url}/get-countries" ),
				'WK_GET_STATES_ENDPOINT'           => esc_url( "{$api_url}/get-states" ),
				'WK_GET_ALL_CURRENCIES_ENDPOINT'   => esc_url( "{$api_url}/currencies" ),
				'WK_GET_SALE_HISTORY_ENDPOINT'     => esc_url( "{$api_url}/get-sale-history" ),
				'WK_CREATE_DRAWER_PERDAY_ENDPOINT' => esc_url( "{$api_url}/create-drawer-perday" ),
				'WK_GET_INVOICE_TEMPLATE_ENDPOINT' => esc_url( "{$api_url}/get-invoice-template" ),
				'WK_GET_REPORT_ENDPOINT'           => esc_url( "{$api_url}/get-reports" ),
				'WK_GET_SEARCH_REPORT_ENDPOINT'    => esc_url( "{$api_url}/get-search-reports" ),
				'WK_CUSTOM_EMAILS'                 => esc_url( "{$api_url}/custom_emails" ),
				'WK_SYNC_HOLD_CART'                => esc_url( "{$api_url}/sync-hold-cart" ),
			);
			$localize_array                = apply_filters( 'wkwcpos_modify_localize_data', $localize_array );
			$wkwcpos_variables             = apply_filters( 'wkwcpos_modify_variables_data', $wkwcpos_variables );
			return array(
				'success'           => true,
				'apif_script'       => $localize_array,
				'wkwcpos_variables' => $wkwcpos_variables,
			);
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}

	/**
	 * Check user exist.
	 *
	 * @param string $email User email.
	 * @param string $pass User password.
	 *
	 * @return bool $user_exist Whether user exist or not.
	 */
	public function check_user_exist( $email, $pass ) {

		$user_exist = wp_authenticate( $email, $pass );

		if ( array_key_exists( 'errors', (array) $user_exist ) ) {
			$user_exist = false;
		}
		return $user_exist;
	}
}
