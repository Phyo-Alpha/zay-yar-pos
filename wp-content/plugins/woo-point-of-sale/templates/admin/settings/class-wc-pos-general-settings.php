<?php
/**
 * This file handles general settings template.
 *
 * @version 2.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_General_Settings' ) ) {
	/**
	 * General Settings Template.
	 */
	class WC_Pos_General_Settings {
		/**
		 * Current page.
		 *
		 * @var string $current_page Current page.
		 */
		public $current_page;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$page               = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$settings_updated   = filter_input( INPUT_GET, 'settings-updated', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$this->current_page = isset( $page ) ? sanitize_text_field( $page ) : '';

			$this->wk_wc_pos_get_general_settings_template();
			if ( isset( $settings_updated ) && true === (bool) $settings_updated ) {
				$this->wkwcpos_generate_new_manifest();
			}
		}

		/**
		 * Generate new manifest.
		 *
		 * @return void
		 */
		public function wkwcpos_generate_new_manifest() {

			require_once WK_WC_POS_PLUGIN_FILE . 'includes/class-wkwcpos-service-worker-activator.php';

			\WKWCPOS_Service_Worker_Activator::wkwcpos_activate();
		}

		/**
		 * Get general settings template.
		 *
		 * @return void
		 */
		public function wk_wc_pos_get_general_settings_template() {
			settings_errors();

			$logo_invoice = get_option( '_pos_invoice_logo' );
			$php_path     = get_option( '_pos_php_path' );
			$disabled     = explode( ',', str_replace( ' ', '', ini_get( 'disable_functions' ) ) );

			$shell = '';
			if ( empty( $php_path ) ) {
				switch ( true ) {
					case ! in_array( 'shell_exec', $disabled, true ):
						$shell = 'shell_exec';
						break;
					case ! in_array( 'exec', $disabled, true ):
						$shell = 'exec';
						break;
					default:
						$php_path = '/usr/bin/php';
				}
				if ( ! empty( $shell ) ) {
					try {
						$php_path = $shell( 'which php' );
						$php_path = $php_path ? $php_path : '/usr/bin/php';
					} catch ( \Exception $e ) {
						error_log( print_r( $e->getMessage(), true ) );
					}
				}
				update_option( '_pos_php_path', $php_path );
			}

			$cron_command_wget = 'wget -q -O - ' . WK_WC_POS_API . 'wcpos-cron.php >/dev/null 2>&1';
			$cron_command_php  = $php_path . ' -q ' . WK_WC_POS_DIR . '/wcpos-cron.php >/dev/null';

			$cron_type = get_option( '_pos_cron_type', 'server_cron' );

			$icon48  = ! empty( get_option( '_pos_pwa_icon48' ) ) ? site_url( get_option( '_pos_pwa_icon48' ) ) : WK_WC_POS_API . 'assets/images/48.png';
			$icon96  = ! empty( get_option( '_pos_pwa_icon96' ) ) ? site_url( get_option( '_pos_pwa_icon96' ) ) : WK_WC_POS_API . 'assets/images/96.png';
			$icon144 = ! empty( get_option( '_pos_pwa_icon144' ) ) ? site_url( get_option( '_pos_pwa_icon144' ) ) : WK_WC_POS_API . 'assets/images/144.png';
			$icon196 = ! empty( get_option( '_pos_pwa_icon196' ) ) ? site_url( get_option( '_pos_pwa_icon196' ) ) : WK_WC_POS_API . 'assets/images/196.png'; ?>

			<div id="wrapper">

				<div id="dashboard_right_now" class="formcontainer pos pos-settings">

					<div class="wc-pos-wrapper">

						<div class="wc-pos-container">

							<form method="post" action="options.php">

								<?php settings_fields( 'pos-general-settings-group' ); ?>

								<?php do_settings_sections( 'pos-general-settings-group' ); ?>

								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'General Configurations', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => 'wkwcpos_api_password',
													'value' => get_option( 'wkwcpos_api_password', '' ),
													'label' => esc_html__( 'App Connection Password', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the password for the connection to the API. This can be anything just used to connect our POS mobile app. Make sure to set it blank after use of it.', 'wc_pos' ),
													'type' => 'text',
												)
											);
											?>
											<div class="wc-pos-generate-password-wrapper">
												<button type="button" class="button button-primary"><?php esc_html_e( 'Generate New Password', 'wc_pos' ); ?></button>
											</div>
										</div>

										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_heading_login',
													'value' => ! empty( get_option( '_pos_heading_login' ) ) ? get_option( '_pos_heading_login' ) : '',
													'label' => esc_html__( 'POS Heading Login', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the primary heading on the login page.', 'wc_pos' ),
													'type' => 'text',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_footer_brand_name',
													'value' => ! empty( get_option( '_pos_footer_brand_name' ) ) ? get_option( '_pos_footer_brand_name' ) : '',
													'label' => esc_html__( 'Brand name for footer section', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the brand name on login page in footer section.', 'wc_pos' ),
													'type' => 'text',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_footer_brand_link',
													'value' => ! empty( get_option( '_pos_footer_brand_link' ) ) ? get_option( '_pos_footer_brand_link' ) : '',
													'label' => esc_html__( 'Brand Link for footer section', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the brand name link on login page in footer section.', 'wc_pos' ),
													'type' => 'url',
												)
											);
											?>
										</div>
										<?php do_action( 'wkwcpos_inside_general_configuration', $this->current_page ); ?>

										<div class="options_group wc-pos-log-upload-wraper">
											<strong>
												<?php echo esc_html__( 'Invoice Logo', 'wc_pos' ); ?>
											</strong>
											<div class="wc-pos-log-upload-logo-wraper">
												<div class="wc-pos-log-upload-logo">
													<?php

													$dir = wp_upload_dir();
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
													printf( esc_html__( 'Invoice Upload button is moved to %s', 'wc_pos' ), '<a target="_blank" href="' . esc_url( admin_url( '/admin.php?page=wc-pos-settings&tab=printer-settings' ) ) . '">' . esc_html__( 'Invoice Printer Section', 'wc_pos' ) . '</a>' );
													?>
												</div>
											</div>
										</div>
										<?php do_action( 'wkwcpos_after_manage_general_setting_form_fields' ); ?>
									</div>
								</div>

								<?php do_action( 'wkwcpos_after_general_configuration', $this->current_page ); ?>

								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'POS Panel Configurations', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_inventory_type',
													'value' => ! empty( get_option( '_pos_inventory_type' ) ) ? get_option( '_pos_inventory_type' ) : '',
													'label' => esc_html__( 'Select Inventory Type', 'wc_pos' ),
													'options' => array(
														'centralized_stock' => esc_html__( 'Centralized Stock Inventory', 'wc_pos' ),
														'master_stock'      => esc_html__( 'Master Stock Inventory', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'This is a inventory type which you want for your system.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_product_default_status',
													'value' => ! empty( get_option( '_pos_product_default_status' ) ) ? get_option( '_pos_product_default_status' ) : '',
													'label' => esc_html__( 'Default Product Status for Outlet', 'wc_pos' ),
													'options' => array(
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'By enabling this feature, all new created products will be enabled by default in all outlets', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_enable_zero_price_products',
													'value' => get_option( '_pos_enable_zero_price_products', 'disabled' ),
													'label' => esc_html__( 'Enable zero price products', 'wc_pos' ),
													'options' => array(
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'By enabling this feature, all the zero price products will show on the pos.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_unit_price_feature',
													'value' => ! empty( get_option( '_pos_unit_price_feature' ) ) ? get_option( '_pos_unit_price_feature' ) : '',
													'label' => esc_html__( 'Enable Unit Price Feature', 'wc_pos' ),
													'options' => array(
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'By enabling this feature, product if having weight, will be sold according to its weight in outlets.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_opening_amount_drawer',
													'value' => ! empty( get_option( '_pos_opening_amount_drawer' ) ) ? get_option( '_pos_opening_amount_drawer' ) : 'enabled',
													'label' => esc_html__( 'Opening Amount Drawer Status', 'wc_pos' ),
													'options' => array(
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'By enabling this feature opening amount drawer popup will show to input the opening amout otherwise it set the opening amount is zero (0).', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_invoice_option',
													'value' => ! empty( get_option( '_pos_invoice_option' ) ) ? get_option( '_pos_invoice_option' ) : 'enabled',
													'label' => esc_html__( 'POS Invoice Option', 'wc_pos' ),
													'options' => array(
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'If this feature enabled then posuser get the option to print the invoice on the POS otherwise posuser will not able to print the invoice.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_mails_at_pos_end',
													'value' => ! empty( get_option( '_pos_mails_at_pos_end' ) ) ? get_option( '_pos_mails_at_pos_end' ) : '',
													'label' => esc_html__( 'Enable Mails at POS end', 'wc_pos' ),
													'options' => array(
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'If you disable this option then customers and admin will not receive any mails after placing an order at POS end.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_enable_keyboard_shortcuts',
													'value' => ! empty( get_option( '_pos_enable_keyboard_shortcuts' ) ) ? get_option( '_pos_enable_keyboard_shortcuts' ) : 'enable',
													'label' => esc_html__( 'Enable Keyboard Shortcuts', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enable', 'wc_pos' ),
														'disable' => esc_html__( 'Disable', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'Enable keyboard shortcuts for managing Entire pos via keyaboard', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_logo_to_pos_screen',
													'value' => ! empty( get_option( '_pos_logo_to_pos_screen' ) ) ? get_option( '_pos_logo_to_pos_screen' ) : '',
													'label' => esc_html__( 'Enable POS Logo to POS screen header', 'wc_pos' ),
													'options' => array(
														'disabled' => esc_html__( 'Disabled', 'wc_pos' ),
														'enabled'  => esc_html__( 'Enabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'If you disable this option then POS screen will show only web username.', 'wc_pos' ),
												)
											);
											?>
										</div>

										<div class="options_group">
											<?php

											wkwcpos_select(
												array(
													'id' => '_pos_order_status_permission',
													'value' => get_option( '_pos_order_status_permission', 'enable' ),
													'label' => esc_html__( 'Order status change permission', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disable' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'POS manager can change order status.', 'wc_pos' ),
												)
											);
											?>
										</div>

										<?php do_action( 'pos_manage_general_settings_custom_fields', $this->current_page ); ?>
									</div>
								</div>
								<?php do_action( 'wkwcpos_after_pos_panel_configuration', $this->current_page ); ?>

								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'POS Cron Configurations', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_cron_type',
													'value' => $cron_type,
													'label' => esc_html__( 'Cron Type', 'wc_pos' ),
													'options' => array(
														'server_cron'  => esc_html__( 'Server Cron (Recommended)', 'wc_pos' ),
														'wp_cron' => esc_html__( 'WP Cron', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'Server cron needs to configure by the server and wp cron no needs any configurations, but the wp cron works only when the page loads.', 'wc_pos' ),
												)
											);

											?>
										</div>
										<div class="options_group wc-pos-full-width-input wc-pos-p-0"  >
											<blockquote class="wc-pos-cron-commands" id="wc_pos_server_cron_note" style="display: <?php echo esc_attr( 'server_cron' === $cron_type ? 'block' : 'none' ); ?>;">
												<strong><?php esc_html_e( 'Server cron commands:', 'wc_pos' ); ?></strong>
												<code><?php echo esc_html( $cron_command_wget ); ?></code>
												<code><?php echo esc_html( $cron_command_php ); ?></code>
											</blockquote>
											<blockquote class="wc-pos-cron-commands" id="wc_pos_wp_cron_note" style="display: <?php echo esc_attr( 'wp_cron' === $cron_type ? 'block' : 'none' ); ?>;">
												<strong><?php esc_html_e( 'WP Cron Note:', 'wc_pos' ); ?></strong>
												<code><?php esc_html_e( 'WP Cron relies on page visits, unlike real cron jobs with set schedules. This can miss the tasks on specific time period. Use server cron job to ensure scheduled tasks run on time.', 'wc_pos' ); ?></code>
											</blockquote>
										</div>
										<div class="options_group wc-pos-full-width-input wc-pos-p-0">
											<hr/>
										</div>
										<div class="options_group">
											<?php

											wkwcpos_select(
												array(
													'id' => '_pos_auto_drawer_close',
													'value' => get_option( '_pos_auto_drawer_close', 'enable' ),
													'label' => esc_html__( 'Auto Drawer close', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disable' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'Auto drawer close on selected time.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php

											wkwcpos_select(
												array(
													'id' => '_pos_auto_drawer_time',
													'value' => get_option( '_pos_auto_drawer_time', '' ),
													'options' => get_time_options(
														apply_filters( 'wkwcpos_cron_interval', 15 )
													),
													'label' => esc_html__( 'Drawer time', 'wc_pos' ),
													'desc_tip' => true,
													'custom_attributes' => array( 'step="900"' ),
													'description' => esc_html__( 'Drawer will auto close on that time.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<?php do_action( 'wkwcpos_add_inside_pos_cron_configs', $this->current_page ); ?>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_drawer_close_email',
													'value' => get_option( '_pos_drawer_close_email', 'enable' ),
													'label' => esc_html__( 'Drawer Close Email', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enabled', 'wc_pos' ),
														'disable' => esc_html__( 'Disabled', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'After enabling this, you will receive an email when the drawer is closed.', 'wc_pos' ),
												)
											);
											?>
										</div>
									</div>
								</div>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'Order & Stock Configurations', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_low_stock_warn',
													'value' => ! empty( get_option( '_pos_low_stock_warn' ) ) ? get_option( '_pos_low_stock_warn' ) : '',
													'label' => esc_html__( 'Quantity For Low Stock Warning', 'wc_pos' ),
													'desc_tip' => true,
													'min'  => '1',
													'custom_attributes' => array( 'step=1' ),
													'description' => esc_html__( 'This will be the maximum quantity for products to show the low stock warnings.', 'wc_pos' ),
													'type' => 'number',

												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_define_difference_after_absolute',
													'value' => ! empty( get_option( '_define_difference_after_absolute' ) ) ? get_option( '_define_difference_after_absolute' ) : '5',
													'label' => esc_html__( 'Amount you want to increase after roundoff', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'Amount you want to increase after roundoff in POS payment custom Option.', 'wc_pos' ),
													'type' => 'number',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_auto_sync_offline_orders',
													'value' => ! empty( get_option( '_pos_auto_sync_offline_orders' ) ) ? get_option( '_pos_auto_sync_offline_orders' ) : '',
													'label' => esc_html__( 'Auto Sync Offline Orders', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enable', 'wc_pos' ),
														'disable' => esc_html__( 'Disable', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'Offline orders will sync automatically when you will create any order online', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_load_woo_orders_on_outlet',
													'value' => get_option( '_pos_load_woo_orders_on_outlet', 'disable' ),
													'label' => esc_html__( 'Load WooCommerce Orders', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enable', 'wc_pos' ),
														'disable' => esc_html__( 'Disable', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'By enabling this feature, the woocommerce order will sync on the pos outlets.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_order_id_prefix',
													'value' => get_option( '_pos_order_id_prefix', '' ),
													'label' => esc_html__( 'Order Id Prefix', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'Enter your order id prefix, e.g. #POS_470 Here 470 is order id and POS_ is prefix', 'wc_pos' ),
													'type' => 'text',
												)
											);
											?>

										</div>
										<?php do_action( 'wkwcpos_inside_order_and_stock_configurations', $this->current_page ); ?>
									</div>
								</div>
								<?php do_action( 'wkwcpos_after_order_and_stock_configurations', $this->current_page ); ?>

								<div class="wc-pos-form-block">

									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'Barcode Settings', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">

									<div class="options_group">

									<?php
									wkwcpos_text_input(
										array(
											'id'          => '_pos_barcode_bg_color',
											'value'       => ! empty( get_option( '_pos_barcode_bg_color' ) ) ? get_option( '_pos_barcode_bg_color' ) : '#ffffff',
											'label'       => esc_html__( 'Background Color', 'wc_pos' ),
											'desc_tip'    => true,
											'description' => esc_html__( 'This will be the barcode background color.', 'wc_pos' ),
											'type'        => 'color',
											'custom_attributes' => array( 'list=preset-colors' ),
										)
									);
									$preset_colors = apply_filters( 'wkwcpos_add_custom_color_in_color_box', array( '#FF7F50', '#F08080', '#FFA500', '#FFD700', '#FFFF00', '#00FF00', '#90EE90', '#00FFFF', '#AFEEEE', '#EE82EE', '#FFC0CB', '#FFFFFF' ) );
									?>
									<datalist id="preset-colors" >
									<?php
									foreach ( array_reverse( $preset_colors ) as $color ) {
										?>
											<option><?php echo esc_html( $color ); ?></option>
									<?php } ?>
									</datalist>
									</div>

									<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_barcode_width',
													'value' => ! empty( get_option( '_pos_barcode_width' ) ) ? get_option( '_pos_barcode_width' ) : '0.8',
													'label' => esc_html__( 'Width', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will incrase the barcode width.', 'wc_pos' ),
													'type' => 'range',
													'min'  => '0.5',
													'max'  => '2.0',
													'custom_attributes' => array( 'step=0.1' ),
												)
											);
											?>

										</div>
									<div class="options_group">

											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_barcode_display_title',
													'value' => ! empty( get_option( '_pos_barcode_display_title' ) ) ? get_option( '_pos_barcode_display_title' ) : 'circle',
													'label' => esc_html__( 'Display Title', 'wc_pos' ),
													'options' => array(
														'enable'  => esc_html__( 'Enable', 'wc_pos' ),
														'disable'  => esc_html__( 'Disable', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'Product title will show or hide by this setting.', 'wc_pos' ),
												)
											);
											?>

										</div>

									<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_barcode_height',
													'value' => ! empty( get_option( '_pos_barcode_height' ) ) ? get_option( '_pos_barcode_height' ) : '20',
													'label' => esc_html__( 'Height', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will incrase the barcode width.', 'wc_pos' ),
													'type' => 'range',
													'min'  => '10',
													'max'  => '100',
													'custom_attributes' => array( 'step=1' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_select(
												array(
													'id' => '_pos_barcode_text_position',
													'value' => ! empty( get_option( '_pos_barcode_text_position' ) ) ? get_option( '_pos_barcode_text_position' ) : 'circle',
													'label' => esc_html__( 'Text Position', 'wc_pos' ),
													'options' => array(
														'top'  => esc_html__( 'Top', 'wc_pos' ),
														'bottom'  => esc_html__( 'Bottom', 'wc_pos' ),
													),
													'desc_tip' => true,
													'description' => esc_html__( 'Barcode text will display in top or bottom.', 'wc_pos' ),
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_barcode_text_size',
													'value' => ! empty( get_option( '_pos_barcode_text_size' ) ) ? get_option( '_pos_barcode_text_size' ) : 14,
													'label' => esc_html__( 'Text Size', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'Barcode text size will change the title text & custom text size', 'wc_pos' ),
													'type' => 'range',
													'min'  => 10,
													'max'  => 50,
												)
											);
											?>
										</div>
										<div class="options_group">
										<?php
										wkwcpos_select(
											array(
												'id'       => '_pos_barcode_print_page_preview',
												'value'    => ! empty( get_option( '_pos_barcode_print_page_preview' ) ) ? get_option( '_pos_barcode_print_page_preview' ) : '',
												'label'    => esc_html__( 'Print Preview', 'wc_pos' ),
												'options'  => array(
													'portrait' => esc_html__( 'Portrait', 'wc_pos' ),
													'landscape' => esc_html__( 'Landscape', 'wc_pos' ),
												),
												'desc_tip' => true,
												'description' => esc_html__( 'Barcode Print preview will appear in this page format', 'wc_pos' ),
											)
										);
										?>
									</div>
									<div class="options_group wc-pos-text-size-reflector">
											<span class="wkwc-pos-barcode-reflect" data-barcode-text="<?php echo esc_attr__( 'Barcode demo text', 'wc_pos' ); ?>" data-barcode-value="<?php echo esc_attr__( 'Barcode demo text', 'wc_pos' ); ?>"><svg></svg></span>
										</div>

									<?php do_action( 'wkwcpos_manage_barcode_setting_form_fields', $this->current_page ); ?>
									</div>
								</div>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'Web APP Settings', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_pwa_name',
													'value' => ! empty( get_option( '_pos_pwa_name' ) ) ? get_option( '_pos_pwa_name' ) : '',
													'label' => esc_html__( 'Name', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the name for POS Progressive Web App.', 'wc_pos' ),
													'type' => 'text',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_pwa_shortname',
													'value' => ! empty( get_option( '_pos_pwa_shortname' ) ) ? get_option( '_pos_pwa_shortname' ) : '',
													'label' => esc_html__( 'Short Name', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the short name for POS Progressive Web App.', 'wc_pos' ),
													'type' => 'text',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_pwa_themecolor',
													'value' => ! empty( get_option( '_pos_pwa_themecolor' ) ) ? get_option( '_pos_pwa_themecolor' ) : '',
													'label' => esc_html__( 'Theme Color', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the theme color for POS Progressive Web App.', 'wc_pos' ),
													'type' => 'color',
												)
											);
											?>
										</div>
										<div class="options_group">
											<?php
											wkwcpos_text_input(
												array(
													'id'   => '_pos_pwa_bgcolor',
													'value' => ! empty( get_option( '_pos_pwa_bgcolor' ) ) ? get_option( '_pos_pwa_bgcolor' ) : '',
													'label' => esc_html__( 'Background Color', 'wc_pos' ),
													'desc_tip' => true,
													'description' => esc_html__( 'This will be the background color for POS Progressive Web App.', 'wc_pos' ),
													'type' => 'color',
												)
											);
											?>
										</div>
									<?php do_action( 'wkwcpos_manage_web_app_setting_form_fields', $this->current_page ); ?>
									</div>
								</div>
								<div class="wc-pos-form-block">
									<div class="wc-pos-form-block-header">
										<span><?php esc_html_e( 'Media Settings', 'wc_pos' ); ?></span>
									</div>
									<div class="wc-pos-form-block-body">
										<div class="options_group wc-pos-log-upload-wraper">
											<strong>
												<?php esc_html_e( 'App Icon (48x48)', 'wc_pos' ); ?>
											</strong>
											<div class="wc-pos-log-upload-logo-wraper">
												<div class="wc-pos-log-upload-logo">
													<img src="<?php echo esc_url( $icon48 ); ?>" alt='icon' class="image-url" width="48">
												</div>
												<div class="wc-pos-log-upload-logo-button">
													<input type="hidden" id="pos-pwa-icon48" name="_pos_pwa_icon48" value="<?php echo esc_attr( ! empty( get_option( '_pos_pwa_icon48' ) ) ? get_option( '_pos_pwa_icon48' ) : '' ); ?>" />
													<button data-id="pos-pwa-icon48" class="button-primary icon-uploader" /><?php esc_html_e( 'Upload Icon', 'wc_pos' ); ?></button>
												</div>
											</div>
										</div>
										<div class="options_group wc-pos-log-upload-wraper">
											<strong>
												<?php esc_html_e( 'App Icon (96x96)', 'wc_pos' ); ?>
											</strong>
											<div class="wc-pos-log-upload-logo-wraper">
												<div class="wc-pos-log-upload-logo">
													<img src="<?php echo esc_url( $icon96 ); ?>" alt='icon' class="image-url" width="96">
												</div>
												<div class="wc-pos-log-upload-logo-button">
													<input type="hidden" id="pos-pwa-icon96" name="_pos_pwa_icon96" value="<?php echo esc_attr( ! empty( get_option( '_pos_pwa_icon96' ) ) ? get_option( '_pos_pwa_icon96' ) : '' ); ?>" />
													<button data-id="pos-pwa-icon96" class="button-primary icon-uploader" /><?php esc_html_e( 'Upload Icon', 'wc_pos' ); ?></button>
												</div>
											</div>
										</div>
										<div class="options_group wc-pos-log-upload-wraper">
											<strong>
												<?php esc_html_e( 'App Icon (144x144)', 'wc_pos' ); ?>
											</strong>
											<div class="wc-pos-log-upload-logo-wraper">
												<div class="wc-pos-log-upload-logo">
													<img src="<?php echo esc_url( $icon144 ); ?>" alt='icon' class="image-url" width="144">
												</div>
												<div class="wc-pos-log-upload-logo-button">
													<input type="hidden" id="pos-pwa-icon144" name="_pos_pwa_icon144" value="<?php echo esc_attr( ! empty( get_option( '_pos_pwa_icon144' ) ) ? get_option( '_pos_pwa_icon144' ) : '' ); ?>" />
													<button data-id="pos-pwa-icon144" class="button-primary icon-uploader" /><?php esc_html_e( 'Upload Icon', 'wc_pos' ); ?></button>
												</div>
											</div>
										</div>
										<div class="options_group wc-pos-log-upload-wraper">
											<strong>
												<?php echo esc_html__( 'App Icon (196x196)', 'wc_pos' ); ?>
											</strong>
											<div class="wc-pos-log-upload-logo-wraper">
												<div class="wc-pos-log-upload-logo">
													<img src="<?php echo esc_url( $icon196 ); ?>" alt='icon' class="image-url" width="196">
												</div>
												<div class="wc-pos-log-upload-logo-button">
													<input type="hidden" id="pos-pwa-icon196" name="_pos_pwa_icon196" value="<?php echo esc_attr( ! empty( get_option( '_pos_pwa_icon196' ) ) ? get_option( '_pos_pwa_icon196' ) : '' ); ?>" />
													<button data-id="pos-pwa-icon196" class="button-primary icon-uploader" /><?php esc_html_e( 'Upload Icon', 'wc_pos' ); ?></button>
												</div>
											</div>
										</div>
											<?php do_action( 'wkwcpos_manage_media_setting_form_fields', $this->current_page ); ?>
									</div>
								</div>
								<div class="wc-pos-form-block-footer">
									<button type="submit" class="button-primary"><?php echo esc_html__( 'Save Configurations', 'wc_pos' ); ?></button>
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
