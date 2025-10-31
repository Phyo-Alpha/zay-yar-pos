<?php
/**
 * This file handles general settings template.
 *
 * @version 2.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Printer_Settings' ) ) {
	/**
	 * Printer settings template.
	 */
	class WC_Pos_Printer_Settings {
		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->wk_wc_pos_get_printer_settings_template();
		}

		/**
		 * Get printer settings template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_printer_settings_template() {

			?>
				<div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
						<div class="wc-pos-wrapper">
							<div class="wc-pos-container">
								<form method="post" action="options.php">
									<?php settings_fields( 'pos-printer-settings-group' ); ?>
									<?php settings_errors(); ?>
									<?php do_settings_sections( 'pos-printer-settings-group' ); ?>
									<div class="wc-pos-form-block">
										<div class="wc-pos-form-block-header">
											<span><?php esc_html_e( 'Invoice page size', 'wc_pos' ); ?></span>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group">
												<?php
												$printer_array = array(
													'a4'   => esc_html__( 'A4 Page', 'wc_pos' ),
													'a3'   => esc_html__( 'A3 Page', 'wc_pos' ),
													'T88V' => esc_html__( 'Epson TM-T88V Thermal Page', 'wc_pos' ),
													'a5'   => esc_html__( 'A5 Page', 'wc_pos' ),
													'a6'   => esc_html__( 'A6 Page', 'wc_pos' ),
												);
												$printer_array = apply_filters( 'wcpos_add_printer', $printer_array );
												wkwcpos_select(
													array(
														'id' => '_pos_printer_type',
														'value' => ! empty( get_option( '_pos_printer_type' ) ) ? get_option( '_pos_printer_type' ) : '',
														'label' => esc_html__( 'Select Default Printer Type', 'wc_pos' ),
														'options' => $printer_array,
														'desc_tip' => true,
														'description' => esc_html__( 'This is a Printer type which you want for your system.', 'wc_pos' ),
													)
												);
												?>
											</div>
											<div class="options_group wc-pos-log-upload-wraper">
												<strong>
													<?php echo esc_html__( 'Invoice Logo', 'wc_pos' ); ?>
												</strong>
												<div class="wc-pos-log-upload-logo-wraper">
													<div class="wc-pos-log-upload-logo">
														<?php
														$logo_invoice = get_option( '_pos_invoice_logo' );
														$dir          = wp_upload_dir();
														if ( ! empty( $logo_invoice ) ) {
															?>
															<img src="
															<?php
															echo esc_url(
																$dir['baseurl'] . $logo_invoice
															);
															?>
														" alt='<?php esc_attr_e( 'Invoice Logo', 'wc_pos' ); ?>' class="logo-url" width="100">
															<?php
														} else {
															?>
															<img src="<?php echo esc_url( WK_WC_POS_API . '/assets/images/17241-200.png' ); ?>" alt='<?php esc_attr_e( 'Invoice Logo', 'wc_pos' ); ?>' class="logo-url" width="100">
															<?php
														}
														?>
													</div>
													<div class="wc-pos-log-upload-logo-button">
														<?php

															wkwcpos_text_input(
																array(
																	'id'   => '_pos_invoice_logo',
																	'value' => $logo_invoice,
																	'label' => '',
																	'type' => 'hidden',
																)
															);
														?>
														<?php

														wkwcpos_text_input(
															array(
																'id'   => '_pos_upload_logo',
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
										</div>
									</div>
									<div class="wc-pos-form-block-footer">
										<button type="submit" class="button-primary"><?php echo esc_html__( 'Save', 'wc_pos' ); ?></button>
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


