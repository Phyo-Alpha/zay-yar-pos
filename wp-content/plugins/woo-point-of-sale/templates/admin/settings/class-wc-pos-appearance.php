<?php
/**
 * This file handles pos theme setting template.
 *
 * @version 4.1.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Appearance' ) ) {

	/**
	 * Pos appearance settings class.
	 */
	class WC_Pos_Appearance {
		/**
		 * Selected theme.
		 *
		 * @var string $selected_theme Selected theme.
		 */
		protected $selected_theme;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->selected_theme = get_option( '_pos_theme_mode', 'default' );
			$this->wk_wc_pos_appearance_template();
		}

		/**
		 * Get appearance template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_appearance_template() {
			?>
			<div id="wrapper">
				<div id="dashboard_right_now" class="formcontainer pos pos-settings">
					<div class="wc-pos-wrapper">
						<div class="wc-pos-container">
							<?php settings_errors(); ?>
							<form method="post" action="options.php">
								<?php settings_fields( 'pos-appearance-settings-group' ); ?>
								<?php do_settings_sections( 'pos-appearance-settings-group' ); ?>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'POS Theme Mode', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group wc-pos-full-width-input">
												<div class="wc-pos-appearance-theme-mode">
													<div class="wc-pos-theme-item <?php echo ( 'default' === $this->selected_theme ) ? 'active-theme' : ''; ?>"  data-mode="default">
														<label for="_pos_theme_mode_default">
															<img src="<?php echo esc_url( WK_WC_POS_API . '/assets/images/default-mode.png' ); ?>">
															<input type="radio"  <?php checked( $this->selected_theme, 'default', true ); ?> value="default" id="_pos_theme_mode_default" name="_pos_theme_mode">
															<span><?php esc_html_e( 'OS Default Mode', 'wc_pos' ); ?></span>
														</label>
													</div>
													<div class="wc-pos-theme-item <?php echo ( 'light' === $this->selected_theme ) ? 'active-theme' : ''; ?>" data-mode="light">
														<label for="_pos_theme_mode_light">
															<img src="<?php echo esc_url( WK_WC_POS_API . '/assets/images/light-mode.png' ); ?>">
															<input type="radio" <?php checked( $this->selected_theme, 'light', true ); ?> value="light" id="_pos_theme_mode_light" name="_pos_theme_mode">
															<span><?php esc_html_e( 'Light Mode', 'wc_pos' ); ?></span>
														</label>
													</div>
													<div class="wc-pos-theme-item <?php echo ( 'dark' === $this->selected_theme ) ? 'active-theme' : ''; ?>" data-mode="dark">
														<label for="_pos_theme_mode_dark">
															<img src="<?php echo esc_url( WK_WC_POS_API . '/assets/images/dark-mode.png' ); ?>">
															<input type="radio"  <?php checked( $this->selected_theme, 'dark', true ); ?> value="dark" id="_pos_theme_mode_dark" name="_pos_theme_mode">
															<span><?php esc_html_e( 'Dark Mode', 'wc_pos' ); ?></span>
														</label>
													</div>
												</div>
										</div>
									</div>
								</div>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header wc-pos-form-header-two-item">
										<span><?php esc_html_e( 'POS Theme Colors', 'wc_pos' ); ?></span>
										<div class="wkpos-header-field">
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_color_schemes',
													'value' => ! empty( get_option( '_pos_color_schemes' ) ) ? get_option( '_pos_color_schemes' ) : 'custom',
													'label' => esc_html__( 'Color Schemes', 'wc_pos' ),
													'desc_tip' => false,
													'options' => array(
														'default'                           => esc_html__( 'Default', 'wc_pos' ),
														'mustard_sage_fgreen'               => esc_html__( 'Forest green, Mustard & sage', 'wc_pos' ),
														'raspberry_american_purple'         => esc_html__( 'Raspberry, American purple & Pink lace', 'wc_pos' ),
														'cherry_red_bubblegum_pink'         => esc_html__( 'Cherry red & Bubblegum pink', 'wc_pos' ),
														'coral_spiced_apple_antique_white'  => esc_html__( 'Coral, Spiced apple & Antique white', 'wc_pos' ),
														'illuminating_emerald_middle_green' => esc_html__( 'Illuminating Emerald, Middle green & white', 'wc_pos' ),
														'fgreen_mgreen'                     => esc_html__( 'Forest green, Moss green & Nyanza', 'wc_pos' ),
														'beige_brown_tan'                   => esc_html__( 'Beige, black-brown, & tan', 'wc_pos' ),
														'royal_blue_alice_blue'             => esc_html__( 'Royal blue & Alice blue', 'wc_pos' ),
														'scarlet_light_o_light_t'           => esc_html__( 'Scarlet, light olive, & light teal', 'wc_pos' ),
														'japanese_indigo_white'             => esc_html__( 'Japanese Indigo & white', 'wc_pos' ),
													),
												)
											);
											?>
										</div>
										<button type="button" class="button-primary" id="wkpos-reset-to-default"><?php echo esc_html__( 'Reset to Default', 'wc_pos' ); ?></button>
										</div>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_primary_color',
													'value' => ! empty( get_option( '_pos_primary_color' ) ) ? get_option( '_pos_primary_color' ) : '#FC8019',
													'label' => esc_html__( 'Primary Color', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the POS primary color.', 'wc_pos' ),
													'type' => 'color',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_secondary_color',
													'value' => ! empty( get_option( '_pos_secondary_color' ) ) ? get_option( '_pos_secondary_color' ) : '#09AA29',
													'label' => esc_html__( 'Secondary Color', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the POS secondary color.', 'wc_pos' ),
													'type' => 'color',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_primary_light_color',
													'value' => ! empty( get_option( '_pos_primary_light_color' ) ) ? get_option( '_pos_primary_light_color' ) : '#f7e1c9',
													'label' => esc_html__( 'Primary Light Color', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the POS primary light color.', 'wc_pos' ),
													'type' => 'color',
												)
											);
											?>
										</div>
										<?php do_action( 'wkwcpos_after_appearance_theme_colors' ); ?>
									</div>
								</div>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header wc-pos-form-header-two-item">
										<span><?php esc_html_e( 'POS UI Modes', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_category_listing_mode',
													'value' => ! empty( get_option( '_pos_category_listing_mode' ) ) ? get_option( '_pos_category_listing_mode' ) : 'new',
													'label' => esc_html__( 'Category UI', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will change the categories listing Mode.', 'wc_pos' ),
													'options' => array(
														'old' => esc_html__( 'Old style', 'wc_pos' ),
														'new' => esc_html__( 'New style', 'wc_pos' ),
													),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											$image_sizes = apply_filters(
												'wkwcpos_update_image_sizes',
												array(
													'circle'  => esc_html__( 'Circle', 'wc_pos' ),
													'square'  => esc_html__( 'Square', 'wc_pos' ),
													'rounded' => esc_html__( 'Rounded', 'wc_pos' ),
												)
											);
											wkwcpos_select(
												array(
													'id' => '_pos_product_image_view',
													'value' => ! empty( get_option( '_pos_product_image_view' ) ) ? get_option( '_pos_product_image_view' ) : 'circle',
													'label' => esc_html__( 'POS Product Image View', 'wc_pos' ),
													'options' => $image_sizes,
													'desc_tip' => true,
													'description' => esc_html__( 'Select The POS Product Image View As per your requirement', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_payment_method_listing',
													'value' => ! empty( get_option( '_pos_payment_method_listing' ) ) ? get_option( '_pos_payment_method_listing' ) : 'grid',
													'label' => esc_html__( 'Payment Method Listing', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will change the card payment methods listing in checkout page.', 'wc_pos' ),
													'options' => array(
														'grid' => esc_html__( 'Grid View Listing', 'wc_pos' ),
														'grid_symbol' => esc_html__( 'Grid With Currency Listing', 'wc_pos' ),
														'dropdown' => esc_html__( 'Dropdown Lisiting', 'wc_pos' ),
													),
												)
											);
											?>
										</div>
										<?php do_action( 'wkwcpos_after_appearance_ui_modes' ); ?>
									</div>
								</div>
								<div class="wc-pos-form-block-footer">
									<button type="submit" class="button-primary "><?php echo esc_html__( 'Save', 'wc_pos' ); ?></button>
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
