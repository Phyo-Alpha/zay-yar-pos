<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Customers;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Api\Helper\WKWCPOS_API_User_Outlet_Helper;

/**
 * Get customers.
 */
class WKWCPOS_API_Get_Customers {
	/**
	 * Base name.
	 *
	 * @var string $base The route base.
	 */
	public $base = 'get-customers';

	/**
	 * Namespace name.
	 *
	 * @var string $namespace The route namespace.
	 */
	public $namespace = 'pos/v1';

	/**
	 * Database object.
	 *
	 * @var object $db Database.
	 */
	protected $db = '';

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
		$this->db             = $wpdb;
		$this->error          = new WKWCPOS_API_Error_Handler();
		$this->authentication = new WKWCPOS_API_Authentication();
		$this->helper         = new WKWCPOS_API_User_Outlet_Helper();
	}

	/**
	 * Get customer api callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return mixed
	 */
	public function get_customers( $request ) {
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

			if ( ! isset( $request['logged_in_user_id'] ) || empty( $request['logged_in_user_id'] ) ) {
				return $this->error->set( 'user_id_required' );
			}

			$manager_id = $request['logged_in_user_id'];

			$outlet_id = $this->helper->get_pos_user_outlet_with_status( $manager_id );

			if ( ! empty( $outlet_id ) ) {
				$page = ! empty( $request['page'] ) ? $request['page'] : 0;

				$per_page = ! empty( $request['per_page'] ) ? $request['per_page'] : 100;

				$customers     = get_users(
					array(
						'role'    => 'customer',
						'orderby' => 'registered',
						'fields'  => 'ID',
						'number'  => $per_page,
						'offset'  => $page * $per_page,
					)
				);
				$customers_arr = array();

				if ( ! empty( $customers ) ) {
					foreach ( $customers as $customer_id ) {
						$customers_arr[] = $this->get_customer_data( $customer_id );
					}

					return apply_filters( 'wkwcpos_modify_all_customer_details_at_pos', $customers_arr, $manager_id, $outlet_id, $page );
				} else {
					return $this->error->set( 'customers_not_found' );
				}
			} else {
				return $this->error->set( 'customers_not_found' );
			}
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}
	/**
	 * Get customer count api callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return mixed
	 */
	public function get_customers_count( $request ) {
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

			if ( ! isset( $request['logged_in_user_id'] ) || empty( $request['logged_in_user_id'] ) ) {
				return $this->error->set( 'user_id_required' );
			}

			$outlet_id = $this->helper->get_pos_user_outlet_with_status( $user_id );

			if ( empty( $outlet_id ) ) {
				return $this->error->set( 'outlet_user_map_not_found' );
			}
			$user_query  = new \WP_User_Query( array( 'role' => 'customer' ) );
			$users_count = (int) $user_query->get_total();

			return apply_filters(
				'wkwcpos_modify_get_customers_count',
				array(
					'total_customers'  => $users_count,
					'default_customer' => $this->get_default_customer(),
				),
				$user_id
			);
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}
	/**
	 * Get customer search api callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return mixed
	 */
	public function get_customers_search( $request ) {
		try {
			$user_id       = $request['logged_in_user_id'];
			$search_string = $request['search'];

			$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );

			if ( 'ok' !== $validate_auth_key ) {
				return array(
					'session_id'             => $validate_auth_key,
					'status'                 => 401,
					'invalid_auth_key_error' => esc_html__( 'Please provide valid Auth Key.', 'wc_pos' ),
					'success'                => false,
				);
			}

			if ( ! isset( $request['logged_in_user_id'] ) || empty( $request['logged_in_user_id'] ) ) {
				return $this->error->set( 'user_id_required' );
			}
			$query  = array(
				'role'           => 'customer',
				'fields'         => 'ID',
				'search'         => "*{$search_string}*",
				'search_columns' => array(
					'user_login',
					'user_nicename',
					'user_email',
					'display_name',
				),
			);
			$query1 = array(
				'role'       => 'customer',
				'fields'     => 'ID',
				'meta_query' => array(
					'relation' => 'OR',
					array(
						'key'     => 'first_name',
						'value'   => $search_string,
						'compare' => 'LIKE',
					),
					array(
						'key'     => 'last_name',
						'value'   => $search_string,
						'compare' => 'LIKE',
					),
					array(
						'key'     => 'billing_phone',
						'value'   => $search_string,
						'compare' => 'LIKE',
					),
				),
			);

			$customers_data    = array();
			$customers_query   = new \WP_User_Query( $query );
			$customers_query1  = new \WP_User_Query( $query1 );
			$customers_results = array_unique( array_merge( $customers_query->get_results(), $customers_query1->get_results() ) );

			if ( ! empty( $customers_results ) ) {
				foreach ( $customers_results as $customer_id ) {
					$customers_data[] = $this->get_customer_data( $customer_id );
				}
			}

			return apply_filters( 'wkwcpos_modify_search_customers_response', $customers_data, $user_id, $search_string );
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}

	/**
	 * Get default customer details.
	 *
	 * @return array $default_customer Default customer details.
	 */
	public function get_default_customer() {
		$default_customer = array();
		$customer_id      = $this->db->get_var( $this->db->prepare( "SELECT `user_id` FROM {$this->db->usermeta} WHERE `meta_key`=%s AND `meta_value`=%d", 'deault_customer_pos', 1 ) );

		if ( ! empty( $customer_id ) ) {
			$default_customer = $this->get_customer_data( $customer_id );
		}

		return $default_customer;
	}

	/**
	 * Get customer data.
	 *
	 * @param int $customer_id Customer id.
	 *
	 * @return array $customer_data Customer data.
	 */
	public function get_customer_data( $customer_id ) {
		$customer_data = array();
		$customer      = new \WC_Customer( $customer_id );

		$coupon_details = array();

		$coupons = $this->db->get_results( $this->db->prepare( "SELECT ID, post_title FROM {$this->db->prefix}posts as posts JOIN {$this->db->prefix}postmeta as postmeta ON posts.ID=postmeta.post_id WHERE posts.post_type=%s AND posts.post_status=%s AND postmeta.meta_key=%s AND postmeta.meta_value LIKE %s", 'shop_coupon', 'publish', 'customer_email', "%{$customer->get_email()}%" ) );

		if ( ! empty( $coupons ) ) {
			foreach ( $coupons as $key => $coupon ) {
				$c = new \WC_Coupon( $coupon->post_title );

				$coupon_details[] = array(
					'code'               => $c->get_code(),
					'price'              => wc_format_decimal( $c->get_amount(), 2 ),
					'type'               => $c->get_discount_type(),
					'product_ids'        => $c->get_data()['product_ids'],
					'product_categories' => $c->get_data()['product_categories'],
					'email_restrictions' => $c->get_data()['email_restrictions'],
				);
			}
		}

		$customer_data = array(
			'id'         => $customer->get_id(),
			'email'      => $customer->get_email(),
			'first_name' => $customer->get_first_name(),
			'last_name'  => $customer->get_last_name(),
			'username'   => $customer->get_username(),
			'avatar_url' => $customer->get_avatar_url(),

			'coupons'    => $coupon_details,

			'billing'    => array(
				'first_name' => $customer->get_billing_first_name(),
				'last_name'  => $customer->get_billing_last_name(),
				'company'    => $customer->get_billing_company(),
				'address_1'  => $customer->get_billing_address_1(),
				'address_2'  => $customer->get_billing_address_2(),
				'city'       => $customer->get_billing_city(),
				'state'      => $customer->get_billing_state(),
				'postcode'   => $customer->get_billing_postcode(),
				'country'    => $customer->get_billing_country(),
				'email'      => $customer->get_billing_email(),
				'phone'      => $customer->get_billing_phone(),
			),
			'shipping'   => array(
				'first_name' => $customer->get_shipping_first_name(),
				'last_name'  => $customer->get_shipping_last_name(),
				'company'    => $customer->get_shipping_company(),
				'address_1'  => $customer->get_shipping_address_1(),
				'address_2'  => $customer->get_shipping_address_2(),
				'city'       => $customer->get_shipping_city(),
				'state'      => $customer->get_shipping_state(),
				'postcode'   => $customer->get_shipping_postcode(),
				'country'    => $customer->get_shipping_country(),
			),
		);

		$is_default = $customer->get_meta( 'deault_customer_pos' );

		$customer_data['is_true']          = $is_default;
		$customer_data['default_customer'] = $is_default;
		$customer_data                     = apply_filters( 'manage_custom_customer_details_support', $customer_data, $customer, 0 );

		return $customer_data;
	}
}
