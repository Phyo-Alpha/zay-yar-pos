<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Orders;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Api\Helper\WKWCPOS_API_User_Outlet_Helper;
use WKWC_POS\Helper\Order\WC_Pos_Orders_Helper;
use WKWC_POS\Helper\Outlet\WC_Pos_Outlet_Helper;

/**
 * Get orders api class.
 */
class WKWCPOS_API_Get_Orders {
	/**
	 * Base Name.
	 *
	 * @var string the route base
	 */
	public $base = 'get-orders';

	/**
	 * Namespace Name.
	 *
	 * @var string the route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Database object.
	 *
	 * @var object $db Database object.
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
	 * Today orders count.
	 *
	 * @var bool $today_orders Bool for get today orders.
	 */
	public $today_orders = false;

	/**
	 * Authentication class object.
	 *
	 * @var object $authentication Authentication class object.
	 */
	public $authentication;

	/**
	 * Order helper class object.
	 *
	 * @var WC_Pos_Orders_Helper $order_helper Order helper class object.
	 */
	protected $order_helper = null;

	/**
	 * Constructor.
	 */
	public function __construct() {
		global $wpdb;

		$this->db = $wpdb;

		$this->error          = new WKWCPOS_API_Error_Handler();
		$this->helper         = new WKWCPOS_API_User_Outlet_Helper();
		$this->authentication = new WKWCPOS_API_Authentication();
		$this->order_helper   = ! empty( $this->order_helper ) ? $this->order_helper : new WC_Pos_Orders_Helper();
	}

