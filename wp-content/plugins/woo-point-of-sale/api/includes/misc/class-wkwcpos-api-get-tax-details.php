<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Misc;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Api\Helper\WKWCPOS_API_User_Outlet_Helper;

/**
 * Get tax details class.
 */
class WKWCPOS_API_Get_Tax_Details {
	/**
	 * Base Name
	 *
	 * @var string $base the route base
	 */
	public $base = 'get-tax-details';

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
	 * User outlet helper class object.
	 *
	 * @var object $helper User outlet helper class object.
	 */
	public $helper;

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
		$this->helper         = new WKWCPOS_API_User_Outlet_Helper();
		$this->authentication = new WKWCPOS_API_Authentication();
	}

	/**
	 * Get tax details.
	 *
	 * @param array $request Request array.
	 *
	 * @return array|object $rates Tax rates.
	 */
	public function get_tax_details( $request ) {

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

		$rates = array();

		$tax = new \WC_Tax();

		$pos_user = $request['logged_in_user_id'];

		$outlet_id = $this->helper->get_pos_user_outlet_with_status( $pos_user );

		if ( ! empty( $outlet_id ) ) {
			$pos_outlet = $this->helper->get_pos_outlet( $outlet_id );
			$classes    = $tax->get_tax_rate_classes();
			$tax_rate   = $tax->find_rates(
				array(
					'country'  => $pos_outlet->outlet_country,
					'city'     => $pos_outlet->outlet_city,
					'state'    => $pos_outlet->outlet_state,
					'postcode' => $pos_outlet->outlet_postcode,
				)
			);
			if ( ! empty( $tax_rate ) ) {
				$rates[] = array_merge(
					array_values( $tax_rate )[0],
					array(
						'rate_id'   => array_keys( $tax_rate )[0],
						'tax_class' => '',
					)
				);
			}
			if ( ! empty( $classes ) ) {
				foreach ( $classes as $tax_class ) {
					$ctax_rate = $tax->find_rates(
						array(
							'country'   => $pos_outlet->outlet_country,
							'city'      => $pos_outlet->outlet_city,
							'state'     => $pos_outlet->outlet_state,
							'postcode'  => $pos_outlet->outlet_postcode,
							'tax_class' => $tax_class->slug,
						)
					);
					if ( ! empty( $ctax_rate ) ) {
						$rates[] = array_merge(
							array_values( $ctax_rate )[0],
							array(
								'rate_id'   => array_keys( $ctax_rate )[0],
								'tax_class' => $tax_class->slug,
							)
						);
					}
				}
			}
		}

		return apply_filters( 'wkwcpos_modify_tax_details_at_pos', $rates, $pos_user );
	}
}
