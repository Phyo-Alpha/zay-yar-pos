<?php
/**
 * Create pos connection with POS mobile app.
 *
 * @since 6.5.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Misc;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.


/**
 * Create pos connection with POS mobile app.
 */
class WKWCPOS_API_Create_Pos_Connection {
	/**
	 * Base name.
	 *
	 * @var string $base The route base.
	 */
	public $base = 'create-pos-connection';

	/**
	 * Namespace name.
	 *
	 * @var string $namespace The route namespace.
	 */
	public $namespace = 'pos/v1';


	/**
	 * Create pos connection.
	 *
	 * @param object $request Request object.
	 *
	 * @throws \Exception Throw exception.
	 */
	public function create_pos_connection( $request ) {
		$response = array(
			'error'   => true,
			'message' => '',
		);

		try {
			$connection_pwd = isset( $request['app_connection_password'] ) ? $request['app_connection_password'] : '';

			if ( empty( $connection_pwd ) ) {
				throw new \Exception( esc_html__( 'App connection password cannot be empty.', 'wc_pos' ) );
			}

			$connection_password = get_option( 'wkwcpos_api_password', '' );

			if ( empty( $connection_password ) ) {
				throw new \Exception( esc_html__( 'App connection password is not set by the amdin. Contact your admin to setup the app connection password.', 'wc_pos' ) );
			}

			if ( $connection_pwd !== $connection_password ) {
				throw new \Exception( esc_html__( 'Invalid app connection password.', 'wc_pos' ) );
			}

			$invoice_url  = WK_WC_POS_API . '/assets/images/17241-200.png';
			$invoice_logo = get_option( '_pos_invoice_logo' );

			if ( ! empty( $invoice_logo ) ) {
				$dir         = wp_upload_dir();
				$invoice_url = $dir['baseurl'] . $invoice_logo;
			}

			$data = array(
				'general'    => array(
					'pos_heading'                    => get_option( '_pos_heading_login', esc_html__( 'Point Of Sale System', 'wc_pos' ) ),
					'brand_name'                     => get_option( '_pos_footer_brand_name', esc_html__( 'Webkul', 'wc_pos' ) ),
					'brand_link'                     => esc_url( get_option( '_pos_footer_brand_link', 'https://store.webkul.com/woocommerce-point-of-sale.html' ) ),
					'inventory_type'                 => get_option( '_pos_inventory_type', 'centralized_stock' ),
					'zero_price_product_status'      => get_option( '_pos_enable_zero_price_products', 'disabled' ),
					'unit_price_feature'             => get_option( '_pos_unit_price_feature', 'enabled' ),
					'opening_amount_drawer_status'   => get_option( '_pos_opening_amount_drawer', 'enabled' ),
					'invoice_option'                 => get_option( '_pos_invoice_option', 'enabled' ),
					'mail_status'                    => get_option( '_pos_mails_at_pos_end', 'enabled' ),
					'keyboard_shortcuts'             => get_option( '_pos_enable_keyboard_shortcuts', 'enable' ),
					'header_logo_status'             => get_option( '_pos_logo_to_pos_screen', 'disabled' ),
					'order_status_change_permission' => get_option( '_pos_order_status_permission', 'enable' ),
				),
				'order'      => array(
					'low_stock_threshold'      => get_option( '_pos_low_stock_warn', '' ),
					'increase_roundoff_amount' => get_option( '_define_difference_after_absolute', 5 ),
					'order_id_prefix'          => get_option( '_pos_order_id_prefix', '' ),
				),
				'whatsapp'   => array(
					'message_to_client'                 => get_option( 'wkpossrgw_whatsapp_message_to_client', 'disable' ),
					'automatic_order_receipt_to_client' => get_option( 'wkpossrgw_auto_order_receipt_to_client', 'disable' ),
					'order_receipt_to_client'           => get_option( 'wkpossrgw_order_receipt_to_client', 'disable' ),
					'send_message_to_multiple_client'   => get_option( 'wkpossrgw_message_to_multiple_client', 'disable' ),
				),
				'app'        => array(
					'name'             => get_option( '_pos_pwa_name', '' ),
					'short_name'       => get_option( '_pos_pwa_shortname', '' ),
					'theme_color'      => get_option( '_pos_pwa_themecolor', '' ),
					'background_color' => get_option( '_pos_pwa_bgcolor', '' ),
					'icons'            => array(
						'48_icon'  => ! empty( get_option( '_pos_pwa_icon48' ) ) ? site_url( get_option( '_pos_pwa_icon48' ) ) : WK_WC_POS_API . 'assets/images/48.png',
						'96_icon'  => ! empty( get_option( '_pos_pwa_icon96' ) ) ? site_url( get_option( '_pos_pwa_icon96' ) ) : WK_WC_POS_API . 'assets/images/96.png',
						'144_icon' => ! empty( get_option( '_pos_pwa_icon144' ) ) ? site_url( get_option( '_pos_pwa_icon144' ) ) : WK_WC_POS_API . 'assets/images/144.png',
						'196_icon' => ! empty( get_option( '_pos_pwa_icon196' ) ) ? site_url( get_option( '_pos_pwa_icon196' ) ) : WK_WC_POS_API . 'assets/images/196.png',
					),
				),
				'appearance' => array(
					'theme'                  => get_option( '_pos_theme_mode', 'default' ),
					'primary_color'          => get_option( '_pos_primary_color', '#FC8019' ),
					'secondary_color'        => get_option( '_pos_secondary_color', '#09AA29' ),
					'primary_light_color'    => get_option( '_pos_primary_light_color', '#f7e1c9' ),
					'product_image_view'     => get_option( '_pos_product_image_view', ' circle' ),
					'payment_method_listing' => get_option( '_pos_payment_method_listing', 'grid' ),
				),
				'endpoint'   => get_option( '_pos_endpoint_name', 'pos' ),
				'invoice'    => array(
					'page_type' => get_option( '_pos_printer_type', 'a4' ),
					'logo'      => $invoice_url,
				),
			);

			$data = apply_filters( 'wkwcpos_modify_pos_connection_data', $data, $request );

			$response = array(
				'error'   => false,
				'message' => esc_html__( 'App connected successfully.', 'wc_pos' ),
				'data'    => $data,
			);
		} catch ( \Exception $ex ) {
			$response['message'] = $ex->getMessage();
		}

		return $response;
	}
}