	/**
	 * Get pos order API Callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return array|Error Order on success or exception error.
	 */
	public function get_pos_order( $request ) {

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

			$pos_user = $request['logged_in_user_id'];

			$page     = $request['page'];
			$per_page = ! empty( $request['per_page'] ) ? $request['per_page'] : 100;

			$search = ! empty( $request['search'] ) ? $request['search'] : '';

			$table_name_order = $this->db->prefix . 'woocommerce_order_items';

			$table_name_ordermeta = $this->db->prefix . 'woocommerce_order_itemmeta';

			$outlet_id = $this->helper->get_pos_user_outlet_with_status( $pos_user );

			$order_detail_by_order_id = array();

			if ( ! empty( $pos_user ) && ! empty( $outlet_id ) ) {
				$order_query = $this->order_helper->get_api_orders( $per_page, $page, $outlet_id, $search );

				$tax = new \WC_Tax();

				$i = 0;

				if ( ! empty( $order_query ) ) :
					$order_detail_by_order_id = array();

					foreach ( $order_query as $order_key => $order_val ) {
						$p = 0;

						$coupon = array();

						$order = wc_get_order( $order_val->ID );

						$currency_code = $order->get_currency();

						$currency_symbol = html_entity_decode( get_woocommerce_currency_symbol( $currency_code ), ENT_QUOTES );

						$arg = apply_filters(
							'wkwcpos_update_currency_format',
							array(
								'currency' => $currency_code,
							),
							$outlet_id
						);

						$items = $order->get_items();

						$order_detail_by_order_id[ $i ]['order_id']     = $order->get_id();
						$order_detail_by_order_id[ $i ]['order_number'] = $this->order_helper->get_prefixed_order_number( $order->get_id(), 'hash' );
						$order_detail_by_order_id[ $i ]['id']           = $order->get_id();

						$order_detail_by_order_id[ $i ]['currency'] = $currency_symbol;

						$is_pos_order = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_outlet', $order );

						$order_detail_by_order_id[ $i ]['order_from'] = ! empty( $is_pos_order ) ? 'pos' : 'wc';

						$id = 1;

						foreach ( $items as $key => $value ) {
							$value_data = $value->get_data();
							$meta       = array();

							$meta = apply_filters( 'get_order_item_meta_data', $meta, $value_data, $order, $value );

							$product_id = $value->get_product_id();

							$tax_status = get_post_meta( $product_id, '_tax_status', true );

							if ( 0 === $product_id ) {
								$product_id = 'virtual' . $id;
								++$id;
							}
							$variable_id = $value->get_variation_id();
							$any_var_id  = wc_get_order_item_meta( $value->get_id(), '_wkwcpos_any_product_var_id' );
							$qty         = (int) $value_data['quantity'];

							$total_price = $value_data['total'];

							$product_total_price = wc_price( $value_data['subtotal'], $arg );
							$product_unit_price  = wc_price( $value_data['subtotal'] / ( $qty > 1 ? $qty : 1 ), $arg );

							$order_detail_by_order_id[ $i ]['products'][ $p ] = array(
								'item_id'             => $value->get_id(),
								'product_id'          => $product_id,
								'product_name'        => $value['name'],
								'qty'                 => $qty,
								'variable_id'         => ! empty( $any_var_id ) ? $any_var_id : $variable_id,
								'product_unit_price'  => $product_unit_price,
								'total_price'         => $total_price,
								'product_total_price' => $product_total_price,
								'product_meta_data'   => ! empty( $meta ) ? $meta : false,
							);

							$order_detail_by_order_id[ $i ]['products'][ $p ] = apply_filters( 'wkwcpos_update_order_product_detail', $order_detail_by_order_id[ $i ]['products'][ $p ], $product_id, $order, array() );

							++$p;
						}
						foreach ( $order->get_tax_totals() as $tax_code => $tax ) {
							$order_detail_by_order_id[ $i ]['tax_lines'][] = array(
								'id'       => $tax->id,
								'rate_id'  => $tax->rate_id,
								'code'     => $tax_code,
								'title'    => $tax->label,
								'total'    => wc_price( wc_format_decimal( $tax->amount, 2 ), $arg ),
								'compound' => (bool) $tax->is_compound,
							);
						}

						$billing_phone                             = $order->get_billing_phone();
						$billing_fname                             = $order->get_billing_first_name();
						$billing_lname                             = $order->get_billing_last_name();
						$billing_address                           = $order->get_billing_address_1();
						$billing_address2                          = $order->get_billing_address_2();
						$order_detail_by_order_id[ $i ]['billing'] = array(
							'phone'    => $billing_phone,
							'fname'    => $billing_fname,
							'lname'    => $billing_lname,
							'address1' => $billing_address,
							'address2' => $billing_address2,
						);
						if ( $order->get_billing_country() ) {
							$billing_city                                      = $order->get_billing_city();
							$billing_postcode                                  = $order->get_billing_postcode();
							$billing_state                                     = $order->get_billing_state();
							$billing_country                                   = WC()->countries->countries[ $order->get_billing_country() ];
							$order_detail_by_order_id[ $i ]['billing']['city'] = $billing_city;
							$order_detail_by_order_id[ $i ]['billing']['postcode'] = $billing_postcode;
							$order_detail_by_order_id[ $i ]['billing']['state']    = $billing_state;
							$order_detail_by_order_id[ $i ]['billing']['country']  = $billing_country;
						}

						$shipping_fname                             = $order->get_shipping_first_name();
						$shipping_lname                             = $order->get_shipping_last_name();
						$shipping_address                           = $order->get_shipping_address_1();
						$shipping_address2                          = ! empty( $order->get_shipping_address_2() ) ? $order->get_shipping_address_2() : '';
						$order_detail_by_order_id[ $i ]['shipping'] = array(
							'fname'    => $shipping_fname,
							'lname'    => $shipping_lname,
							'address1' => $shipping_address,
							'address2' => $shipping_address2,
						);
						if ( $order->get_shipping_country() ) {
							$shipping_city                                      = $order->get_shipping_city();
							$shipping_postcode                                  = $order->get_shipping_postcode();
							$shipping_state                                     = $order->get_shipping_state();
							$shipping_country                                   = WC()->countries->countries[ $order->get_shipping_country() ];
							$order_detail_by_order_id[ $i ]['shipping']['city'] = $shipping_city;
							$order_detail_by_order_id[ $i ]['shipping']['postcode'] = $shipping_postcode;
							$order_detail_by_order_id[ $i ]['shipping']['state']    = $shipping_state;
							$order_detail_by_order_id[ $i ]['shipping']['country']  = $shipping_country;
						}

						$outlet_data = wkwc_get_order_meta( $order->get_id(), 'wkwcpos_outlet_data', $order );

						if ( empty( $outlet_data ) ) {
							$outlet_helper = new WC_Pos_Outlet_Helper( $outlet_id );
							$outlet        = $outlet_helper->get_pos_outlet();

							$outlet_data = array(
								'outlet_name'     => $outlet->outlet_name,
								'outlet_address'  => $outlet->outlet_address,
								'outlet_city'     => $outlet->outlet_city,
								'outlet_state'    => $outlet->outlet_state,
								'outlet_country'  => $outlet->outlet_country,
								'outlet_postcode' => $outlet->outlet_postcode,
							);

							wkwc_add_order_meta( $order->get_id(), 'wkwcpos_outlet_data', $outlet_data, $order );
						}

						if ( ! empty( $outlet_data ) ) {
							$order_detail_by_order_id[ $i ]['outlet_data'] = $outlet_data;
						}

						$args = array(
							'post_id' => $order_val->ID,
							'orderby' => 'comment_ID',
							'order'   => 'DESC',
							'approve' => 'approve',
							'type'    => 'order_note',
						);

						remove_filter( 'comments_clauses', array( 'WC_Comments', 'exclude_order_comments' ), 10, 1 );

						$notes = get_comments( $args );

						add_filter( 'comments_clauses', array( 'WC_Comments', 'exclude_order_comments' ), 10, 1 );

						if ( ! empty( $notes ) ) {
							$notes = wp_list_pluck( $notes, 'comment_content' );
						} else {
							$notes = array();
						}

						$order_detail_by_order_id[ $i ]['order_notes'] = $notes;

						$tendered = wkwc_get_order_meta( $order_val->ID, '_tendered_amnt', $order );

						$cash_pay = wkwc_get_order_meta( $order_val->ID, 'cash_pay', $order );

						$card_pay = wkwc_get_order_meta( $order_val->ID, 'card_pay', $order );

						$tendered = 'wc' === $order_detail_by_order_id[ $i ]['order_from'] ? $order->get_total() : $tendered;

						if ( empty( $tendered ) ) {
							$tendered = 0;
						}

						$parse_total = $order->get_total();

						if ( 'cash' === $order->get_payment_method() && '' === $cash_pay ) {
							$cash_pay = $tendered;
							$card_pay = 0;
						}

						if ( ( 'card' === $order->get_payment_method() && '' === $card_pay ) || 'wc' === $order_detail_by_order_id[ $i ]['order_from'] ) {
							$card_pay = $tendered;
							$cash_pay = 0;
						}

						$balance = (float) $tendered - (float) $parse_total;

						$order_detail_by_order_id[ $i ]['tendered'] = $tendered;

						$order_detail_by_order_id[ $i ]['balance']        = wc_price( $balance, $arg );
						$order_detail_by_order_id[ $i ]['balance_amount'] = abs( $balance );

						$email                                        = $order->get_billing_email();
						$order_detail_by_order_id[ $i ]['email']      = $email;
						$order_timezone_date                          = $order->get_date_created();
						$order_date                                   = $order_timezone_date->date_i18n( 'D M j, Y' );
						$order_detail_by_order_id[ $i ]['order_date'] = $order_date;
						$order_detail_by_order_id[ $i ]['order_time'] = $order_timezone_date->date_i18n( 'h:i A' );
						$order_detail_by_order_id[ $i ]['order_date_org']      = $order->get_date_created();
						$order_detail_by_order_id[ $i ]['payment_mode']        = $order->get_payment_method();
						$order_detail_by_order_id[ $i ]['payment_title']       = $order->get_payment_method_title();
						$order_detail_by_order_id[ $i ]['other_payment_title'] = wkwc_get_order_meta( $order_val->ID, 'other_payment_title', $order );

						$order_detail_by_order_id[ $i ]['cashPay']        = $cash_pay;
						$order_detail_by_order_id[ $i ]['cardPay']        = $card_pay;
						$order_detail_by_order_id[ $i ]['cashPay_html']   = wc_price( $cash_pay, $arg );
						$order_detail_by_order_id[ $i ]['cardPay_html']   = wc_price( $card_pay, $arg );
						$order_detail_by_order_id[ $i ]['pos_order_note'] = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_order_note', $order );
						$coupons = $order->get_items( 'coupon' );

						if ( $coupons ) :
							foreach ( $coupons as $item_id => $item ) :
								$meta_value          = $item->get_meta( '_wkwcpos_product_discount', true );
								$is_product_discount = ! empty( $meta_value ) ? 'yes' : 'no';

								$coupon[ $item_id ] = array(
									'code'                => esc_html( $item->get_code() ),
									'amount'              => $item->get_discount(),
									'formatted_amount'    => wc_price( $item->get_discount(), $arg ),
									'is_product_discount' => $is_product_discount,
								);
							endforeach;
						endif;

						$order_detail_by_order_id[ $i ]['order_html']            = wc_price( $order->get_total(), $arg );
						$order_detail_by_order_id[ $i ]['order_formatted_total'] = wc_price( $order->get_total(), $arg );

						$order_detail_by_order_id[ $i ]['cart_subtotal'] = wc_price( $order->get_subtotal(), $arg );
						$totals = $order->get_order_item_totals();
						if ( $totals ) {
							foreach ( $totals as $key => $total ) {
								$label = $key;

								if ( 'order_total' === $label || 'shipping' === $label ) {
									if ( 'order_total' === $label ) {
										$order_detail_by_order_id[ $i ]['order_html'] = $total['value'];
									} else {
										$order_detail_by_order_id[ $i ][ strtolower( $label ) ] = $total['value'];
									}
								}
							}
						}

						$args = $this->db->get_var( $this->db->prepare( "SELECT order_item_id FROM $table_name_order WHERE order_id=%d  AND order_item_name LIKE 'POS Discount'", $order->get_id() ) );

						$order_detail_by_order_id[ $i ]['discount'] = wc_price( 0, $arg );
						if ( null !== $args ) {
							if ( 'yes' !== get_option( 'woocommerce_prices_include_tax' ) ) {
								$args = $this->db->get_var( "SELECT SUM(meta_value) FROM $table_name_ordermeta WHERE order_item_id = $args AND ( meta_key LIKE '_line_total' OR meta_key LIKE '_line_tax' )" );
							} else {
								$args = $this->db->get_var( "SELECT meta_value FROM $table_name_ordermeta WHERE order_item_id = $args AND meta_key LIKE '_line_total'" );
							}

							if ( null !== $args && 0 !== $args ) {
								$order_detail_by_order_id[ $i ]['discount'] = wc_price( $args, $arg );
							}
						}

						$order_detail_by_order_id[ $i ]['order_type'] = 'online';

						$order_detail_by_order_id[ $i ]['coupons'] = $coupon;

						if ( ! isset( $order_detail_by_order_id[ $i ]['tax_lines'] ) ) {
							$order_detail_by_order_id[ $i ]['tax_lines'] = array();
						}

						$order_detail_by_order_id[ $i ]['order_total']  = $order->get_total();
						$order_detail_by_order_id[ $i ]['total_refund'] = $order->get_total_refunded();
						$order_detail_by_order_id[ $i ]['customer_id']  = $order->get_customer_id();
						$order_status                                   = $order->get_status();
						$order_detail_by_order_id[ $i ]['order_status'] = $order_status;

						$order_detail_by_order_id[ $i ] = apply_filters( 'manage_custom_order_type_support', $order_detail_by_order_id[ $i ], $order, $i );

						++$i;
					}
				endif;
			}
			return apply_filters( 'wkwcpos_modify_get_orders_api_response', $order_detail_by_order_id, $pos_user, $outlet_id, $request );
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}

