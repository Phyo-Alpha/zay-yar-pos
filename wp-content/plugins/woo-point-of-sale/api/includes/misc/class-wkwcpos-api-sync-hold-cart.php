<?php
/**
 * WooCommerce POS API Sync hold carts
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Misc;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;

/**
 * Sync hold cart class.
 */
class WKWCPOS_API_Sync_Hold_Cart {
	/**
	 * Base Name
	 *
	 * @var string $base the route base
	 */
	public $base = 'sync-hold-cart';

	/**
	 * Namespace Name
	 *
	 * @var string $namespace the route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Database object.
	 *
	 * @var object $db Database object.
	 */
	public $db = '';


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

		$this->db = $wpdb;

		$this->error          = new WKWCPOS_API_Error_Handler();
		$this->authentication = new WKWCPOS_API_Authentication();
	}

	/**
	 * Sync hold cart.
	 *
	 * @param object $request Request object.
	 */
	public function sync_hold_cart( $request ) {
		$user_id           = $request['logged_in_user_id'];
		$hold_cart         = $request->get_param( 'hold_cart' );
		$action            = $request->get_param( 'action' );
		$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );

		if ( 'ok' !== $validate_auth_key ) {
			return array(
				'session_id'             => $validate_auth_key,
				'status'                 => 401,
				'invalid_auth_key_error' => esc_html__( 'Please provide valid Auth Key.', 'wc_pos' ),
				'success'                => false,
			);
		}
		switch ( $action ) {
			case 'insert':
				if ( ! empty( $hold_cart['cashier'] ) ) {
					$query_data = array(
						'outlet_id'  => $hold_cart['outlet_id'],
						'cashier_id' => $hold_cart['cashier'],
						'cart_data'  => maybe_serialize(
							array(
								'hold_data' => $hold_cart['hold_data'],
								'cart_data' => $hold_cart['cart_data'],
							)
						),
					);
					$this->db->insert( "{$this->db->prefix}woocommerce_pos_hold_carts", $query_data );
					wp_send_json_success( array( 'insert_id' => $this->db->insert_id ) );
				}
				break;
			case 'get':
				if ( ! empty( $hold_cart['cashier'] ) && $hold_cart['outlet_id'] ) {
					$hold_carts = $this->db->get_results( $this->db->prepare( "SELECT * FROM {$this->db->prefix}woocommerce_pos_hold_carts WHERE `outlet_id`=%d AND `cashier_id`=%d", intval( $hold_cart['outlet_id'] ), intval( $hold_cart['cashier'] ) ) );

					if ( ! empty( $hold_carts ) ) {
						foreach ( $hold_carts as $key => $hold_cart ) {
							$hold_carts[ $key ]->cart_data = maybe_unserialize( $hold_cart->cart_data );
						}
					}
					wp_send_json_success( $hold_carts );
				}
				break;
			case 'delete':
				if ( ! empty( $hold_cart['database_id'] ) ) {
					$this->db->delete( "{$this->db->prefix}woocommerce_pos_hold_carts", array( 'id' => $hold_cart['database_id'] ) );
					wp_send_json_success( array( 'deleted_id' => $hold_cart['database_id'] ) );
				}
				break;

			default:
				// code...
				break;
		}
	}
}
