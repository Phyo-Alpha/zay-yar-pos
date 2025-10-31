<?php
/**
 * This file handles custom css and js template.
 *
 * @version 5.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Custom_CSS_JS' ) ) {

	/**
	 * Pos custom css and js class.
	 */
	class WC_Pos_Custom_CSS_JS {
		/**
		 * Js code.
		 *
		 * @var string|false $js_code Js code.
		 */
		protected $js_code;

		/**
		 * Css code.
		 *
		 * @var string|false $css_code Css code.
		 */
		protected $css_code;

		/**
		 * Constructor of the function.
		 *
		 * @return void
		 */
		public function __construct() {
			$this->template();
		}

		/**
		 * Template function.
		 *
		 * @return void
		 */
		public function template() {
			$uploads       = wp_get_upload_dir();
			$js_file_path  = $uploads['basedir'] . '/pos-script/script.js';
			$css_file_path = $uploads['basedir'] . '/pos-script/style.css';

			if ( file_exists( $js_file_path ) ) {
				$this->js_code = file_get_contents( $js_file_path );
			}
			if ( file_exists( $css_file_path ) ) {
				$this->css_code = file_get_contents( $css_file_path );
			}

			?>
			<div id="wrapper">
				<div id="dashboard_right_now" class="formcontainer pos pos-settings">
					<div class="wc-pos-wrapper">
						<div class="wc-pos-container">
							<?php settings_errors(); ?>
							<form method="post" action="options.php">
								<?php settings_fields( 'pos-code-settings-group' ); ?>

								<?php do_settings_sections( 'pos-code-settings-group' ); ?>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'Custom CSS', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group wc-pos-full-width-input">
											<textarea class="wc-pos-css-code" name="_wc_pos_css_code"><?php echo esc_html( $this->css_code ); ?></textarea>
											<div id="wc-pos-css-code-editor"></div>
										</div>
									</div>
								</div>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'Custom JS', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group wc-pos-full-width-input">
											<textarea class="wc-pos-js-code" name="_wc_pos_js_code" ><?php echo esc_html( $this->js_code ); ?></textarea>
											<div id="wc-pos-js-code-editor"></div>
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
