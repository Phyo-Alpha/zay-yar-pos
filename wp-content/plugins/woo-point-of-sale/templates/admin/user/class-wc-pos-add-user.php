<?php
/**
 * This file handles addition of new pos user.
 *
 * @version    1.0.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\User;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper;

if ( ! class_exists( 'WC_Pos_Add_User' ) ) {

	/**
	 * Add POS user class.
	 */
	class WC_Pos_Add_User extends Helper\User\WC_Pos_User_Helper {
		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			parent::__construct();
			$this->verify_nonce();
			$this->wk_wc_pos_get_add_user_template();
		}

		/**
		 * Get add user template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_add_user_template() {
			$status            = 0;
			$short_pic         = '';
			$pos_outlet        = '';
			$pic               = esc_url( WK_WC_POS_API . '/assets/images/17241-200.png' );
			$pos_user          = filter_input( INPUT_GET, 'pos_user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action            = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user_post     = filter_input( INPUT_POST, 'pos_user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_username      = filter_input( INPUT_POST, '_pos_username', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_outlet        = filter_input( INPUT_POST, '_pos_outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user_password = filter_input( INPUT_POST, '_pos_user_password', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user_fname    = filter_input( INPUT_POST, '_pos_user_fname', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user_lname    = filter_input( INPUT_POST, '_pos_user_lname', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user_tel_no   = filter_input( INPUT_POST, '_pos_user_tel_no', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_user_email    = filter_input( INPUT_POST, '_pos_user_email', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_status        = filter_input( INPUT_POST, '_pos_status', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $pos_user ) && isset( $action ) && 'edit' === $action ) {
				$pos_user_det = get_userdata( $pos_user );
				if ( ! empty( $pos_user_det ) ) {
					$short_pic = get_user_meta( $pos_user_det->ID, 'shr_pic', true );
					if ( ! empty( $short_pic ) ) {
						$pic = esc_url( wp_upload_dir()['baseurl'] . $short_pic );
					}
					$pos_username    = $pos_user_det->user_nicename;
					$pos_user_tel_no = $pos_user_det->billing_phone;
					$pos_user_email  = $pos_user_det->user_email;
					$pos_user_fname  = $pos_user_det->user_firstname;
					$pos_user_lname  = $pos_user_det->user_lastname;
					$status          = $pos_user_det->user_status;
					$outlet_id       = $this->get_pos_user_outlet( $pos_user );
					if ( ! empty( $outlet_id ) ) {
						$pos_outlet = $outlet_id;
					}
				}
			}

			$status_list     = apply_filters( 'pos_user_status', '' );
			$pos_outlet_list = apply_filters( 'pos_outlet_list', '' );
			if ( isset( $pos_user_post ) ) {
				$pos_username = isset( $pos_username ) ? $pos_username : '';
			} elseif ( isset( $pos_username ) ) {
				$pos_username = isset( $pos_username ) ? $pos_username : '';
			}

			if ( isset( $pos_outlet ) ) {
				$pos_outlet = isset( $pos_outlet ) ? $pos_outlet : '';
			}

			if ( isset( $pos_user_fname ) ) {
				$pos_user_fname = isset( $pos_user_fname ) ? $pos_user_fname : '';
			}

			if ( isset( $pos_user_lname ) ) {
				$pos_user_lname = isset( $pos_user_lname ) ? $pos_user_lname : '';
			}

			if ( isset( $pos_user_tel_no ) ) {
				$pos_user_tel_no = isset( $pos_user_tel_no ) ? $pos_user_tel_no : '';
			}

			if ( isset( $pos_user_email ) ) {
				$pos_user_email = isset( $pos_user_email ) ? $pos_user_email : '';
			}

			if ( isset( $pos_status ) ) {
				$status = isset( $pos_status ) ? $pos_status : '';
			}
			?>
			<div class="wrap">
				<div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
						<form action="" method="post">
							<?php wp_nonce_field( 'pos_action', 'pos_nonce_field' ); ?>
						<div class="wc-pos-form-block wc-pos-user-block">
							<div class="wc-pos-form-block-header">
								<span>
									<?php
									if ( 'add' === $action ) {
										esc_html_e( 'Add POS USER', 'wc_pos' );
									} else {
										esc_html_e( 'Edit POS USER', 'wc_pos' );
									}
									?>
								</span>
							</div>
							<div class="wc-pos-form-block-body">
								<div class="options_group">
									<?php
										wkwcpos_text_input(
											array(
												'id'       => '_pos_username',
												'value'    => ! empty( $pos_username ) ? $pos_username : '',
												'label'    => esc_html__( 'User Name', 'wc_pos' ) . ' *',
												'desc_tip' => true,
												'custom_attributes' => ( isset( $action ) && 'edit' === $action ) ? array( 'disabled="disabled"' ) : array(),
												'description' => esc_html__( 'Enter User Name.', 'wc_pos' ),
											)
										);

									?>
								</div>
								<div class="options_group">
									<?php
									wkwcpos_select(
										array(
											'id'          => '_pos_outlet',
											'value'       => $pos_outlet,
											'label'       => esc_html__( 'Select Outlet', 'wc_pos' ),
											'options'     => $pos_outlet_list,
											'desc_tip'    => true,
											'description' => esc_html__( 'Select Outlet for the pos user.', 'wc_pos' ),
										)
									);
									?>
								</div>
								<div class="options_group">
									<?php
									wkwcpos_text_input(
										array(
											'id'          => '_pos_user_fname',
											'value'       => ! empty( $pos_user_fname ) ? sanitize_text_field( $pos_user_fname ) : '',
											'label'       => esc_html__( 'First Name', 'wc_pos' ) . ' *',
											'desc_tip'    => true,
											'description' => esc_html__( 'POS User First Name.', 'wc_pos' ),
											'type'        => 'text',
										)
									);
									?>
								</div>
								<div class="options_group">
									<?php
									wkwcpos_text_input(
										array(
											'id'          => '_pos_user_lname',
											'value'       => ! empty( $pos_user_lname ) ? sanitize_text_field( $pos_user_lname ) : '',
											'label'       => esc_html__( 'Last Name', 'wc_pos' ) . ' *',
											'desc_tip'    => true,
											'description' => esc_html__( 'POS User Last Name.', 'wc_pos' ),
											'type'        => 'text',
										)
									);
									?>
								</div>
								<div class="options_group">
									<?php
									wkwcpos_text_input(
										array(
											'id'          => '_pos_user_tel_no',
											'value'       => ! empty( $pos_user_tel_no ) ? sanitize_text_field( $pos_user_tel_no ) : '',
											'label'       => esc_html__( 'Telephone', 'wc_pos' ) . ' *',
											'desc_tip'    => true,
											'description' => esc_html__( 'POS User Telephone Number.', 'wc_pos' ),
											'type'        => 'number',
										)
									);
									?>
								</div>
								<div class="options_group">
									<?php
									wkwcpos_text_input(
										array(
											'id'          => '_pos_user_email',
											'value'       => ! empty( $pos_user_email ) ? sanitize_text_field( $pos_user_email ) : '',
											'label'       => esc_html__( 'Email', 'wc_pos' ) . ' *',
											'desc_tip'    => true,
											'description' => esc_html__( 'POS User Email Address.', 'wc_pos' ),
										)
									);
									?>
								</div>

								<?php if ( ! isset( $pos_user ) ) { ?>
								<div class="options_group">
									<?php
									wkwcpos_text_input(
										array(
											'id'          => '_pos_user_password',
											'value'       => ( isset( $pos_user_password ) && ! empty( $pos_user_password ) ) ? $pos_user_password : wp_generate_password(),
											'label'       => esc_html__( 'Password', 'wc_pos' ) . ' *',
											'desc_tip'    => true,
											'type'        => 'text',
											'description' => esc_html__( 'POS User Password Auto Generated.', 'wc_pos' ),
										)
									);
									?>

								</div>
									<?php
								}
								?>
								<div class="options_group">
									<?php
									wkwcpos_select(
										array(
											'id'          => '_pos_status',
											'label'       => esc_html__( 'Status', 'wc_pos' ),
											'value'       => $status,
											'options'     => $status_list,
											'desc_tip'    => true,
											'description' => esc_html__( 'Select Status for the pos user.', 'wc_pos' ),
										)
									);
									?>

								</div>
								<div class="options_group wc-pos-log-upload-wraper">
									<strong>
										<?php echo esc_html__( 'User Profile Image', 'wc_pos' ); ?>
									</strong>

									<div class="wc-pos-log-upload-logo-wraper">
										<div class="wc-pos-log-upload-logo">
											<?php

											if ( ! empty( $pic ) ) {
												?>
												<img src="<?php echo esc_url( $pic ); ?>" alt='<?php esc_attr_e( 'User Profile Image', 'wc_pos' ); ?>' class="logo-url" width="100">
												<?php
											} else {
												?>
												<img src="<?php echo esc_url( WK_WC_POS_API . '/assets/images/17241-200.png' ); ?>" alt='<?php esc_attr_e( 'User Profile Image', 'wc_pos' ); ?>' class="logo-url" width="100">
												<?php
											}
											?>
										</div>
										<div class="wc-pos-log-upload-logo-button">
										<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_user_pic_val',
													'value' => $short_pic,
													'label' => '',
													'type' => 'hidden',
												)
											);
											wkwcpos_text_input(
												array(
													'id'   => '_pos_user_pic',
													'value' => 'Upload',
													'label' => '',
													'desc_tip' => true,
													'type' => 'button',
													'class' => 'button-secondary',
												)
											);
										?>
										</div>
									</div>
								</div>
									<?php do_action( 'wkwcpos_manage_user_form_fields' ); ?>
							</div>
							<div class="wc-pos-form-block-footer">

								<?php if ( isset( $pos_user ) && ! empty( $pos_user ) ) : ?>
									<input type="hidden" name="_pos_user" value="<?php echo esc_attr( $pos_user ); ?>">
									<button type="submit" name="update-user" class="button button-primary"><?php esc_html_e( 'Update User', 'wc_pos' ); ?></button>

								<?php else : ?>
									<button type="submit" name="save-user" class="button button-primary"><?php esc_html_e( 'Save User', 'wc_pos' ); ?></button>

								<?php endif; ?>
							</div>
						</div>
					</form>
				</div>
				</div>
				<script>
					jQuery("#_dd_products").select2();
				</script>
			</div>
			<?php
		}

		/**
		 * Verify nonce.
		 *
		 * @return void
		 */
		public function verify_nonce() {
			$save_user       = filter_input( INPUT_POST, 'save-user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$update_user     = filter_input( INPUT_POST, 'update-user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_nonce_field = filter_input( INPUT_POST, 'pos_nonce_field', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $save_user ) || isset( $update_user ) ) {
				if ( ! isset( $pos_nonce_field ) || ! wp_verify_nonce( $pos_nonce_field, 'pos_action' ) ) {
					print esc_html__( 'Sorry, your nonce did not verify.', 'wc_pos' );
					exit;
				} else {
					do_action( 'woocommerce_manage_pos_user', $_POST );
				}
			}
		}
	}
}