	/**
	 * Get pos orders count API callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return array|Error Order on success or exception error.
	 */
	public function get_pos_orders_count( $request ) {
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

			$orders_count = array(
				'total_orders' => 0,
				'today_orders' => 0,
			);
			if ( ! empty( $user_id ) && ! empty( $outlet_id ) ) {
					add_filter( 'wkwc_pos_modify_get_api_orders_clouses_data', array( $this, 'modify_get_api_orders_clouses' ), 10, 1 );
					$order_query        = $this->order_helper->get_api_orders( 100, 0, $outlet_id );
					$this->today_orders = true;
					$today_orders       = $this->order_helper->get_api_orders( 100, 0, $outlet_id );
					remove_filter( 'wkwc_pos_modify_get_api_orders_clouses_data', array( $this, 'modify_get_api_orders_clouses' ), 10, 1 );
					$orders_count['total_orders'] = ! empty( $order_query ) ? $order_query[0]->total_orders : 0;
					$orders_count['today_orders'] = ! empty( $today_orders ) ? $today_orders[0]->total_orders : 0;
			}
			return $orders_count;
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}
	/**
	 * Get pos orders count API callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return array|Error Order on success or exception error.
	 */
	public function update_pos_order_status( $request ) {
		try {
			$user_id      = $request['logged_in_user_id'];
			$order_id     = $request['order_id'];
			$order_status = $request['order_status'];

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
			$response = array();
			if ( ! empty( $order_id ) && ! empty( $order_status ) ) {
				$order = wc_get_order( $order_id );
				$order->update_status( str_replace( 'wc-', '', $order_status ) );
				$order->save();
				$response = array(
					'success'      => true,
					'order_status' => $order->get_status(),
				);
			} else {
				$response = array(
					'success' => false,
				);
			}
			return $response;
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}

	/**
	 * Get api orders clouses.
	 *
	 * @param array $clouses Clouses.
	 *
	 * @return array $clouses Clouses.
	 */
	public function modify_get_api_orders_clouses( $clouses ) {
		if ( wkwc_is_hpos_enabled() ) {
			$clouses['fields'][0] = "COUNT(DISTINCT({$this->db->prefix}wc_orders.`id`)) as total_orders";
			if ( $this->today_orders ) {
				$clouses['where'][] = $this->db->prepare( "{$this->db->prefix}wc_orders.date_created_gmt BETWEEN %s AND %s", wp_date( 'Y-m-d 00:00:00' ), wp_date( 'Y-m-d 23:59:59' ) );
			}
		} else {
			$clouses['fields'][0] = "COUNT(DISTINCT({$this->db->posts}.`ID`)) as total_orders";
			if ( $this->today_orders ) {
				$clouses['where'][] = $this->db->prepare( "{$this->db->posts}.post_date_gmt BETWEEN %s AND %s", wp_date( 'Y-m-d 00:00:00' ), wp_date( 'Y-m-d 23:59:59' ) );
			}
		}
		$clouses['group_by'] = array();
		$clouses['limits']   = array();

		return $clouses;
	}
}
