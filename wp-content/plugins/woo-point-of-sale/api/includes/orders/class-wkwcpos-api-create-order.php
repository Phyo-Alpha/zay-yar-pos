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
 * Create order api class.
 */
class WKWCPOS_API_Create_Order {
	/**
	 * Base Name.
	 *
	 * @var string Route base
	 */
	public $base = 'create-order';

	/**
	 * Database object.
	 *
	 * @var object $db Database object.
	 */
	protected $db;

	/**
	 * Namespace Name.
	 *
	 * @var string Route namespace.
	 */
	public $namespace = 'pos/v1';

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
	 * Is centralized inventory enabled.
	 *
	 * @var bool $centralized_inventory_enabled Is centralized inventory enabled.
	 */
	public $centralized_inventory_enabled = false;

	/**
	 * WooCommerce currency.
	 *
	 * @var array $currency WooCommerce currency.
	 */
	public $currency;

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
		$this->error  = new WKWCPOS_API_Error_Handler();
		$this->helper = new WKWCPOS_API_User_Outlet_Helper();

		global $wpdb;

		$this->db = $wpdb;

		$this->centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );

		$this->authentication = new WKWCPOS_API_Authentication();

		$this->order_helper = ! empty( $this->order_helper ) ? $this->order_helper : new WC_Pos_Orders_Helper();
	}

	/**
	 * Create order API Callback.
	 *
	 * @param array $request Request array.
	 *
	 * @return array|object $order|$error.
	 */
	public function create_pos_order( $request ) {
		try {
			$order   = '';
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
			if ( ! empty( $request['data'] ) ) {
				$this->centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );

				$customer_data = is_array( $request['data'] ) ? (object) $request['data'] : json_decode( $request['data'] );

				if ( ! empty( $customer_data->cart ) && ! empty( $customer_data->payment_mode ) && ! empty( $customer_data->user_id ) && ! empty( $customer_data->customer_id ) ) {
					$payment_method       = wp_strip_all_tags( $customer_data->payment_mode );
					$payment_method_title = wp_strip_all_tags( $customer_data->payment_title );
					$other_payment_title  = wp_strip_all_tags( $customer_data->payment_title );
					$cash_pay             = floatval( $customer_data->cashPay ); // phpcs:ignore
					$card_pay             = floatval( $customer_data->cardPay ); // phpcs:ignore
					$pos_user             = intval( $customer_data->user_id );
					$customer_id          = intval( $customer_data->customer_id );
					$source_type          = $customer_data->sourceType ?? 'POS';

					$tendered      = wp_strip_all_tags( $customer_data->tendered );
					$pos_cart      = json_decode( $customer_data->cart );
					$currency_code = 'USD';
					if ( isset( $customer_data->currency_code->code ) && ! empty( $customer_data->currency_code->code ) ) {
						$currency_code = is_string( $customer_data->currency_code->code ) ? wp_strip_all_tags( $customer_data->currency_code->code ) : '';
					}
					$outlet_id = $this->helper->get_pos_user_outlet_with_status( $pos_user );
					$arg       = apply_filters(
						'wkwcpos_update_currency_format',
						array(
							'currency' => $currency_code,
						),
						$outlet_id
					);
					if ( $cash_pay > 0 && $card_pay > 0 ) {
						$payment_method = 'Split';
						/* translators: Cash is the cash entry */
						$payment_method_title = sprintf( __( "%1\$s (%2\$s), \r\n Cash (%3\$s)", 'wc_pos' ), $payment_method_title, wc_price( $card_pay, $arg ), wc_price( $cash_pay, $arg ) );
					} elseif ( $cash_pay > 0 && 0 === $card_pay ) {
						$payment_method       = 'Cash';
						$payment_method_title = esc_html__( 'Cash', 'wc_pos' );
					} elseif ( $card_pay > 0 && 0 === $cash_pay ) {
						$payment_method       = 'Card';
						$payment_method_title = $other_payment_title;
					}

					$order_data = array(
						'cart'                 => $pos_cart,
						'customer'             => $customer_id,
						'pos_user'             => $pos_user,
						'payment_method'       => $payment_method,
						'payment_method_title' => $payment_method_title,
						'other_payment_title'  => $other_payment_title,
						'card_pay'             => $card_pay,
						'cash_pay'             => $cash_pay,
						'offline_id'           => '',
						'currency_code'        => $currency_code,
						'source_type'          => $source_type,
					);

					if ( isset( $customer_data->coupon ) && ! empty( $customer_data->coupon ) ) {
						$pos_coupon = is_string( $customer_data->coupon ) ? json_decode( stripslashes( $customer_data->coupon ) ) : '';

						$order_data['coupon'] = $pos_coupon;
					}

					if ( ! empty( $tendered ) ) {
						$order_data['tendered'] = $tendered;
					}

					$discount      = apply_filters( 'wkpos_caluclate_discount', $customer_data );
					$customer_data = ( ! empty( $discount ) ) ? $discount : $customer_data->discount;

					if ( isset( $customer_data->discount ) && ! empty( $customer_data->discount ) ) {
						$pos_discount           = is_string( $customer_data->discount ) ? json_decode( stripslashes( $customer_data->discount ) ) : '';
						$order_data['discount'] = $pos_discount;
					}
					if ( isset( $customer_data->order_note ) && ! empty( $customer_data->order_note ) ) {
						$order_note = is_string( $customer_data->order_note ) ? wp_strip_all_tags( $customer_data->order_note ) : '';

						$order_data['order_note'] = $order_note;
					}

					if ( ! empty( $order_data['payment_method'] ) && ( 'Card' === $order_data['payment_method'] || 'Split' === $order_data['payment_method'] ) ) {
						$order_data['payment_method'] = wp_strip_all_tags( $customer_data->payment_mode );
					}

					$order_data = apply_filters( 'wkwcpos_change_order_data_for_process', $order_data, $customer_data, $user_id );
					if ( ! empty( $order_data ) ) {
						$order = $this->create_order( $order_data, $user_id );
					} else {
						$order = apply_filters(
							'wkwcpos_modify_order_data_error',
							array(
								'status'             => 401,
								'invalid_order_data' => esc_html__( 'Please provide valid Order data.', 'wc_pos' ),
								'success'            => false,
							),
							$order_data,
							$customer_data,
							$user_id
						);
					}
				}
			}

			return $order;
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}

	/**
	 * Create order helper function.
	 *
	 * @param array $order_data Order data.
	 * @param int   $user_id User id.
	 *
	 * @return array $order_data.
	 */
	public function create_order( $order_data, $user_id = '' ) {
		$order_tab = $this->db->prefix . 'woocommerce_order_items';

		$order_tab_meta = $this->db->prefix . 'woocommerce_order_itemmeta';

		$order_detail_by_order_id = array();

		$pos_user = intval( $order_data['pos_user'] );

		$customer_id = $order_data['customer'];

		$order_note = ! empty( $order_data['order_note'] ) ? wp_strip_all_tags( $order_data['order_note'] ) : '';

		$payment_method = wp_strip_all_tags( $order_data['payment_method'] );

		$payment_method_title = wp_strip_all_tags( $order_data['payment_method_title'] );
		$other_payment_title  = isset( $order_data['other_payment_title'] ) ? wp_strip_all_tags( $order_data['other_payment_title'] ) : '';

		$offline_id = $order_data['offline_id'];

		$cash_pay = floatval( $order_data['cash_pay'] );

		$card_pay = floatval( $order_data['card_pay'] );

		$coupon = isset( $order_data['coupon'] ) ? $order_data['coupon'] : 0;

		$order_total_discount = isset( $order_data['discount'] ) ? $order_data['discount'] : 0;

		$customer = new \WC_Customer( $customer_id );

		$tendered = ! empty( $order_data['tendered'] ) ? wp_strip_all_tags( $order_data['tendered'] ) : 0;

		$outlet_id = $this->helper->get_pos_user_outlet_with_status( $pos_user );

		$pos_outlet = $this->helper->get_pos_outlet( $outlet_id );

		$billing_address = array(
			'first_name' => $customer->get_billing_first_name() ? $customer->get_billing_first_name() : $customer->get_first_name(),
			'last_name'  => $customer->get_billing_last_name() ? $customer->get_billing_last_name() : $customer->get_last_name(),
			'company'    => $customer->get_billing_company(),
			'address_1'  => $pos_outlet->outlet_address,
			'address_2'  => '',
			'city'       => $pos_outlet->outlet_city,
			'state'      => $pos_outlet->outlet_state,
			'postcode'   => $pos_outlet->outlet_postcode,
			'country'    => $pos_outlet->outlet_country,
			'email'      => $customer->get_billing_email(),
			'phone'      => $customer->get_billing_phone(),
		);

		$shipping_address = array(
			'first_name' => $customer->get_shipping_first_name(),
			'last_name'  => $customer->get_shipping_last_name(),
			'company'    => $customer->get_shipping_company(),
			'address_1'  => $customer->get_shipping_address_1(),
			'address_2'  => $customer->get_shipping_address_2(),
			'city'       => $customer->get_shipping_city(),
			'state'      => $customer->get_shipping_state(),
			'postcode'   => $customer->get_shipping_postcode(),
			'country'    => $customer->get_shipping_country(),
		);

		$this->currency = wp_strip_all_tags( $order_data['currency_code'] );

		add_filter(
			'woocommerce_currency',
			function () {
				return $this->currency;
			},
			9999
		);

		$order = wc_create_order( apply_filters( 'wkwcpos_modify_create_order_arg', array( 'customer_id' => $customer_id ), $order_data, $user_id ) );

		$order = apply_filters( 'wkwcpos_alter_pos_order', $order, $order_data, $user_id );

		if ( 'disabled' === get_option( '_pos_mails_at_pos_end', 'enabled' ) ) {
			remove_action( 'woocommerce_order_status_pending_to_processing_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
			remove_action( 'woocommerce_order_status_pending_to_processing_notification', array( WC()->mailer()->emails['WC_Email_Customer_Processing_Order'], 'trigger' ) );
			remove_action( 'woocommerce_order_status_pending_to_completed_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
			remove_action( 'woocommerce_order_status_completed_notification', array( WC()->mailer()->emails['WC_Email_Customer_Completed_Order'], 'trigger' ) );
		}

		$order_id = $order->get_id();
		$arg      = apply_filters(
			'wkwcpos_update_currency_format',
			array(
				'currency' => $order_data['currency_code'],
			),
			$outlet_id
		);

		$order_items = 0;

		wkwc_add_order_meta( $order_id, '_tendered_amnt', $tendered, $order, false );
		wkwc_add_order_meta( $order_id, '_offline_id', $offline_id, $order, false );

		$tax_display_cart = get_option( 'woocommerce_tax_display_cart' );

		$rates = array();

		$tax = new \WC_Tax();

		$outlet_id = $this->helper->get_pos_user_outlet_with_status( $pos_user );

		if ( ! empty( $outlet_id ) && wc_tax_enabled() ) {
			$pos_outlet = $this->helper->get_pos_outlet( $outlet_id );

			$rates = $tax->find_rates(
				apply_filters(
					'wkwcpos_modify_pos_tax_rates',
					array(
						'country'  => $pos_outlet->outlet_country,
						'city'     => $pos_outlet->outlet_city,
						'state'    => $pos_outlet->outlet_state,
						'postcode' => $pos_outlet->outlet_postcode,
					)
				)
			);
		}

		$rates = apply_filters( 'wkwcpos_modify_tax_details_at_pos', $rates, $pos_user );

		$tax_rate = 0;

		if ( wc_tax_enabled() ) {
			foreach ( $rates as $key => $rate ) {
				$tax_rate = $tax_rate + $rate['rate'];
			}
		}

		foreach ( $order_data['cart'] as $item ) {
			if ( $item->virtual ) {
				$real_price = $item->total;

				if ( get_option( 'woocommerce_tax_display_cart' ) !== 'excl' ) {
					$real_price = ( ( $item->total * 100 ) / ( 100 + $tax_rate ) );
				}

				$pro_name = sanitize_text_field( $item->name );

				$order_items = $order_items + $item->quantity;

				$args                  = array(
					'name'         => $pro_name,
					'tax_class'    => $item->tax_label,
					'product_id'   => 0,
					'variation_id' => 0,
					'variation'    => array(),
					'subtotal'     => $real_price,
					'total'        => $real_price,
					'quantity'     => $item->quantity,
				);
				$add_products_argument = array(
					'product'  => '',
					'quantity' => $item->quantity,
					'args'     => array(
						'name'         => $pro_name,
						'tax_class'    => $item->tax_label,
						'product_id'   => 0,
						'variation_id' => 0,
						'variation'    => array(),
						'subtotal'     => $real_price,
						'total'        => $real_price,
						'quantity'     => $item->quantity,
					),
				);
				$add_products_argument = apply_filters( 'wkwcpos_modify_args_in_add_product', $add_products_argument, $item );
				$item_id               = $order->add_product(
					$add_products_argument['product'],
					$add_products_argument['quantity'],
					$add_products_argument['args'],
				);
			}
		}

		$products_discount = array();

		foreach ( $order_data['cart'] as $item ) {
			if ( ! $item->virtual ) {
				$pos_product = wc_get_product( $item->product_id );

				$product_rates = $tax->find_rates(
					array(
						'country'   => $pos_outlet->outlet_country,
						'city'      => $pos_outlet->outlet_city,
						'state'     => $pos_outlet->outlet_state,
						'postcode'  => $pos_outlet->outlet_postcode,
						'tax_class' => $pos_product->get_tax_class(),
					)
				);

				if ( ! wc_tax_enabled() ) {
					$product_rates = array();
				}

				$product_rates = apply_filters( 'wkwcpos_modify_product_tax_details_at_pos', $product_rates, $pos_user, $item->product_id );

				$product_tax_rate = 0;
				foreach ( $product_rates as $key => $rate ) {
					$product_tax_rate += $rate['rate'];
				}

				if ( $pos_product ) {
					$ptype = $pos_product->get_type();

					if ( ( 'variable' === $ptype ) || apply_filters( 'wkwcpos_manage_custom_variable_product', false, $pos_product ) ) {
						$variations = $item->options;
						if ( ! empty( $variations ) ) {
							foreach ( $variations as $vkey => $vvalue ) {
								if ( 'var_id' === $vkey ) {
									$splittable = strpos( $vvalue, '-' );

									$product_id = intval( $splittable ? explode( '-', $vvalue )[0] : $vvalue );

									$product_variation = wc_get_product( $product_id );
									$variation         = array();
									if ( $splittable ) {
										if ( ! empty( $item->options->var_attr ) ) {
											foreach ( $item->options->var_attr as $attribute_key => $attribute_value ) {
												$variation[ str_replace( 'attribute_', '', $attribute_key ) ] = $attribute_value;
											}
										}
									}
									$product_title = $item->name;

									$tax_status = $this->wkwcpos_get_tax_status( $product_id, $product_variation );
									if ( 'incl' === $tax_display_cart && 'none' !== $tax_status ) {
										$product_price = ! empty( $item->special ) ? floatval( $item->special ) : ( ! empty( $item->price ) ? floatval( $item->price ) : 0 );

										$product_price      = 0 < $product_price ? $product_price : floatval( $item->uf );
										$tax_excluded_price = $product_price * $item->quantity / ( ( $product_tax_rate / 100 ) + 1 );

										$add_products_argument = array(
											'product'  => $product_variation,
											'quantity' => $item->quantity,
											'args'     => array(
												'subtotal' => $tax_excluded_price,
												'total'    => $tax_excluded_price,
												'name'     => $product_title,
												'variation' => $variation,
											),
										);
										$add_products_argument = apply_filters( 'wkwcpos_modify_args_in_add_product', $add_products_argument, $item );
										$item_id               = $order->add_product(
											$add_products_argument['product'],
											$add_products_argument['quantity'],
											$add_products_argument['args'],
										);
										if ( $splittable ) {

											wc_add_order_item_meta( $item_id, '_wkwcpos_any_product_var_id', $vvalue );
										}
									} else {
										$product_price = ! empty( $item->special ) ? floatval( $item->special ) : ( ! empty( $item->price ) ? floatval( $item->price ) : 0 );

										$product_price = 0 < $product_price ? $product_price : floatval( $item->uf );
										$product_total = $product_price * $item->quantity;

										$add_products_argument = array(
											'product'  => $product_variation,
											'quantity' => $item->quantity,
											'args'     => array(
												'subtotal' => $product_total,
												'total'    => $product_total,
												'name'     => $product_title,
												'variation' => $variation,
											),
										);
										$add_products_argument = apply_filters( 'wkwcpos_modify_args_in_add_product', $add_products_argument, $item );
										$item_id               = $order->add_product(
											$add_products_argument['product'],
											$add_products_argument['quantity'],
											$add_products_argument['args'],
										);

									}

									if ( ! empty( $item->boughtWeight ) ) {
										wc_add_order_item_meta( $item_id, '_wkwcpos_product_bought_weight', $item->boughtWeight );
										wc_add_order_item_meta( $item_id, '_wkwcpos_product_bought_unit', $item->weight_unit );
									}

									do_action( 'wkwcpos_perform_action_with_webkul_brs_product', $item, $item_id );

									$item_discount = wc_format_decimal( ( $item->special * $item->quantity ) - $item->uf_total, 2 );

									if ( $item_discount > 0 ) {
										$products_discount[ $product_id ] = array(
											'amount'     => $item_discount,
											'product_id' => $product_id,
											'item_id'    => $item_id,
										);
									}

									$order_items = $order_items + $item->quantity;

									if ( ! $this->centralized_inventory_enabled ) {
										$vmaster_stock         = get_post_meta( $product_id, '_pos_variation_master_stock', true );
										$vupdated_master_stock = ( ! empty( $vmaster_stock ) && $vmaster_stock > 0 ) ? intval( $vmaster_stock ) - intval( $item->quantity ) : 0;
										update_post_meta( $product_id, '_pos_variation_master_stock', $vupdated_master_stock );
										$pstock = $product_variation->get_stock_quantity();
										wc_update_product_stock( $product_variation, ( intval( $pstock ) + intval( $item->quantity ) ) );
									}
								}
							}
						}
					} elseif ( 'webkul_brs' !== $item->type ) {
						$product_id    = $item->product_id;
						$product_title = $item->name;
						$tax_status    = $this->wkwcpos_get_tax_status( $product_id );

						if ( 'incl' === $tax_display_cart && 'none' !== $tax_status ) {
							$product_price = ! empty( $item->special ) ? floatval( $item->special ) : ( ! empty( $item->price ) ? floatval( $item->price ) : 0 );

							$product_price      = 0 < $product_price ? $product_price : floatval( $item->uf );
							$tax_excluded_price = $product_price * $item->quantity / ( ( $product_tax_rate / 100 ) + 1 );

							$add_products_argument = array(
								'product'  => $pos_product,
								'quantity' => $item->quantity,
								'args'     => array(
									'subtotal' => $tax_excluded_price,
									'total'    => $tax_excluded_price,
									'name'     => $product_title,
								),
							);
							$add_products_argument = apply_filters( 'wkwcpos_modify_args_in_add_product', $add_products_argument, $item );
							$item_id               = $order->add_product(
								$add_products_argument['product'],
								$add_products_argument['quantity'],
								$add_products_argument['args']
							);
						} else {
							$product_price = ! empty( $item->special ) ? floatval( $item->special ) : ( ! empty( $item->price ) ? floatval( $item->price ) : 0 );

							$product_price = 0 < $product_price ? $product_price : floatval( $item->uf );
							$product_total = $product_price * $item->quantity;

							$add_products_argument = array(
								'product'  => $pos_product,
								'quantity' => $item->quantity,
								'args'     => array(
									'subtotal' => $product_total,
									'total'    => $product_total,
									'name'     => $product_title,
								),
							);
							$add_products_argument = apply_filters( 'wkwcpos_modify_args_in_add_product', $add_products_argument, $item );
							$item_id               = $order->add_product(
								$add_products_argument['product'],
								$add_products_argument['quantity'],
								$add_products_argument['args'],
							);
						}

						if ( ! empty( $item->boughtWeight ) ) {
							wc_add_order_item_meta( $item_id, '_wkwcpos_product_bought_weight', $item->boughtWeight );
							wc_add_order_item_meta( $item_id, '_wkwcpos_product_bought_unit', $item->weight_unit );
						}

						do_action( 'wkwcpos_perform_action_with_webkul_brs_product', $item, $item_id );

						$item_discount = wc_format_decimal( ( $item->special * $item->quantity ) - $item->uf_total, 2 );

						if ( $item_discount > 0 ) {
							$products_discount[ $product_id ] = array(
								'amount'     => $item_discount,
								'product_id' => $product_id,
								'item_id'    => $item_id,
							);
						}

						$order_items = $order_items + $item->quantity;

						if ( ! $this->centralized_inventory_enabled ) {
							$master_stock = get_post_meta( $product_id, '_pos_master_stock', true );

							$updated_master_stock = ( ! empty( $master_stock ) && $master_stock > 0 ) ? intval( $master_stock ) - intval( $item->quantity ) : 0;

							update_post_meta( $product_id, '_pos_master_stock', $updated_master_stock );

							$pstock = $pos_product->get_stock_quantity();

							wc_update_product_stock( $pos_product, intval( $pstock ) + intval( $item->quantity ) );
						}
					}

					$product_type = array( 'simple', 'variable' );
					$product_type = apply_filters( 'wkwcpos_modify_product_type_list', $product_type, $order, $pos_product, $ptype );

					if ( ! in_array( $ptype, $product_type, true ) ) {
						apply_filters( 'manage_custom_product_type_order_meta', $order, $item, $pos_product );
						$order_items = $order_items + $item->quantity;
					}

					if ( ! $this->centralized_inventory_enabled ) {
						$this->helper->update_outlet_product_stock( $product_id, $outlet_id, $item->quantity );
					}
				}
			}
		}

		$order->set_address( $billing_address, 'billing' );
		$order->set_address( $shipping_address, 'shipping' );

		if ( ! empty( $payment_method ) ) {
			$order->set_payment_method( $payment_method );
			$order->set_payment_method_title( $payment_method_title );
			wkwc_add_order_meta( $order->get_id(), 'cash_pay', $cash_pay, $order, false );
			wkwc_add_order_meta( $order->get_id(), 'card_pay', $card_pay, $order, false );
			wkwc_add_order_meta( $order->get_id(), 'other_payment_title', $other_payment_title, $order, false );
		}

		$order_discount = 0;

		if ( ! empty( $coupon ) ) {
			$c_amount = 0;
			$c_tax    = 0;
			$match    = 0;

			foreach ( $coupon as $coupon_key => $coupon_val ) {
				$c_amount = 0;
				if ( is_object( $coupon_val ) ) {
					if ( 'percent' === $coupon_val->type ) {
						foreach ( $order->get_items() as $order_item ) {
							if ( $coupon_val->product_categories ) {
								$catagory = $this->wc_pos_get_categories_by_product_id( $order_item->get_product_id(), 'ids' );
								foreach ( $coupon_val->product_categories as $c_catagory ) {
									foreach ( $catagory as $p_catagory ) {
										if ( (int) $p_catagory === (int) $c_catagory ) {
											$match = 1;
										}
										if ( 1 === (int) $match ) {
											$sub_total      = $order_item->get_subtotal();
											$total          = $order_item->get_total();
											$discount_total = $total * ( floatval( $coupon_val->price ) / 100 );

											$order_item->set_total( $total - $discount_total );
											$order_item->save();
											$c_amount += ( $sub_total ) * ( $coupon_val->price / 100 );
										}
									}
								}
							} else {
								$sub_total      = $order_item->get_subtotal();
								$total          = $order_item->get_total();
								$discount_total = $sub_total * ( floatval( $coupon_val->price ) / 100 );

								$order_item->set_total( $total - $discount_total );
								$order_item->save();

								$c_amount += ( $sub_total ) * ( $coupon_val->price / 100 );
							}
						}
					} else {
						$discount_amount = floatval( $coupon_val->price );
						$discount_amount = floatval( number_format( $discount_amount, 2 ) );

						$this_order = $order_items;
						foreach ( $order->get_items() as $order_item ) {
							$coupon_tax     = 0;
							$product_id     = $order_item->get_product_id();
							$total          = $order_item->get_total();
							$item_tax_rate  = $this->wc_pos_get_product_tax_rate( $product_id, $pos_outlet );
							$qty            = $order_item->get_quantity();
							$discount_total = $discount_amount / $this_order;
							$tax_status     = $this->wkwcpos_get_tax_status( $product_id );
							if ( 'incl' === $tax_display_cart && 'none' !== $tax_status ) {
								$coupon_tax = ( ( $discount_total / ( 100 + $item_tax_rate ) ) * $item_tax_rate ) * $qty;
							}

							$c_tax += $coupon_tax;

							if ( $total > $qty * $discount_total ) {
								$order_item->set_total( ( $total - $qty * $discount_total ) + $coupon_tax );
								$discount_amount = $discount_amount - ( $qty * $discount_total );
								$this_order      = $this_order - $qty;
							} else {
								$order_item->set_total( $total - $total );
								$discount_amount = $discount_amount - $total;
								$this_order      = $this_order - $qty;
							}

							$order_item->save();
						}

						$c_amount = $coupon_val->price;
					}
					$item = new \WC_Order_Item_Coupon();

					$item->set_props(
						array(
							'code'         => $coupon_val->code,
							'discount'     => floatval( $c_amount - $c_tax ),
							'discount_tax' => $c_tax,
							'order_id'     => $order->get_id(),
						)
					);
					$order->add_item( $item );
				}
			}
		}

		if ( ! empty( $products_discount ) ) {
			foreach ( $products_discount as $product_id => $product_discount ) {
				$discount_amount = ! empty( $product_discount['amount'] ) ? floatval( $product_discount['amount'] ) : 0;

				if ( 0 >= $discount_amount ) {
					continue;
				}

				foreach ( $order->get_items() as $item_id => $order_item ) {
					if ( intval( $item_id ) === intval( $product_discount['item_id'] ) ) {
						$coupon_tax     = 0;
						$total          = $order_item->get_total();
						$item_tax_rate  = $this->wc_pos_get_product_tax_rate( $product_id, $pos_outlet );
						$qty            = $order_item->get_quantity();
						$discount_total = $discount_amount;
						$tax_status     = $this->wkwcpos_get_tax_status( $product_id );

						if ( 'incl' === $tax_display_cart && 'none' !== $tax_status ) {
							$coupon_tax = ( ( $discount_total / ( 100 + $item_tax_rate ) ) * $item_tax_rate );
						}

						if ( $total > $discount_total ) {
							$order_item->set_total( ( $total - $discount_total ) + $coupon_tax );
						} else {
							$order_item->set_total( $total - $total );
						}

						$order_item->save();

						$item = new \WC_Order_Item_Coupon();

						$discount_props = array(
							'code'         => get_post_field( 'post_name', $product_id ),
							'discount'     => floatval( $discount_amount ) - floatval( $coupon_tax ),
							'discount_tax' => floatval( $coupon_tax ),
							'order_id'     => $order->get_id(),
						);

						$discount_props = apply_filters( 'wkwcpos_update_product_discount_data', $discount_props, $order, $order_data, $user_id, $products_discount, $product_discount, $item );

						$item->set_props( $discount_props );

						$item->add_meta_data( '_wkwcpos_product_discount', $product_id );
						$order->add_item( $item );
					}
				}
			}
		}

		$order->calculate_totals();
		$order_total = $order->get_total();

		$discount_type = '';
		if ( ! empty( $order_total_discount ) ) {
			$amt = isset( $order_total_discount->amount ) ? floatval( -1 * $order_total_discount->amount ) : 0;

			if ( isset( $order_total_discount->type ) && $order_total_discount->amount && 'percentage' === $order_total_discount->type ) {
				$amt           = ( $order_total * $order_total_discount->amount ) / 100;
				$discount_type = 'percentage';
			} elseif ( isset( $order_total_discount->type ) && $order_total_discount->amount && 'fixed' === $order_total_discount->type ) {
				$amt = floatval( $order_total_discount->amount );

				$discount_type = 'fixed';
			}

			if ( ! empty( $amt ) ) {
				$order_total -= floatval( $amt );

				$item = new \WC_Order_Item_Fee();

				$item->set_order_id( $order->get_id() );
				$item->set_name( 'POS Discount' );
				$item->set_tax_class( '' );
				$item->set_taxes(
					array(
						'total' => array(),
					)
				);
				$item->set_tax_status( 'none' );
				$item->set_total_tax( 0 );
				$item->set_total( floatval( -$amt ) );
				$order->add_item( $item );
			}
		}

		$order->set_total( $order_total );

		// Confirm the order payment and add a note to it.
		! empty( $order_note ) ? $order->add_order_note( $order_note ) : '';

		$source_type = $order_data['source_type'] ?? 'POS';

		wkwc_add_order_meta( $order->get_id(), '_wk_wc_pos_outlet', $outlet_id, $order, false );
		wkwc_add_order_meta( $order->get_id(), '_wk_wc_pos_order_note', $order_note, $order, false );
		wkwc_add_order_meta( $order->get_id(), '_wk_wc_pos_order_cashier', $user_id, $order, false );
		wkwc_add_order_meta( $order->get_id(), '_wc_order_attribution_source_type', $source_type, $order, false );
		wkwc_add_order_meta( $order->get_id(), '_wc_order_attribution_utm_source', self::get_source_label( $source_type ), $order, true );

		$order = apply_filters( 'wkwcpos_modify_creating_pos_order', $order, $order_data, $user_id );
		do_action( 'wkwcpos_after_creating_order', $order, $order_data, $user_id );

		$order_status = ( isset( $order_data['order_status'] ) && ! empty( $order_data['order_status'] ) ) ? wp_strip_all_tags( $order_data['order_status'] ) : 'completed';

		$order->update_status( apply_filters( 'wkwcpos_modify_order_status', $order_status, $order_data, $order, $user_id ) );

		$order->save();

		// Get same order.
		$currency_code = $order->get_currency();

		$cur_symbol = get_woocommerce_currency_symbol( $currency_code );

		$items = $order->get_items();

		$order_detail_by_order_id['currency']     = $cur_symbol;
		$order_detail_by_order_id['id']           = $order->get_id();
		$order_detail_by_order_id['order_id']     = $order->get_id();
		$order_detail_by_order_id['order_number'] = $this->order_helper->get_prefixed_order_number( $order->get_id(), 'hash' );
		$order_detail_by_order_id['cashier']      = $user_id;

		$id = 0;
		$p  = 0;

		// Order items loop.
		$virtual_total = 0;
		if ( ! empty( $items ) ) {
			foreach ( $items as $key => $value ) {
				$value_data = $value->get_data();

				$meta = array();

				$meta = apply_filters( 'get_order_item_meta_data', $meta, $value_data, $order, $value );

				$product_id = $value->get_product_id();

				if ( 0 === $product_id ) {
					$product_id     = 'virtual' . $id;
					$virtual_total += $value_data['total'];
					++$id;
				}

				$variable_id = $value->get_variation_id();

				$total_price = $value_data['total'];
				$qty         = (int) $value_data['quantity'];

				$product_total_price = wc_price( $value_data['subtotal'], $arg );
				$product_unit_price  = wc_price( $value_data['subtotal'] / ( $qty > 1 ? $qty : 1 ), $arg );

				$qty        = $value_data['quantity'];
				$any_var_id = wc_get_order_item_meta( $value->get_id(), '_wkwcpos_any_product_var_id' );

				$order_detail_by_order_id['products'][ $p ] = array(
					'item_id'             => $value->get_id(),
					'product_id'          => $product_id,
					'product_name'        => $value['name'],
					'qty'                 => $qty,
					'variable_id'         => ! empty( $any_var_id ) ? $any_var_id : $variable_id,
					'product_total_price' => $product_total_price,
					'total_price'         => $total_price,
					'product_unit_price'  => $product_unit_price,
					'product_meta_data'   => ! empty( $meta ) ? $meta : false,
				);

				$order_detail_by_order_id['products'][ $p ] = apply_filters( 'wkwcpos_update_order_product_detail', $order_detail_by_order_id['products'][ $p ], $product_id, $order, $order_data['cart'] );

				++$p;
			}
		} else {
			$order_detail_by_order_id['products'] = array();
		}

		// Order tax.
		foreach ( $order->get_tax_totals() as $tax_code => $tax ) {
			$order_detail_by_order_id['tax_lines'][] = array(
				'id'       => $tax->id,
				'rate_id'  => $tax->rate_id,
				'code'     => $tax_code,
				'title'    => $tax->label,
				'total'    => wc_price( wc_format_decimal( $tax->amount, 2 ), $arg ),
				'compound' => (bool) $tax->is_compound,
			);
		}

		$billing_phone                       = $order->get_billing_phone();
		$billing_fname                       = $order->get_billing_first_name();
		$billing_lname                       = $order->get_billing_last_name();
		$billing_address                     = $order->get_billing_address_1();
		$billing_address2                    = $order->get_billing_address_2();
		$order_detail_by_order_id['billing'] = array(
			'phone'    => $billing_phone,
			'fname'    => $billing_fname,
			'lname'    => $billing_lname,
			'address1' => $billing_address,
			'address2' => $billing_address2,
		);

		if ( $order->get_billing_country() ) {
			$billing_city                                    = $order->get_billing_city();
			$billing_postcode                                = $order->get_billing_postcode();
			$billing_state                                   = $order->get_billing_state();
			$billing_country                                 = WC()->countries->countries[ $order->get_billing_country() ];
			$order_detail_by_order_id['billing']['city']     = $billing_city;
			$order_detail_by_order_id['billing']['postcode'] = $billing_postcode;
			$order_detail_by_order_id['billing']['state']    = $billing_state;
			$order_detail_by_order_id['billing']['country']  = $billing_country;
		}

		$shipping_fname                       = $order->get_shipping_first_name();
		$shipping_lname                       = $order->get_shipping_last_name();
		$shipping_address                     = $order->get_shipping_address_1();
		$shipping_address2                    = ! empty( $order->get_shipping_address_2() ) ? $order->get_shipping_address_2() : '';
		$order_detail_by_order_id['shipping'] = array(
			'fname'    => $shipping_fname,
			'lname'    => $shipping_lname,
			'address1' => $shipping_address,
			'address2' => $shipping_address2,
		);
		if ( $order->get_shipping_country() ) {
			$shipping_city                                    = $order->get_shipping_city();
			$shipping_postcode                                = $order->get_shipping_postcode();
			$shipping_state                                   = $order->get_shipping_state();
			$shipping_country                                 = WC()->countries->countries[ $order->get_shipping_country() ];
			$order_detail_by_order_id['shipping']['city']     = $shipping_city;
			$order_detail_by_order_id['shipping']['postcode'] = $shipping_postcode;
			$order_detail_by_order_id['shipping']['state']    = $shipping_state;
			$order_detail_by_order_id['shipping']['country']  = $shipping_country;
		}

		$outlet_data = wkwc_get_order_meta( $order_id, 'wkwcpos_outlet_data', $order );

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

			wkwc_add_order_meta( $order_id, 'wkwcpos_outlet_data', $outlet_data, $order );
		}

		if ( ! empty( $outlet_data ) ) {
			$order_detail_by_order_id['outlet_data'] = $outlet_data;
		}

		$args = array(
			'post_id' => $order->get_id(),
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

		$order_detail_by_order_id['order_notes'] = $notes;

		$tendered = wkwc_get_order_meta( $order->get_id(), '_tendered_amnt', $order );

		if ( ! empty( $tendered ) ) {
			$parse_total = $order->get_total();
		} else {
			$tendered = 0;
		}

		$email = $order->get_billing_email();

		$order_detail_by_order_id['email']               = $email;
		$order_timezone_date                             = $order->get_date_created();
		$order_date                                      = $order_timezone_date->date_i18n( 'D M j, Y' );
		$order_date                                      = $order_date;
		$order_detail_by_order_id['order_date']          = $order_date;
		$order_detail_by_order_id['order_time']          = $order_timezone_date->date_i18n( 'h:i A' );
		$order_detail_by_order_id['order_date_org']      = $order->get_date_created();
		$order_detail_by_order_id['payment_mode']        = $payment_method;
		$order_detail_by_order_id['payment_title']       = $payment_method_title;
		$order_detail_by_order_id['other_payment_title'] = $other_payment_title;
		$order_detail_by_order_id['offline_id']          = $offline_id;
		$order_detail_by_order_id['cashPay']             = $cash_pay;
		$order_detail_by_order_id['cardPay']             = $card_pay;
		$order_detail_by_order_id['cashPay_html']        = wc_price( $cash_pay, $arg );
		$order_detail_by_order_id['cardPay_html']        = wc_price( $card_pay, $arg );
		$order_detail_by_order_id['pos_order_note']      = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_order_note', $order );

		$order_detail_by_order_id['order_from'] = 'pos';

		$coupon = array();

		$ocoupons = $order->get_items( 'coupon' );

		if ( $ocoupons ) {
			foreach ( $ocoupons as $citem_id => $citem ) {
				$meta_value          = $citem->get_meta( '_wkwcpos_product_discount', true );
				$is_product_discount = ! empty( $meta_value ) ? 'yes' : 'no';

				$coupon[ $citem_id ] = array(
					'code'                => esc_html( $citem->get_code() ),
					'amount'              => $citem->get_discount(),
					'formatted_amount'    => wc_price( $citem->get_discount(), $arg ),
					'is_product_discount' => $is_product_discount,
				);
			}
		}

		$order_detail_by_order_id['cart_subtotal'] = wc_price( $order->get_subtotal(), $arg );

		$order_id = $order->get_id();

		$args = $this->db->get_var( "SELECT order_item_id FROM {$this->db->prefix}woocommerce_order_items WHERE order_id = $order_id AND order_item_name LIKE 'POS Discount'" );

		$order_detail_by_order_id['discount'] = wc_price( 0, $arg );

		if ( null !== $args ) {
			if ( 'yes' !== get_option( 'woocommerce_prices_include_tax' ) ) {
				$args = $this->db->get_var( "SELECT SUM(meta_value) FROM {$this->db->prefix}woocommerce_order_itemmeta WHERE order_item_id = $args AND ( meta_key LIKE '_line_total' OR meta_key LIKE '_line_tax' )" );
			} else {
				$args = $this->db->get_var( "SELECT meta_value FROM {$this->db->prefix}woocommerce_order_itemmeta WHERE order_item_id = $args AND meta_key LIKE '_line_total'" );
			}

			if ( null !== $args && 0 !== $args ) {
				$order_detail_by_order_id['discount'] = wc_price( $args, $arg );
			}
		}
		$balance                                    = ( (float) $tendered ) - (float) $parse_total;
		$order_detail_by_order_id['tendered']       = wc_price( $tendered, $arg );
		$order_detail_by_order_id['balance']        = wc_price( $balance, $arg );
		$order_detail_by_order_id['balance_amount'] = $balance;

		$order_detail_by_order_id['order_type'] = 'online';
		$order_detail_by_order_id['coupons']    = $coupon;

		if ( ! isset( $order_detail_by_order_id['tax_lines'] ) ) {
			$order_detail_by_order_id['tax_lines'] = array();
		}

		$order_detail_by_order_id['order_total'] = $order->get_total();

		$order_detail_by_order_id['order_html']            = wc_price( $order->get_total(), $arg );
		$order_detail_by_order_id['order_formatted_total'] = wc_price( $order->get_total(), $arg );

		$totals = $order->get_order_item_totals();
		if ( $totals ) {
			foreach ( $totals as $key => $total ) {
				$label = $key;

				if ( 'order_total' === $label || 'shipping' === $label ) {
					if ( 'order_total' === $label ) {
						$order_detail_by_order_id['order_html'] = $total['value'];
					} else {
						$order_detail_by_order_id[ strtolower( $label ) ] = $total['value'];
					}
				}
			}
		}

		$order_detail_by_order_id['total_refund'] = $order->get_total_refunded();
		$order_detail_by_order_id['order_status'] = $order->get_status();
		$order_detail_by_order_id['customer_id']  = $order->get_customer_id();

		$stats_data = array(
			'order_id'           => $order->get_id(),
			'parent_id'          => $order->get_parent_id(),
			'date_created'       => $order->get_date_created()->date( 'Y-m-d H:i:s' ),
			'date_created_gmt'   => gmdate( 'Y-m-d H:i:s', $order->get_date_created()->getTimestamp() ),
			'num_items_sold'     => self::get_num_items_sold( $order ),
			'total_sales'        => $order->get_total(),
			'tax_total'          => $order->get_total_tax(),
			'shipping_total'     => $order->get_shipping_total(),
			'net_total'          => self::get_net_total( $order ),
			'status'             => self::normalize_order_status( $order->get_status() ),
			'customer_id'        => $order->get_customer_id(),
			'returning_customer' => self::is_returning_customer( $order ),
			'outlet_id'          => $outlet_id,
		);

		$stats_format = array(
			'%d',
			'%d',
			'%s',
			'%s',
			'%d',
			'%f',
			'%f',
			'%f',
			'%f',
			'%s',
			'%d',
			'%d',
			'%d',
		);

		$this->db->insert(
			$this->db->prefix . 'woocommerce_pos_order_stats',
			apply_filters( 'wkwcpos_modify_pos_order_stats', $stats_data, $order_data, $user_id ),
			apply_filters( 'wkwcpos_modify_pos_order_stats_format', $stats_format, $order_data, $user_id )
		);

		$scheduled_post_id = $this->db->get_var( $this->db->prepare( "SELECT ID FROM {$this->db->prefix}posts WHERE post_type=%s AND post_status=%s AND post_content=%s", 'scheduled-action', 'pending', "[{$order->get_id()}]" ) );

		if ( ! empty( $scheduled_post_id ) ) {
			wp_update_post(
				array(
					'ID'          => $scheduled_post_id,
					'post_status' => 'publish',
				)
			);
		}

		return apply_filters( 'wkwcpos_modify_order_details_response_at_pos', $order_detail_by_order_id, $order, $user_id );
	}
	/**
	 * Get the tax status of a product.
	 *
	 * This function retrieves the tax status for a given product ID or product object.
	 * If the product is provided as an object, it directly fetches the tax status.
	 * If only the product ID is given, it will load the product and then retrieve the tax status.
	 *
	 * @param int|string      $id The product ID. Optional if the $product is already provided.
	 * @param WC_Product|null $product The product object. If not provided, the product will be fetched by ID.
	 *
	 * @return string The tax status of the product (e.g., 'taxable', 'shipping', or 'none').
	 */
	public function wkwcpos_get_tax_status( $id, $product = null ) {
		$tax_status = '';
		if ( $product instanceof \WC_Product ) {
			$tax_status = $product->get_tax_status();
		} elseif ( ! empty( $id ) ) {
				$product = wc_get_product( $id );
			if ( $product instanceof \WC_Product ) {
				$tax_status = $product->get_tax_status();
			}
		}
		return $tax_status;
	}
	/**
	 * Get product tax rate.
	 *
	 * @param int    $product_id Product id.
	 * @param object $pos_outlet Pos outlet.
	 *
	 * @return int $product_tax_rate Product tax rate.
	 */
	public function wc_pos_get_product_tax_rate( $product_id, $pos_outlet ) {
		$tax = new \WC_Tax();
		if ( ! empty( $product_id ) ) {
			$product = wc_get_product( $product_id );
		}
		$product_rates = $tax->find_rates(
			array(
				'country'   => $pos_outlet->outlet_country,
				'city'      => $pos_outlet->outlet_city,
				'state'     => $pos_outlet->outlet_state,
				'postcode'  => $pos_outlet->outlet_postcode,
				'tax_class' => ! empty( $product_id ) ? $product->get_tax_class() : '',
			)
		);

		if ( ! wc_tax_enabled() ) {
			$product_rates = array();
		}
		$product_tax_rate = 0;
		foreach ( $product_rates as $key => $rate ) {
			$product_tax_rate += $rate['rate'];
		}

		return apply_filters( 'wkwcpos_modify_coupon_tax_details_at_pos', $product_tax_rate, $pos_outlet, $product_id );
	}

	/**
	 * Get product categories by product id.
	 *
	 * @param int    $product_id Product id.
	 * @param string $fields Fields.
	 *
	 * @return array|WP_Error Array of categories on success or empty. WP_Error on $fields doesn't exist.
	 */
	public function wc_pos_get_categories_by_product_id( $product_id, $fields ) {
		return wp_get_post_terms( $product_id, 'product_cat', array( 'fields' => $fields ) );
	}

	/**
	 * Check to see if an order's customer has made previous orders or not.
	 *
	 * @param array|object $order WC_Order object.
	 *
	 * @return bool
	 */
	public static function is_returning_customer( $order ) {
		$customer_id = $order->get_customer_id();

		if ( ! $customer_id ) {
			return false;
		}

		return wc_get_customer_order_count( $customer_id ) > 1;
	}

	/**
	 * Calculation methods.
	 */

	/**
	 * Get number of items sold among all orders.
	 *
	 * @param array|object $order WC_Order object.
	 *
	 * @return int $num_items Total item number.
	 */
	protected static function get_num_items_sold( $order ) {
		$num_items = 0;

		$line_items = $order->get_items( 'line_item' );
		foreach ( $line_items as $line_item ) {
			$num_items += $line_item->get_quantity();
		}

		return $num_items;
	}

	/**
	 * Get the net amount from an order without shipping, tax, or refunds.
	 *
	 * @param array|object $order WC_Order object.
	 *
	 * @return float
	 */
	protected static function get_net_total( $order ) {
		$net_total = floatval( $order->get_total() ) - floatval( $order->get_total_tax() ) - floatval( $order->get_shipping_total() );

		return (float) $net_total;
	}

	/**
	 * Maps order status provided by the user to the one used in the database.
	 *
	 * @param string $status Order status.
	 *
	 * @return string Order status.
	 */
	protected static function normalize_order_status( $status ) {
		$status = trim( $status );

		return 'wc-' . $status;
	}

	/**
	 * Get source label.
	 *
	 * @param string $source Source.
	 *
	 * @return string $label Label.
	 */
	protected static function get_source_label( $source ) {
		$label = '';
		switch ( $source ) {
			case 'POS':
				$label = '(' . esc_html__( 'Point of Sale', 'wc_pos' ) . ')';
				break;
			case 'POSAPP':
					$label = '(' . esc_html__( 'POS Mobile App', 'wc_pos' ) . ')';
				break;
			default:
					$label = '(' . esc_html__( 'Point of Sale', 'wc_pos' ) . ')';
				break;
		}

		return $label;
	}
}
