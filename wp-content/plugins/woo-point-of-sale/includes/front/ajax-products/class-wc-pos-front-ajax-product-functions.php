<?php
/**
 * This file handles all front end ajax callbacks.
 *
 * @package WooCommerce Point of Sale
 * @version 4.1.0
 */

namespace WKWC_POS\Includes\Front\Ajax_Products;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\Outlet\Product\Outlet_Product_Helper;

if ( ! class_exists( 'WC_Pos_Front_Ajax_Product_Functions' ) ) {
	/**
	 * Pos front ajax product functions class.
	 */
	class WC_Pos_Front_Ajax_Product_Functions {
		/**
		 * WordPress database object.
		 *
		 * @var object $db WordPress database object.
		 */
		protected $db;

		/**
		 * Current logged in user id.
		 *
		 * @var int $current_user Current logged in user id.
		 */
		protected $current_user;

		/**
		 * Centralized inventory enabled/disabled.
		 *
		 * @var bool $centralized_inventory_enabled Centralized inventory enabled/disabled.
		 */
		protected $centralized_inventory_enabled = false;

		/**
		 * Outlet helper class instance.
		 *
		 * @var object $product_obj Outlet helper class instance.
		 */
		protected $product_obj = '';

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			global $wpdb;
			$this->db                            = $wpdb;
			$this->current_user                  = get_current_user_id();
			$this->centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );
			$this->product_obj                   = new Outlet_Product_Helper();
		}

		/**
		 * Get all products.
		 */
		public function get_all_products() {
			if ( check_ajax_referer( 'api-ajaxnonce', 'nonce', false ) ) {
				$paged         = filter_input( INPUT_POST, 'paged', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				$args          = array(
					'post_type'      => 'product',
					'posts_per_page' => 100,
					'paged'          => $paged,
				);
				$product_array = array();
				$products      = get_posts( $args );
				$i             = 0;
				foreach ( $products as $pvalue ) {
					$variation_arr = array();
					$_product      = wc_get_product( $pvalue->ID );
					$product_type  = $_product->get_type();
					if ( 'variable' === $product_type ) {
						$product_variations        = $_product->get_available_variations();
						$p_id                      = $_product->get_id();
						$product_array[ $i ]['id'] = $p_id;
						foreach ( $product_variations as $vvalue ) {
							array_push(
								$variation_arr,
								array(
									'id'  => $vvalue['variation_id'],
									'qty' => $vvalue['max_qty'],
								)
							);
						}
						if ( ! empty( $variation_arr ) ) {
							$product_array[ $i ]['variations'] = $variation_arr;
						} else {
							$product_array[ $i ]['variations'] = false;
						}
						++$i;
					} elseif ( 'simple' === $product_type ) {
						$p_id                = $_product->get_id();
						$product_array[ $i ] = array(
							'id'         => $p_id,
							'variations' => false,
							'qty'        => $_product->get_stock_quantity(),
						);
						++$i;
					}
				}
				wp_send_json( $product_array );
				wp_die();
			}
		}

		/**
		 * Retrieves all products for a specific outlet.
		 *
		 * This function handles an AJAX request to fetch all products associated with a particular outlet.
		 * It checks the nonce for security, retrieves the products using a helper method,
		 * and sends a JSON response with the products or an error message.
		 *
		 * @throws \Exception If the nonce is not verified or if there is an error during product retrieval.
		 */
		public function wkwcpos_get_outlet_all_products() {
			try {
				if ( ! check_ajax_referer( 'api-ajaxnonce', 'nonce', false ) ) {
					throw new \Exception( esc_html__( 'Nonce is not Verified', 'wc_pos' ), 1 );
				}
				$outlet_id = filter_input( INPUT_POST, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				$products  = $this->product_obj->get_all_disabled_products_by_vendor( $outlet_id );
				wp_send_json_success( $products );
			} catch ( \Exception $e ) {
				wp_send_json_error( $e->getMessage() );
			}
		}

		/**
		 * Enables products for a specific outlet.
		 *
		 * This function handles an AJAX request to enable products for a particular outlet.
		 * It checks the nonce for security, retrieves the outlet ID and product data from the POST request,
		 * and then processes each product to either insert or update its status to 'enabled' in the database.
		 * Finally, it sends a JSON response indicating success or failure.
		 *
		 * @throws \Exception If the nonce is not verified or if there is an error during product processing.
		 */
		public function wkwcpos_get_enable_products() {
			try {
				if ( ! check_ajax_referer( 'api-ajaxnonce', 'nonce', false ) ) {
					throw new \Exception( esc_html__( 'Nonce is not Verified', 'wc_pos' ), 1 );
				}
				$outlet_id = filter_input( INPUT_POST, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				$data      = filter_input( INPUT_POST, 'data', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
				// Add a delay of 2 seconds.
				if ( ! empty( $data ) ) {
					global $wpdb;
					foreach ( $data as $product ) {
						$product_id    = $product['ID'];
						$product_exist = $wpdb->get_row( $wpdb->prepare( "SELECT pos_status FROM {$wpdb->prefix}woocommerce_pos_outlet_product_map WHERE outlet_id=%d AND product_id=%d", $outlet_id, $product_id ), ARRAY_A );
						$product_data  = array(
							'outlet_id'  => $outlet_id,
							'product_id' => $product_id,
							'pos_status' => 'enabled',
						);
						switch ( true ) {
							case ! empty( $product_exist['pos_status'] ) && 'enabled' !== $product_exist['pos_status']:
								$this->product_obj->wcpos_update_outlet_product( $product_data );
								break;
							case empty( $product_exist['pos_status'] ):
								$this->product_obj->wcpos_insert_outlet_product( $product_data );
								break;
							default:
								// code.
								break;
						}
					}
				}
				wp_send_json_success(
					array(
						'msg'          => 'products enabled',
						'redirect_url' => admin_url( 'admin.php?page=pos-outlets&tab=manage-products&outlet_action=edit&outlet_id=' . $outlet_id ),
					)
				);
			} catch ( \Exception $e ) {
				wp_send_json_error( $e->getMessage() );
			}
		}
	}
}
