<?php
/**
 * POS Search Report API.
 *
 * @package WooCommerce Point of Sale.
 * @since    4.3.0
 */

namespace WKWC_POS\Api\Includes\Reports;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;

/**
 * POS Search Report API.
 *
 * @class WKWCPOS_API_Search_Reports.
 */
class WKWCPOS_API_Search_Reports {
	/**
	 * Base Name.
	 *
	 * @var string the route base.
	 */
	public $base = '/get-search-reports';

	/**
	 * Namespace Name.
	 *
	 * @var string The route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Database object.
	 *
	 * @var object $db Database object.
	 */
	protected $db = '';

	/**
	 * Authentication class object.
	 *
	 * @var object $authentication Authentication class object.
	 */
	protected $authentication;

	/**
	 * Constructor.
	 */
	public function __construct() {
		global $wpdb;
		$this->db             = $wpdb;
		$this->authentication = new WKWCPOS_API_Authentication();
	}

	/**
	 * Get report search data.
	 *
	 * @param object|array $request Request object.
	 *
	 * @return array $search_data Search data.
	 */
	public function get_report_search_data( $request ) {

		$search_data = array();

		$user_id = isset( $request['user_id'] ) && 0 < intval( $request['user_id'] ) ? intval( $request['user_id'] ) : 0;

		$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );

		$type   = isset( $request['type'] ) ? $request['type'] : '';
		$search = isset( $request['search'] ) ? $request['search'] : '';

		if ( 'ok' === $validate_auth_key && ! empty( $type ) && ! empty( $search ) ) {
			$search = esc_sql( $search );

			$args = array(
				'posts_per_page' => -1,
				'orderby'        => 'title',
				'order'          => 'asc',
				'post_status'    => 'publish',
				's'              => $search,
			);

			switch ( $type ) {
				case 'product_name':
					$args['post_type'] = array( 'product', 'product_variation' );

					$products = get_posts( $args );

					$parent_products = array();
					foreach ( $products as $product ) {
						if ( 'product_variation' === $product->post_type ) {
							$parent_id = $product->post_parent;

							if ( ! in_array( (int) $parent_id, $parent_products, true ) ) {
								$parent_products[] = (int) $parent_id;
							}
						}

						$search_data[] = array(
							'value' => $product->ID,
							'title' => $product->post_title,
						);
					}

					$search_data = array_filter(
						$search_data,
						function ( $item ) use ( $parent_products ) {
							return ! in_array( (int) $item['value'], $parent_products, true );
						}
					);

					$search_data = array_values( $search_data );
					break;

				case 'coupon_code':
					$args['post_type'] = 'shop_coupon';

					$coupons = get_posts( $args );

					foreach ( $coupons as $coupon ) {
						$search_data[] = array(
							'value' => $coupon->post_title,
							'title' => $coupon->post_title,
						);
					}
					break;
				case 'cashier':
					$args  = array(
						'role'           => 'pos_user',
						'search'         => "*$search*",
						'search_columns' => array( 'user_login', 'user_email', 'user_nicename', 'display_name' ),
						'orderby'        => 'user_nicename',
						'order'          => 'ASC',
					);
					$users = get_users( $args );
					if ( ! empty( $users ) ) {
						foreach ( $users as $key => $user ) {
							$search_data[] = array(
								'value' => $user->ID,
								'title' => ! empty( $user->data->display_name ) ? $user->data->display_name : $user->data->user_nicename,
							);
						}
					}

					break;

				case 'payment_method':
					$payment_methods = $this->db->get_results( $this->db->prepare( "SELECT payment_name FROM {$this->db->prefix}woocommerce_pos_payments WHERE payment_name LIKE %s", '%' . $search . '%' ), ARRAY_A );

					foreach ( $payment_methods as $payment_method ) {
						$search_data[] = array(
							'value' => $payment_method['payment_name'],
							'title' => $payment_method['payment_name'],
						);
					}

					$cash = esc_html__( 'Cash', 'wc_pos' );
					$card = esc_html__( 'Card Payment', 'wc_pos' );

					if ( false !== strpos( strtolower( $cash ), strtolower( $search ) ) ) {
						$search_data[] = array(
							'value' => strtolower( $cash ),
							'title' => $cash,
						);
					}

					if ( false !== strpos( strtolower( $card ), strtolower( $search ) ) ) {
						$search_data[] = array(
							'value' => $card,
							'title' => $card,
						);
					}

					break;
			}
		}

		$search_data = apply_filters( 'wkwcpos_modify_report_search_result', $search_data, $request, $type, $search );

		return $search_data;
	}
}
