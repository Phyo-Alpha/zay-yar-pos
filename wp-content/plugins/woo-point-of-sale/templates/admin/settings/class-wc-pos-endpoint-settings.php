<?php
/**
 * This file handles general settings template.
 *
 * @version 2.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Endpoint_Settings' ) ) {
	/**
	 * Printer settings template.
	 */
	class WC_Pos_Endpoint_Settings {
		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->wk_wc_pos_get_ean_settings_template();
		}

		/**
		 * Get endpoint setting template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_ean_settings_template() {
			?>
				<div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
						<div class="wc-pos-wrapper">
							<div class="wc-pos-container">
								<?php
									settings_errors();
								?>
								<form method="post" action="options.php">
									<?php
										settings_fields( 'pos-endpoint-settings-group' );
										flush_rewrite_rules();
									?>
									<?php do_settings_sections( 'pos-endpoint-settings-group' ); ?>
									<div class="wc-pos-form-block">
										<div class="wc-pos-form-block-header">
											<span><?php esc_html_e( 'POS Endpoint', 'wc_pos' ); ?></span>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group wc-pos-full-width-input">
												<?php
													wkwcpos_text_input(
														array(
															'id'          => '_pos_endpoint_name',
															'value'       => ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos',
															'label'       => esc_html__( 'Endpoint', 'wc_pos' ),
															'desc_tip'    => true,
															'description' => esc_html__( 'Set POS Endpoint as per your requirement.', 'wc_pos' ),
															'type'        => 'text',
														)
													);
												?>
											</div>
											<?php do_action( 'wkwcpos_add_extra_endpoint_settings' ); ?>
											<div class="options_group wc-pos-full-width-input">
												<?php
														$url           = esc_url( WKWCPOS_SITE_URL . '/wp-admin/options-permalink.php' );
														$permalink_url = "<a href='" . $url . "'>" . esc_html__( 'Permalink', 'wc_pos' ) . '</a>';
												?>
													<p>
														<label>
															<?php esc_html_e( 'Note', 'wc_pos' ); ?>
														</label>
														<span class="note"><?php echo esc_html__( 'Kindly save the ', 'wc_pos' ) . esc_url( $permalink_url ) . esc_html__( ' once after changing the POS Endpoint. ', 'wc_pos' ); ?></span>
													</p>
											</div>
										</div>
									</div>
									<div class="wc-pos-form-block-footer">
										<button type="submit" class="button-primary "><?php esc_html_e( 'Save', 'wc_pos' ); ?></button>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			<?php
		}
	}
}


