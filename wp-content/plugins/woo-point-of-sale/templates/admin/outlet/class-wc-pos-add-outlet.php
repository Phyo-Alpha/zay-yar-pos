<?php
/**
 * POS add outlet template class file.
 *
 * @package WooCommerce Point of Sale
 * @version  1.0.0
 */

namespace WKWC_POS\Templates\Admin\Outlet;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Add_Outlet' ) ) {

	/**.
	 * Add pos outlet template class.
	 */
	class WC_Pos_Add_Outlet {
		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->wk_wc_pos_get_add_outlet_template();
		}

		/**
		 * Get pos add outlet template.
		 */
		public function wk_wc_pos_get_add_outlet_template() {
			global $wpdb;
			$pos_outlet_status      = '';
			$outlet_id              = '';
			$res_out                = '';
			$assigned_invoice       = '';
			$assigned               = array();
			$payment_list           = array();
			$action                 = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet_id              = filter_input( INPUT_GET, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet_action          = filter_input( INPUT_GET, 'outlet_action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$save_outlet            = filter_input( INPUT_POST, 'save-outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$update_outlet          = filter_input( INPUT_POST, 'update-outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_outlet_nonce_field = filter_input( INPUT_POST, 'pos_outlet_nonce_field', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $save_outlet ) || isset( $update_outlet ) ) {
				if ( ! isset( $pos_outlet_nonce_field ) || ! wp_verify_nonce( $pos_outlet_nonce_field, 'pos_outlet_action' ) ) {
					esc_html_e( 'Sorry, your nonce did not verify.', 'wc_pos' );
					exit;
				} else {
					do_action( 'woocommerce_manage_pos_outlet', $_POST );
				}
			}
			$countries = array( '' => esc_html__( 'Select any Country', 'wc_pos' ) );
			$countries = $countries + apply_filters( 'get_countries_list', array() );
			$arr       = $wpdb->get_results( "SELECT id, payment_name FROM {$wpdb->prefix}woocommerce_pos_payments WHERE payment_status=1" );
			$arr       = apply_filters( 'wkwcpos_modify_outlet_payment_list_data', $arr, $_POST );
			foreach ( $arr as $list ) {
				$payment_list[ $list->id ] = $list->payment_name;
			}
			$arr          = $wpdb->get_results( "SELECT id, name FROM {$wpdb->prefix}woocommerce_pos_invoice_templates" );
			$arr          = apply_filters( 'wkwcpos_modify_outlet_invoice_list_data', $arr, $_POST );
			$invoice_list = array(
				'' => esc_html__( 'Select invoice template', 'wc_pos' ),
			);
			foreach ( $arr as $list ) {
				$invoice_list[ $list->id ] = $list->name;
			}
			if ( isset( $outlet_id ) && ! empty( intval( $outlet_id ) ) && isset( $outlet_action ) && 'edit' === $outlet_action ) {
				$res_out = $wpdb->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}woocommerce_pos_outlets WHERE id=%d", $outlet_id ) );
				if ( $res_out ) {
					$pos_outlet_name     = $res_out->outlet_name;
					$pos_outlet_status   = $res_out->outlet_status;
					$pos_outlet_addr     = $res_out->outlet_address;
					$pos_outlet_city     = $res_out->outlet_city;
					$pos_outlet_postcode = $res_out->outlet_postcode;
					$pos_outlet_country  = $res_out->outlet_country;
					$assigned            = ! empty( $res_out->outlet_payment ) ? maybe_unserialize( $res_out->outlet_payment ) : array();
					$assigned_invoice    = ! empty( $res_out->outlet_invoice ) ? $res_out->outlet_invoice : '';
				}
			}
			$outlet_status = apply_filters( 'pos_outlet_status', '' );
			?>
		<h2 class="hndle ui-sortable-handle"><span><?php esc_html_e( 'Add outlet for POS user', 'wc_pos' ); ?></span></h2>
		<div id="wrapper">
		<div id="dashboard_right_now" class="formcontainer pos pos-settings">
			<form action="" method="post">
			<?php wp_nonce_field( 'pos_outlet_action', 'pos_outlet_nonce_field' ); ?>
				<div class="wc-pos-form-block">
					<div class="wc-pos-form-block-header">
						<span>
							<?php
							if ( isset( $action ) && 'add' === $action ) {
								esc_html_e( 'Add Outlet', 'wc_pos' );
							} else {
								esc_html_e( 'Edit Outlet', 'wc_pos' );
							}
							?>
						</span>
					</div>
					<div class="wc-pos-form-block-body">
						<div class="options_group">
							<?php
								wkwcpos_text_input(
									array(
										'id'          => '_pos_outlet_name',
										'value'       => ! empty( $pos_outlet_name ) ? $pos_outlet_name : '',
										'label'       => esc_html__( 'Outlet Name', 'wc_pos' ),
										'desc_tip'    => true,
										'description' => esc_html__( 'Enter POS Outlet Name.', 'wc_pos' ),
									)
								);
							?>
						</div>
							<?php do_action( 'pos_manage_outlets_custom_fields', ( isset( $outlet_id ) ) ? sanitize_text_field( $outlet_id ) : '' ); ?>
						<div class="options_group">
							<?php
							wkwcpos_text_input(
								array(
									'id'          => '_pos_outlet_addr',
									'value'       => ! empty( $pos_outlet_addr ) ? $pos_outlet_addr : '',
									'label'       => esc_html__( 'Outlet Address', 'wc_pos' ),
									'desc_tip'    => true,
									'description' => esc_html__( 'POS Outlet Address.', 'wc_pos' ),
									'type'        => 'text',
								)
							);
							?>
						</div>
						<div class="options_group">
							<?php
								wkwcpos_select(
									array(
										'id'          => '_pos_outlet_status',
										'label'       => esc_html__( 'Select Status', 'wc_pos' ),
										'value'       => $pos_outlet_status,
										'options'     => $outlet_status,
										'desc_tip'    => true,
										'description' => esc_html__( 'Select Status for the pos outlet.', 'wc_pos' ),
									)
								);
							?>
						</div>

						<div class="options_group">
							<?php
								wkwcpos_text_input(
									array(
										'id'          => '_pos_outlet_city',
										'value'       => ! empty( $pos_outlet_city ) ? $pos_outlet_city : '',
										'label'       => esc_html__( 'Outlet City', 'wc_pos' ),
										'desc_tip'    => true,
										'description' => esc_html__( 'Enter POS Outlet City.', 'wc_pos' ),
									)
								);
							?>
						</div>
						<div class="options_group">
							<?php
								wkwcpos_text_input(
									array(
										'id'          => '_pos_outlet_postcode',
										'value'       => ! empty( $pos_outlet_postcode ) ? $pos_outlet_postcode : '',
										'label'       => esc_html__( 'Outlet Postcode', 'wc_pos' ),
										'desc_tip'    => true,
										'description' => esc_html__( 'Enter POS Postcode.', 'wc_pos' ),
									)
								);
							?>
						</div>

						<div class="options_group">
							<?php
								wkwcpos_select(
									array(
										'id'          => '_pos_outlet_invoice',
										'name'        => '_pos_outlet_invoice',
										'label'       => esc_html__( 'Select Invoice Template', 'wc_pos' ),
										'value'       => $assigned_invoice,
										'options'     => $invoice_list,
										'desc_tip'    => true,
										'description' => esc_html__( 'Select invoice template for the current outlet.', 'wc_pos' ),
									)
								);
							?>

						</div>
						<div class="options_group">
							<?php
							wkwcpos_select(
								array(
									'id'                => '_pos_outlet_payment',
									'name'              => '_pos_outlet_payment[]',
									'label'             => esc_html__( 'Additional Payment Option', 'wc_pos' ),
									'options'           => $payment_list,
									'value'             => array_map( fn( $pay ) => (int) $pay, $assigned ),
									'desc_tip'          => true,
									'custom_attributes' => array( 'multiple' => true ),
									'description'       => esc_html__( 'Select Additional Payment Option here for outlets.', 'wc_pos' ),
								)
							);
							?>
						</div>
						<div class="options_group">
							<?php
								wkwcpos_select(
									array(
										'id'          => '_pos_outlet_country',
										'value'       => ! empty( $pos_outlet_country ) ? $pos_outlet_country : '',
										'label'       => esc_html__( 'Outlet Country', 'wc_pos' ),
										'options'     => $countries,
										'desc_tip'    => true,
										'description' => esc_html__( 'Display country list.', 'wc_pos' ),
									)
								);
							?>
						</div>
						<div class="options_group wcpos-state">
							<div class="wc-pos-form-field _pos_outlet_state_field">
								<div class="wc-pos-input-label wc-pos-state-loader">
									<label for="_pos_outlet_state"><?php esc_html_e( 'Outlet State', 'wc_pos' ); ?><b>*</b></label>
									<svg class="wcpos_state_loader" viewBox="25 25 50 50">
										<circle r="20" cy="50" cx="50"></circle>
									</svg>
								</div>
								<div class="wc-pos-form-input-wrap wcpos_outlet_state_data">
								</div>
							</div>
						</div>
						<?php do_action( 'wkwcpos_manage_outlet_form_fields', $res_out ); ?>
					</div>
					<div class="wc-pos-form-block-footer">
						<?php if ( isset( $outlet_id ) && ! empty( $outlet_id ) ) : ?>
							<input type="hidden" name="_pos_outlet_id" value="<?php echo esc_attr( $outlet_id ); ?>">
							<button type="submit" name="update-outlet" class="button button-primary"><?php esc_html_e( 'Update Outlet', 'wc_pos' ); ?></button>
							<?php do_action( 'pos_update_inventory_by_barcode' ); ?>
							<?php add_thickbox(); ?>
						<?php else : ?>
							<button type="submit" name="save-outlet" class="button button-primary"><?php esc_html_e( 'Save Outlet', 'wc_pos' ); ?></button>
						<?php endif; ?>
					</div>
				</div>
			</form>
		</div>
			<?php
		}
	}
}
