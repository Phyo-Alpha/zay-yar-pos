<?php
/**
 * WooCommerce POS API Setup.
 *
 * @version 1.0.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Inc;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_Error;

/**
 * Pos errors api class.
 */
class WKWCPOS_API_Error_Handler {
	/**
	 * Set api errors.
	 *
	 * @param string $error Type of error.
	 * @param object $e Error object.
	 *
	 * @return json
	 */
	public function set( $error, $e = '' ) {

		switch ( $error ) {
			case 'user_id_required':
				return new WP_Error( 'pos_user_id_required', esc_html__( 'POS manager ID is Required', 'wc_pos' ), array( 'status' => 200 ) );

			case 'user_not_exist':
				return new WP_Error( 'pos_user_not_exist', esc_html__( 'User do not exists', 'wc_pos' ), array( 'status' => 200 ) );

			case 'user_not_manager':
				return new WP_Error( 'pos_user_not_manager', esc_html__( 'No manager exist by that email.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'nonce_error':
				return new WP_Error( 'pos_nonce_error', esc_html__( 'Nonce did not verified.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customer_not_found':
				return new WP_Error( 'pos_customer_not_found', esc_html__( 'Customer not Found by requested ID.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customer_not_deleted':
				return new WP_Error( 'pos_customer_not_delete', esc_html__( 'Not able to Delete customer. Please try again.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customer_id_not_set':
				return new WP_Error( 'pos_customer_id_not_set', esc_html__( 'customer_id is required.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customer_not_created':
				return new WP_Error( 'pos_customer_not_create', esc_html__( 'Not able to Create customer. Please try again.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customer_name_or_email_empty':
				return new WP_Error( 'pos_customer_name_or_email_empty', esc_html__( 'Customer Name & Email is Required', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customer_email_exists':
				return new WP_Error( 'pos_customer_email_exists', esc_html__( 'Email already exists', 'wc_pos' ), array( 'status' => 200 ) );

			case 'customers_not_found':
				return new WP_Error( 'pos_customers_not_found', esc_html__( 'No customers found.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'invalid_coupon':
				return new WP_Error( 'pos_invalid_coupon', esc_html__( 'Invalid Coupon', 'wc_pos' ), array( 'status' => 200 ) );

			case 'country_is_empty':
				return new WP_Error( 'pos_country_is_empty', esc_html__( 'Parameter country_code not set. Pass a valid country code.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'all_field_required':
				return new WP_Error( 'pos_all_field_required', esc_html__( 'All Fields are required.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'outlet_update_error':
				return new WP_Error( 'pos_outlet_update_error', esc_html__( 'Missing params product_id, outlet_id, stock.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'pos_stock_unavailable':
				return new WP_Error( 'pos_pos_stock_unavailable', esc_html__( 'POS Stock is unavailable', 'wc_pos' ), array( 'status' => 200 ) );

			case 'form_data_empty':
				return new WP_Error( 'pos_form_data_empty', esc_html__( 'Please provide data', 'wc_pos' ), array( 'status' => 200 ) );

			case 'old_password_not_matched':
				return new WP_Error( 'pos_old_password_not_matched', esc_html__( 'You have entered a wrong password.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'password_blank_error':
				return new WP_Error( 'pos_form_data_empty', esc_html__( 'Please enter & confirm new password.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'user_data_required':
				return new WP_Error( 'pos_user_data_required', esc_html__( 'Data to update is required.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'outlet_user_map_not_found':
				return new WP_Error( 'pos_outlet_user_map_not_found', esc_html__( 'No mapped Outlet Found.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'insufficient_order_data':
				return new WP_Error( 'pos_insufficient_order_data', esc_html__( 'Insufficient Data For Creating Order.', 'wc_pos' ), array( 'status' => 200 ) );

			case 'order_empty':
				return new WP_Error( 'pos_order_empty', esc_html__( 'Order is Empty', 'wc_pos' ), array( 'status' => 200 ) );

			case 'exception':
				if ( empty( $e ) || ! is_object( $e ) || ! method_exists( $e, 'getErrorCode' ) || ! method_exists( $e, 'getMessage' ) ) {
					return new WP_Error( 'unknown_error', $error, array( 'status' => 500 ) );
				}
				return new WP_Error( $e->getErrorCode(), $e->getMessage(), array( 'status' => 500 ) );
		}
	}
}
