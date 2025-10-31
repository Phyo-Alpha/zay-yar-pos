<?php
/**
 * POS Mass Assign Product Master Stock Settings Template.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Mass_Assign_Product_Master_Stock_Settings' ) ) {

	/**
	 * Pos mass assign product master stock settings.
	 */
	class WC_Pos_Mass_Assign_Product_Master_Stock_Settings {
		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->wk_wc_pos_get_mass_assign_settings_template();
		}

		/**
		 * Get mass assign product master stock settings.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_mass_assign_settings_template() {
			$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			?>
			<div id="wrapper">
				<div id="dashboard_right_now" class="formcontainer pos pos-settings pos-masterbulk-settings">
					<div class="wc-pos-wrapper">
						<div class="wc-pos-container">
						<div class="wc-pos-form-block">
							<div class="wc-pos-form-block-header">
								<span><?php esc_html_e( 'Assign Bulk Mass', 'wc_pos' ); ?></span>
							</div>
							<div class="wc-pos-form-block-body">
								<div class="options_group">
										<?php
										wkwcpos_text_input(
											array(
												'id'       => '_pos_master_assign_qty',
												'value'    => '',
												'label'    => esc_html__( 'Enter Quantity ', 'wc_pos' ),
												'desc_tip' => true,
												'description' => esc_html__( 'Enter the quantity that you want to assign to each outlet', 'wc_pos' ),
												'type'     => 'text',
											)
										);
										?>
									</div>
									<div class="options_group">
										<blockquote>
											<p>
												<strong><?php esc_html_e( 'Important', 'wc_pos' ); ?></strong>
											</p>
											<p>
											<?php esc_attr_e( 'For example, If you have 100 stock of product P1 in your store, You have 2 outlet O1 and O2 and you enter 50 product to assign stock in each outlet, after assigning master stock value will be 100 of product P1, POS stock value of product P1 will be 50 for Outlet O1 and POS stock of product P1 will be 50 for Outlet O2. ', 'wc_pos' ); ?>
										</p>
										</blockquote>
									</div>
									<div class="options_group wc-pos-full-width-input">
									<div class="wc-product-import-section">
										<div class="wc-ep-info-bar">
											<img class="wc-loader-image" src="<?php echo esc_url( WK_WC_POS_API . 'assets/images/loader.gif' ); ?>">
										</div>
										<div class="wc-product-import-section-body">
										</div>
									</div>
								</div>
								<?php do_action( 'wkwcpos_manage_pos_mass_assign_form_fields', $page ); ?>
									</div>
								</div>
								<div class="wc-pos-form-block-footer">
									<button type="submit" class="button-primary mass-assign-master-stock"><?php echo esc_html__( 'Bulk Assign', 'wc_pos' ); ?></button>
								</div>
								<?php do_action( 'wkwcpos_add_pos_mass_assign_form_fields_after_submit_button', $page ); ?>
						</div>
					</div>
				</div>
			</div>
			<?php
		}
	}
}
