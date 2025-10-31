<?php
/**
 * POS manage invoice template class file.
 *
 * @package WooCommerce Point of Sale
 * @version  1.0.0
 */

namespace WKWC_POS\Templates\Admin\Invoice;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\User\WC_Pos_User_Helper;
use WKWC_POS\Helper\Invoice\WKWCPOS_Invoice_Helper;

if ( ! class_exists( 'WKWCPOS_Manage_Invoice_Template' ) ) {

	/**
	 * Manage pos invoice template class.
	 */
	class WKWCPOS_Manage_Invoice_Template {
		/**
		 * Invoice helper class instance.
		 *
		 * @var object $invoice_helper Invoice helper class instance.
		 */
		public $invoice_helper;

		/**
		 * Wpdb Database Object.
		 *
		 * @var object
		 */
		protected $db;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			global $wpdb;
			$this->db             = $wpdb;
			$this->invoice_helper = new WKWCPOS_Invoice_Helper();
			add_action( 'wkwcpos_invoice_general', array( $this, 'wkwcpos_get_invoice_general_template' ) );
			add_action( 'wkwcpos_invoice_editor', array( $this, 'wkwcpos_get_invoice_editor_template' ) );
			$this->wkwcpos_get_manage_invoice_template();
		}

		/**
		 * Get manage invoice template function.
		 */
		public function wkwcpos_get_manage_invoice_template() {
			$id     = filter_input( INPUT_GET, 'id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab    = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$page   = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tabs   = array(
				'general' => esc_html__( 'General', 'wc_pos' ),
			);
			if ( ! empty( $id ) && isset( $action ) && 'edit' === $action ) {
				$tabs['editor'] = esc_html__( 'Editor', 'wc_pos' );
			}
			$current_tab = empty( $tab ) ? 'general' : sanitize_title( $tab );
			$id          = empty( $id ) ? '' : '&id=' . $id;
			echo '<div class="wrap">';
			echo '<nav class="nav-tab-wrapper">';
			foreach ( $tabs as $name => $label ) {
				echo '<a href="' . esc_url( admin_url( "admin.php?page={$page}&tab={$name}&action={$action}{$id}" ) ) . '" class="nav-tab ' . esc_attr( $current_tab === $name ? 'nav-tab-active' : '' ) . '">' . esc_html( $label ) . '</a>';
			}
			echo '</nav>';
			do_action( 'wkwcpos_invoice_' . $current_tab, $this );
			echo '</div>';
		}

		/**
		 * Get invoice general template.
		 */
		public function wkwcpos_get_invoice_general_template() {
			$result = filter_input( INPUT_GET, 'result', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$id     = filter_input( INPUT_GET, 'id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$this->verify_nonce();
			if ( ! empty( $result ) ) {
				$action_type = $result;
				if ( 'created' === $action_type ) {
					?>
					<div class='notice notice-success is-dismissible'>
						<p><?php esc_html_e( 'Invoice has been created successfully.', 'wc_pos' ); ?></p>
					</div>
					<?php
				} elseif ( 'updated' === $action_type ) {
					?>
					<div class='notice notice-success is-dismissible'>
						<p><?php esc_html_e( 'Invoice has been updated successfully.', 'wc_pos' ); ?></p>
					</div>
					<?php
				}
			}
			$name = '';
			if ( ! empty( $id ) && isset( $action ) && 'edit' === $action ) {
				$invoice = $this->invoice_helper->wkwcpos_get_invoice_template( $id );
				if ( ! empty( $invoice ) ) {
					$name = $invoice['name'];
				}
			}
			?>
			<div class="wrap">
				<div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
						<form action="" method="post">
							<?php wp_nonce_field( 'pos_action', 'pos_nonce_field' ); ?>
							<div class="wc-pos-form-block">
								<div class="wc-pos-form-block-header">
									<span>
										<?php
										if ( 'add' === $action ) {
											esc_html_e( 'Add Invoice Template', 'wc_pos' );
										} else {
											esc_html_e( 'Edit Invoice Template', 'wc_pos' );
										}
										?>
									</span>
								</div>
								<div class="wc-pos-form-block-body">
									<div class="options_group">
										<?php
										wkwcpos_text_input(
											array(
												'id'       => '_wkwcpos_invoice_name',
												'value'    => $name,
												'label'    => esc_html__( 'Name', 'wc_pos' ),
												'desc_tip' => true,
												'description' => esc_html__( 'Enter Invoice Name.', 'wc_pos' ),
											)
										);
										?>
									</div>
									<?php do_action( 'wkwcpos_manage_invoice_form_fields' ); ?>
								</div>
								<div class="wc-pos-form-block-footer">
									<button type="submit" name="wkwcpos_save_invoice" class="button button-primary"><?php esc_html_e( 'Save', 'wc_pos' ); ?></button>
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
			<?php
		}

		/**
		 * Get invoice editor template.
		 */
		public function wkwcpos_get_invoice_editor_template() {
			$invoice_saved          = filter_input( INPUT_GET, 'invoice_saved', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_order              = filter_input( INPUT_GET, 'pos_order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user               = filter_input( INPUT_GET, 'pos_user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$wkwcpos_invoice_submit = filter_input( INPUT_GET, 'wkwcpos_invoice_submit', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action                 = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$id                     = filter_input( INPUT_GET, 'id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$page                   = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab                    = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $invoice_saved ) ) {
				?>
				<div class='notice notice-success is-dismissible'>
					<p><?php esc_html_e( 'Invoice has been saved successfully.', 'wc_pos' ); ?></p>
				</div>
				<?php
			}
			wp_enqueue_style( 'wkwcpos-invoice-style' );
			wp_enqueue_script( 'wkwcpos-invoice-script' );
			$dir          = wp_upload_dir();
			$logo_invoice = get_option( '_pos_invoice_logo' );
			if ( ! empty( $logo_invoice ) ) {
				$logo_invoice = esc_url( $dir['baseurl'] . $logo_invoice );
			} else {
				$logo_invoice = esc_url( WK_WC_POS_API . '/assets/images/17241-200.png' );
			}
			$invoice_data = array(
				'pos_user'       => '',
				'pos_user_phone' => '',
				'outlet'         => '',
				'logo_invoice'   => $logo_invoice,
				'pos_order'      => '',
			);

			if ( ! empty( $wkwcpos_invoice_submit ) ) {
				$pos_user  = ! empty( $pos_user ) && is_numeric( $pos_user ) ? intval( $pos_user ) : '';
				$pos_order = ! empty( $pos_order ) && is_numeric( $pos_order ) ? intval( $pos_order ) : '';
				if ( ! empty( $pos_user ) && ! empty( $pos_order ) ) {
					$user       = get_userdata( $pos_user );
					$user_roles = $user->roles;
					if ( ! empty( $user_roles ) && in_array( 'pos_user', $user_roles, true ) ) {
						$order            = wc_get_order( $pos_order );
						$pos_order_outlet = wkwc_get_order_meta( $pos_order, '_wk_wc_pos_outlet', $order );
						$user_helper      = new WC_Pos_User_Helper();
						$outlet_id        = $user_helper->get_pos_user_outlet( $pos_user );
						if ( (int) $outlet_id === (int) $pos_order_outlet ) {
							$outlet = $this->db->get_row( $this->db->prepare( "SELECT * from {$this->db->prefix}woocommerce_pos_outlets WHERE id=%d", $outlet_id ) );
							if ( ! empty( $outlet ) ) {
								$order_detail_by_order_id = array();
								$dir                      = wp_upload_dir();
								$logo_invoice             = get_option( '_pos_invoice_logo' );
								if ( ! empty( $logo_invoice ) ) {
									$logo_invoice = esc_url( $dir['baseurl'] . $logo_invoice );
								} else {
									$logo_invoice = '';
								}
								$table_name_order                     = $this->db->prefix . 'woocommerce_order_items';
								$p                                    = 0;
								$coupon                               = array();
								$currency_code                        = $order->get_currency();
								$currency_symbol                      = get_woocommerce_currency_symbol( $currency_code );
								$currency_args                        = apply_filters(
									'wkwcpos_update_currency_format',
									array(
										'currency' => $currency_code,
									),
									(int) $outlet_id
								);
								$items                                = $order->get_items();
								$order_detail_by_order_id['order_id'] = $order->get_id();
								$order_detail_by_order_id['id']       = $order->get_id();
								$order_detail_by_order_id['currency'] = $currency_symbol;
								$id                                   = 1;
								foreach ( $items as $key => $value ) {
									$value_data = $value->get_data();
									$meta       = array();
									$meta       = apply_filters( 'get_order_item_meta_data', $meta, $value_data, $order, $value );
									$product_id = $value->get_product_id();
									if ( 0 === (int) $product_id ) {
										$product_id = 'virtual' . $id;
										++$id;
									}
									$variable_id                                = $value->get_variation_id();
									$product_total_price                        = wc_price( $value_data['total'], $currency_args );
									$qty                                        = $value_data['quantity'];
									$product_unit_price                         = wc_price( $value_data['total'] / $qty, $currency_args );
									$order_detail_by_order_id['products'][ $p ] = array(
										'product_id'   => $product_id,
										'product_name' => $value['name'],
										'qty'          => $qty,
										'variable_id'  => $variable_id,
										'product_unit_price' => $product_unit_price,
										'total_price'  => $value_data['total'],
										'product_total_price' => $product_total_price,
										'product_meta_data' => ! empty( $meta ) ? $meta : false,
									);
									$order_detail_by_order_id['products'][ $p ] = apply_filters( 'wkwcpos_update_order_product_detail', $order_detail_by_order_id['products'][ $p ], $product_id, $order, array() );
									++$p;
								}

								foreach ( $order->get_tax_totals() as $tax_code => $tax ) {
									$order_detail_by_order_id['tax_lines'][] = array(
										'id'       => $tax->id,
										'rate_id'  => $tax->rate_id,
										'code'     => $tax_code,
										'title'    => $tax->label,
										'total'    => wc_price( wc_format_decimal( $tax->amount, 2 ), $currency_args ),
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
								$args = array(
									'post_id' => $pos_order,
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
								$tendered                                = wkwc_get_order_meta( $pos_order, '_tendered_amnt', $order );
								$cash_pay                                = wkwc_get_order_meta( $pos_order, 'cash_pay', $order );
								$card_pay                                = wkwc_get_order_meta( $pos_order, 'card_pay', $order );

								if ( ! empty( $tendered ) ) {
									$parse_total = $order->get_total();
								} else {
									$tendered = 0;
								}

								if ( 'cash' === $order->get_payment_method() && '' === $cash_pay ) {
									$cash_pay = $tendered;
									$card_pay = 0;
								}

								if ( 'card' === $order->get_payment_method() && '' === $card_pay ) {
									$card_pay = $tendered;
									$cash_pay = 0;
								}

								$balance                                   = (float) $tendered - (float) $parse_total;
								$order_detail_by_order_id['tendered']      = wc_price( $tendered, $currency_args );
								$order_detail_by_order_id['balance']       = wc_price( $balance, $currency_args );
								$email                                     = $order->get_billing_email();
								$order_detail_by_order_id['email']         = $email;
								$order_date                                = $order->get_date_created();
								$order_date                                = $order_date->date_i18n( 'D M j, Y' );
								$order_detail_by_order_id['order_date']    = $order_date;
								$order_detail_by_order_id['payment_mode']  = $order->get_payment_method();
								$order_detail_by_order_id['payment_title'] = $order->get_payment_method_title();
								$order_detail_by_order_id['cashPay']       = $cash_pay;
								$order_detail_by_order_id['cardPay']       = $card_pay;
								$order_detail_by_order_id['cashPay_html']  = wc_price( $cash_pay, $currency_args );
								$order_detail_by_order_id['cardPay_html']  = wc_price( $card_pay, $currency_args );
								$coupons                                   = $order->get_items( 'coupon' );

								if ( $coupons ) :
									foreach ( $coupons as $item ) :
										$coupon[ esc_html( $item->get_code() ) ] = wc_price( $item->get_discount(), $currency_args );
									endforeach;
								endif;

								$order_detail_by_order_id['order_html'] = wc_price( $order->get_total(), $currency_args );
								$totals                                 = $order->get_order_item_totals();

								if ( $totals ) {
									foreach ( $totals as $key => $total ) {
										$label      = $key;
										$label_list = array( 'cart_subtotal', 'order_total', 'shipping' );
										if ( in_array( $label, $label_list, true ) ) {
											if ( 'order_total' === $label ) {
												$order_detail_by_order_id['order_html'] = $total['value'];
											} else {
												$order_detail_by_order_id[ strtolower( $label ) ] = $total['value'];
											}
										}
									}
								}
								$args = $this->db->get_var(
									$this->db->prepare(
										"SELECT order_item_id FROM {$this->db->prefix}woocommerce_order_items WHERE order_id=%d AND order_item_name LIKE %s",
										$order->get_id(),
										'POS Discount'
									)
								);

								if ( null !== $args ) {
									$args = $this->db->get_var( $this->db->prepare( "SELECT meta_value FROM {$this->db->prefix}woocommerce_order_itemmeta WHERE order_item_id = %d AND meta_key LIKE %s", $args, '_line_total' ) );

									if ( null !== $args && 0 !== $args ) {
										$order_detail_by_order_id['discount'] = wc_price( $args, $currency_args );
									}
								} else {
									$order_detail_by_order_id['discount'] = wc_price( 0, $currency_args );
								}

								$order_detail_by_order_id['order_type'] = 'online';
								$order_detail_by_order_id['coupons']    = $coupon;

								if ( ! isset( $order_detail_by_order_id['tax_lines'] ) ) {
									$order_detail_by_order_id['tax_lines'] = '';
								}

								$order_detail_by_order_id['order_total']  = $order->get_total();
								$order_detail_by_order_id['total_refund'] = $order->get_total_refunded();
								$invoice_data['pos_user']                 = $user;
								$invoice_data['pos_user_phone']           = get_user_meta( $pos_user, 'billing_phone', true );
								$invoice_data['outlet']                   = $outlet;
								$invoice_data['pos_order']                = $order_detail_by_order_id;
							} else {
								$message = esc_html__( 'No outlet assigned to this POS user.', 'wc_pos' );
								?>
								<div class='notice notice-error is-dismissible'>
									<p><?php echo wp_kses_post( $message ); ?></p>
								</div>
								<?php
							}
						} else {
							$message = esc_html__( 'this POS Order does not belongs to the select POS user.', 'wc_pos' );
							?>
							<div class='notice notice-error is-dismissible'>
								<p><?php echo wp_kses_post( $message ); ?></p>
							</div>
							<?php
						}
					} else {
						$message = esc_html__( 'This is not a valid POS user.', 'wc_pos' );
						?>
						<div class='notice notice-error is-dismissible'>
							<p><?php echo wp_kses_post( $message ); ?></p>
						</div>
						<?php
					}
				} else {
					$message = esc_html__( 'Data provided in the fields are either empty or invalid.', 'wc_pos' );
					?>
					<div class='notice notice-error is-dismissible'>
						<p><?php echo wp_kses_post( $message ); ?></p>
					</div>
					<?php
				}
			}

			$invoice_html = '';

			if ( ! empty( $id ) && isset( $action ) && 'edit' === $action ) {
				$invoice = $this->invoice_helper->wkwcpos_get_invoice_template( $id );
				if ( ! empty( $invoice ) ) {
					$invoice_html = $invoice['invoice_html'];
				}
			}
			wp_localize_script(
				'wkwcpos-invoice-script',
				'wkwcposInvoiceObj',
				array(
					'api_admin_ajax' => admin_url( 'admin-ajax.php' ),
					'pos_api_nonce'  => wp_create_nonce( 'api-ajaxnonce' ),
					'invoice_data'   => $invoice_data,
					'invoice_html'   => $invoice_html,
				)
			);

			?>
			<div class="wrap pos-invoice-wrap">
				<form method="get">
					<input type="hidden" name="page" value="<?php echo esc_attr( $page ); ?>" />
					<input type="hidden" name="tab" value="<?php echo esc_attr( $tab ); ?>" />
					<input type="hidden" name="action" value="<?php echo esc_attr( $action ); ?>" />
					<input type="hidden" name="id" value="<?php echo esc_attr( $id ); ?>" />
					<input type="text" name="pos_user" class="pos_input_css" value="<?php echo esc_attr( ! empty( $pos_user ) ? sanitize_text_field( $pos_user ) : '' ); ?>" placeholder="<?php esc_attr_e( 'Enter POS User ID', 'wc_pos' ); ?>" />
					<input type="text" name="pos_order" class="pos_input_css" value="<?php echo esc_attr( ! empty( $pos_order ) ? sanitize_text_field( $pos_order ) : '' ); ?>" placeholder="<?php esc_attr_e( 'Enter User\'s Outlet\'s Order ID', 'wc_pos' ); ?>" />
					<input type="submit" class="button" name="wkwcpos_invoice_submit" value="<?php esc_attr_e( 'Submit', 'wc_pos' ); ?>" />
				</form>
				<div id="wkwcpos-invoice-editor-app"></div>
			</div>
			<?php
		}

		/**
		 * Verify nonce.
		 */
		public function verify_nonce() {
			$wkwcpos_save_invoice = filter_input( INPUT_POST, 'wkwcpos_save_invoice', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_nonce_field      = filter_input( INPUT_POST, 'pos_nonce_field', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $wkwcpos_save_invoice ) ) {
				if ( ! isset( $pos_nonce_field ) || ! wp_verify_nonce( wc_clean( $pos_nonce_field ), 'pos_action' ) ) {
					print esc_html__( 'Sorry, your nonce did not verify.', 'wc_pos' );
					exit;
				} else {
					$post_data = wc_clean( $_POST );
					$this->invoice_helper->wkwcpos_save_invoice_template( $post_data );
				}
			}
		}
	}
}
