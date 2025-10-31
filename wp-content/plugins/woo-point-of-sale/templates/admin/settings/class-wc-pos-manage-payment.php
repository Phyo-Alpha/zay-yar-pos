<?php
/**
 * Add Payment Method Template.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Manage_Payment' ) ) {
	/**
	 * Add payment method class.
	 */
	class WC_Pos_Manage_Payment {
		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->verify_nonce();
			$this->wkwcpos_get_add_payment_template();
		}

		/**
		 * Get add payment template.
		 *
		 * @return void
		 */
		public function wkwcpos_get_add_payment_template() {
			$status                  = 1;
			$payment_id              = filter_input( INPUT_GET, 'payment_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action                  = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$status_list             = array( esc_html__( 'Disable', 'wc_pos' ), esc_html__( 'Enable', 'wc_pos' ) );
			$save_payment            = filter_input( INPUT_POST, 'save-payment', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_name        = filter_input( INPUT_POST, '_pos_payment_name', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_status              = filter_input( INPUT_POST, '_pos_status', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_slug        = filter_input( INPUT_POST, '_pos_payment_slug', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_description = filter_input( INPUT_POST, '_pos_payment_description', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $payment_id ) && isset( $action ) && 'edit' === $action ) {
				global $wpdb;

				$payment = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}woocommerce_pos_payments where id = %d", $payment_id ) );

				if ( ! empty( $payment ) ) {
					$pos_payment_name        = $payment->payment_name;
					$pos_payment_description = $payment->payment_description;
					$status                  = $payment->payment_status;
					$pos_payment_slug        = $payment->payment_slug;
				}
			}

			if ( ! empty( $save_payment ) ) {
					$pos_payment_name        = ( isset( $pos_payment_name ) ) ? sanitize_text_field( $pos_payment_name ) : '';
					$status                  = ( isset( $pos_status ) ) ? sanitize_text_field( $pos_status ) : '';
					$pos_payment_slug        = ( isset( $pos_payment_slug ) ) ? sanitize_text_field( $pos_payment_slug ) : '';
					$pos_payment_description = ( isset( $pos_payment_description ) ) ? sanitize_text_field( $pos_payment_description ) : '';
			}
			?>
			<div class="wrap">
				<div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
							<div class="wc-pos-wrapper">
								<div class="wc-pos-container">
									<form action="" method="post">
									<?php wp_nonce_field( 'wkwcpos_action', 'wkwcpos_nonce_field' ); ?>
									<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php 'edit' === $action ? esc_html_e( 'Edit payment method', 'wc_pos' ) : esc_html_e( 'Add payment method', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
									<div class="options_group">
										<?php
										wkwcpos_text_input(
											array(
												'id'       => '_pos_payment_name',
												'value'    => ! empty( $pos_payment_name ) ? $pos_payment_name : '',
												'label'    => esc_html__( 'Payment Name', 'wc_pos' ),
												'desc_tip' => true,
												'required' => true,
												'description' => esc_html__( 'POS Payment Gateway Name.', 'wc_pos' ),
												'type'     => 'text',
												'custom_attributes' => array( 'required=true' ),
											)
										);
										?>
									</div>
									<div class="options_group">
										<?php
										wkwcpos_text_input(
											array(
												'id'       => '_pos_payment_slug',
												'value'    => ! empty( $pos_payment_slug ) ? $pos_payment_slug : '',
												'label'    => esc_html__( 'Payment Slug', 'wc_pos' ),
												'desc_tip' => true,
												'required' => true,
												'description' => esc_html__( 'POS payment Gateway Slug.', 'wc_pos' ),
												'type'     => 'text',
												'custom_attributes' => array( 'required=true' ),
											)
										);
										?>
									</div>
									<div class="options_group">
										<?php
										wkwcpos_textarea_input(
											array(
												'id'       => '_pos_payment_description',
												'value'    => ! empty( $pos_payment_description ) ? $pos_payment_description : '',
												'label'    => esc_html__( 'Payment Description', 'wc_pos' ),
												'desc_tip' => true,
												'required' => true,
												'description' => esc_html__( 'Description about POS payment Gateway.', 'wc_pos' ),
												'custom_attributes' => array( 'required' => true ),
											)
										);
										?>
									</div>
									<div class="options_group">
										<?php
										wkwcpos_select(
											array(
												'id'       => '_pos_status',
												'label'    => esc_html__( 'Status', 'wc_pos' ),
												'value'    => $status,
												'options'  => $status_list,
												'desc_tip' => true,
												'required' => true,
												'description' => esc_html__( 'Select Status for the pos payment.', 'wc_pos' ),
												'custom_attributes' => array( 'required=true' ),
											)
										);
										?>
									</div>
									<?php
									do_action( 'wkwcpos_manage_payment_form_fields' );
									?>
									</div>
								</div>
								<div class="wc-pos-form-block-footer">
									<?php
									if ( ! empty( $payment_id ) ) {
										?>
										<input type="hidden" name="_pos_payment_id" value="<?php echo esc_attr( $payment_id ); ?>">
										<button type="submit" name="update-payment" class="button-primary"><?php echo esc_html__( 'Update Payment', 'wc_pos' ); ?></button>
										<?php
									} else {
										?>
										<button type="submit" name="save-payment" class="button-primary"><?php echo esc_html__( 'Save Payment', 'wc_pos' ); ?></button>
										<?php
									}
									?>
								</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
			<?php
		}

		/**
		 * Verify nonce function.
		 *
		 * @return void
		 */
		public function verify_nonce() {
			$save_payment        = filter_input( INPUT_POST, 'save-payment', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$update_payment      = filter_input( INPUT_POST, 'update-payment', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$wkwcpos_nonce_field = filter_input( INPUT_POST, 'wkwcpos_nonce_field', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( isset( $save_payment ) || isset( $update_payment ) ) {
				if ( empty( $wkwcpos_nonce_field ) || ! wp_verify_nonce( $wkwcpos_nonce_field, 'wkwcpos_action' ) ) {
					wp_die( esc_html__( 'Sorry, your nonce did not verify.', 'wc_pos' ), 403 );
				}
				do_action( 'wkwcpos_save_pos_payment', $_POST );
			}
		}
	}
}
