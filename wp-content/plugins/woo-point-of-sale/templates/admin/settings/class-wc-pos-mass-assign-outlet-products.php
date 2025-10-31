<?php
/**
 * Mass Assign Outlet Products Template.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Mass_Assign_Outlet_Products' ) ) {

	/**
	 * Mass assign outlet products.
	 */
	class WC_Pos_Mass_Assign_Outlet_Products {
		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->wk_wc_pos_get_mass_assign_outlet_products();
		}

		/**
		 * Get mass assign outlet products.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_mass_assign_outlet_products() {
			$outlet_id = filter_input( INPUT_GET, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet    = intval( $outlet_id );
			?>
			<div id="wrapper">
				<div id="dashboard_right_now" class="formcontainer pos pos-settings pos-outletbulk-settings">
					<div class="inside">
					<div class="main">
						<div class="wc-product-import-section">
						<div class="wc-ep-info-bar">
							<img class="wc-loader-image" src="<?php echo esc_url( WK_WC_POS_API . 'assets/images/loader.gif' ); ?>">
						</div>
						<div class="wc-product-import-section-body">
						</div>
						</div>
						<div class="options_group">
							<label for="_pos_outlet_assign_all"><?php esc_html_e( 'Outlet Assign All Products', 'wc_pos' ); ?></label>
							<input type="checkbox" id="_pos_outlet_assign_all" name="_pos_outlet_assign_all">
							<span><?php esc_html_e( 'Assign all product to pos', 'wc_pos' ); ?></span>
						</div>
						<input type="hidden" name="outlet_pos" id="outlet_pos" value="<?php echo esc_attr( $outlet ); ?>">
						<div class="options_group">
						<?php
						wkwcpos_text_input(
							array(
								'id'          => '_pos_outlet_assign_qty',
								'value'       => '',
								'label'       => esc_html__( 'Outlet Assign Quantity', 'wc_pos' ),
								'desc_tip'    => true,
								'description' => esc_html__( 'POS Outlet Assign default quantity.', 'wc_pos' ),
								'type'        => 'text',
							)
						);
						?>
						</div>
						<?php submit_button( esc_html__( 'Bulk Assign', 'wc_pos' ) ); ?>
					</div>
					</div>
				</div>
			</div>
			<?php
		}
	}
}
