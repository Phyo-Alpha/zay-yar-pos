<?php
/**
 * This file handles customer setting template.
 *
 * @version 2.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Customer_Settings' ) ) {

	/**
	 * Customer settings class.
	 */
	class WC_Pos_Customer_Settings {
		/**
		 * Constructor of the function.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->wk_wc_pos_verify_customer_settings_nonce();
			$this->wk_wc_pos_get_customer_settings_template();
		}

		/**
		 * Get customer setting template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_customer_settings_template() {
			$page         = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$countries    = apply_filters( 'get_countries_list', array() );
			$args         = array(
				'meta_key'   => 'deault_customer_pos',
				'meta_value' => '1',
			);
			$pos_customer = get_users( $args );
			if ( $pos_customer ) {
				foreach ( $pos_customer as $customer ) {
					$id           = $customer->ID;
					$fname        = get_user_meta( $id, 'first_name', true );
					$lname        = get_user_meta( $id, 'last_name', true );
					$company      = get_user_meta( $id, 'billing_company', true );
					$postcode     = get_user_meta( $id, 'billing_postcode', true );
					$address1     = get_user_meta( $id, 'billing_address_1', true );
					$address2     = get_user_meta( $id, 'billing_address_2', true );
					$billing_city = get_user_meta( $id, 'billing_city', true );
					$country      = get_user_meta( $id, 'billing_country', true );
					$phone        = get_user_meta( $id, 'billing_phone', true );
					$email        = $customer->user_email;
					$password     = $customer->user_pass;
				}
			}

			?> <div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
						<div class="wc-pos-wrapper">
							<div class="wc-pos-container">
								<form method="post" action="">
									<?php wp_nonce_field( 'pos_dcustomer_action', 'pos_dcustomer_nonce_field' ); ?>
									<div class="wc-pos-form-block">
										<div class="wc-pos-form-block-header">
											<span><?php esc_html_e( 'Customer Details', 'wc_pos' ); ?></span>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id'    => '_pos_defcustomer_fname',
														'value' => ! empty( $fname ) ? esc_html( $fname ) : '',
														'label' => esc_html__( 'First Name', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id' => '_pos_defcustomer_lname',
														'value' => ! empty( $lname ) ? esc_html( $lname ) : '',
														'label' => esc_html__( 'Last Name', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id' => '_pos_defcustomer_email',
														'value' => ! empty( $email ) ? esc_html( $email ) : '',
														'label' => esc_html__( 'Email', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id'          => '_pos_defcustomer_password',
														'value'       => ! empty( $password ) ? esc_html( $password ) : wp_generate_password(),
														'label'       => esc_html__( 'Password', 'wc_pos' ),
														'desc_tip'    => true,
														'description' => esc_html__( 'This will be the default password for the customers that will be added from the POS panel.', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id'    => '_pos_defcustomer_telephone',
														'value' => ! empty( $phone ) ? esc_html( $phone ) : '',
														'label' => esc_html__( 'Telephone', 'wc_pos' ),
													)
												);
											?>
											</div> <?php do_action( 'wkwcpos_manage_default_customer_details_form_fields', $page ); ?>
										</div>
									</div>
									<div class="wc-pos-form-block">
										<div class="wc-pos-form-block-header">
											<span><?php esc_html_e( 'Customer Address', 'wc_pos' ); ?></span>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id'    => '_pos_defcustomer_company',
														'value' => ! empty( $company ) ? esc_html( $company ) : '',
														'label' => esc_html__( 'Company', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_textarea_input(
													array(
														'id'    => '_pos_defcustomer_address1',
														'value' => ! empty( $address1 ) ? esc_html( $address1 ) : '',
														'label' => esc_html__( 'Address1', 'wc_pos' ),
														'type'  => 'text',
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_textarea_input(
													array(
														'id'    => '_pos_defcustomer_address2',
														'value' => ! empty( $address2 ) ? esc_html( $address2 ) : '',
														'label' => esc_html__( 'Address2', 'wc_pos' ),
														'type'  => 'text',
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id'    => '_pos_defcustomer_city',
														'value' => ! empty( $billing_city ) ? esc_html( $billing_city ) : '',
														'label' => esc_html__( 'City', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_text_input(
													array(
														'id'    => '_pos_defcustomer_postcode',
														'value' => ! empty( $postcode ) ? esc_html( $postcode ) : '',
														'label' => esc_html__( 'Postcode', 'wc_pos' ),
													)
												);
											?>
											</div>
											<div class="options_group">
											<?php
												wkwcpos_select(
													array(
														'id'          => '_pos_store_country',
														'value'       => ! empty( $country ) ? esc_html( $country ) : '',
														'label'       => esc_html__( 'Country', 'wc_pos' ),
														'options'     => $countries,
														'desc_tip'    => true,
														'description' => esc_html__( 'Display country list.', 'wc_pos' ),
													)
												);
											?>
											</div> <?php do_action( 'wkwcpos_manage_default_customer_address_form_fields', $page ); ?>
										</div>
									</div>
									<div class="wc-pos-form-block-footer">
									<?php
									if ( ! empty( $pos_customer ) ) {
										?>
										<input type="hidden" name="default_customer_id" value="<?php echo esc_attr( $id ); ?>">
										<input type="submit" class="button button-primary" name="update_default_customer"
											value="<?php esc_attr_e( 'Update Customer', 'wc_pos' ); ?>">
										<?php
									} else {
										?>
										<input type="submit" class="button button-primary" name="save_default_customer"
											value="<?php esc_attr_e( 'Save Customer', 'wc_pos' ); ?>">
										<?php
									}
									?>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			<?php
		}

		/**
		 * Verify customer setting nonce.
		 *
		 * @return void
		 */
		public function wk_wc_pos_verify_customer_settings_nonce() {
			$save_default_customer     = filter_input( INPUT_POST, 'save_default_customer', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$update_default_customer   = filter_input( INPUT_POST, 'update_default_customer', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_dcustomer_nonce_field = filter_input( INPUT_POST, 'pos_dcustomer_nonce_field', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $save_default_customer ) || isset( $update_default_customer ) ) {
				if ( ! isset( $pos_dcustomer_nonce_field ) || ! wp_verify_nonce( $pos_dcustomer_nonce_field, 'pos_dcustomer_action' ) ) {
					print esc_html__( 'Sorry, your nonce did not verify.', 'wc_pos' );
					exit;
				} else {
					do_action( 'pos_save_default_customer', $_POST );
				}
			}
		}
	}
}
