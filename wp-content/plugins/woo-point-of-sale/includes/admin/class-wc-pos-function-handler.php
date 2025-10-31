<?php
/**
 * This file handles all admin end action callbacks.
 *
 * @package WooCommerce Point of Sale
 * @version 4.1.0
 */

namespace WKWC_POS\Includes\Admin;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes;
use WKWC_POS\Templates\Admin;
use WKWC_POS\Helper\Order\WC_Pos_Orders_Helper;
use WKWC_POS\Helper\Server;
use WKWC_POS\Helper\Env;

if ( ! class_exists( 'WC_Pos_Function_Handler' ) ) {

	/**
	 * Pos function handler class extend Admin setting interface
	 */
	class WC_Pos_Function_Handler implements Util\Admin_Settings_Interface {
		/**
		 * WordPress database object.
		 *
		 * @var object $db Database object.
		 */
		protected $db = '';

		/**
		 * Order helper class object.
		 *
		 * @var WC_Pos_Orders_Helper $order_helper Order helper class object.
		 */
		protected $order_helper = null;

		/**
		 * Node server helper class instance.
		 *
		 * @var object $server_helper Server helper class.
		 */
		private $server_helper = null;

		/**
		 * Env class instance.
		 *
		 * @var object $env WKWWC_Pos_Env_Helper class.
		 */
		private $env = null;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {

			global $wpdb;

			$this->db = $wpdb;

			$this->order_helper  = ! empty( $this->order_helper ) ? $this->order_helper : new WC_Pos_Orders_Helper();
			$this->server_helper = Server\WC_Pos_Server_Helper::get_instance();

			$this->env = Env\WC_Pos_Env_Helper::get_instance();
		}

		/**
		 * Add settings for demo admin.
		 *
		 * @param array $settings_hooks Setting hooks for demo admin.
		 *
		 * @return array $settings_hooks Setting hooks for demo admin.
		 */
		public function wk_wc_pos_add_settings_for_demo_admin( $settings_hooks ) {

			array_push(
				$settings_hooks,
				'option_page_capability_pos-general-settings-group',
				'option_page_capability_pos-settings-group',
				'option_page_capability_pos-printer-settings-group',
				'option_page_capability_pos-appearance-settings-group',
				'option_page_capability_pos-endpoint-settings-group'
			);

			return $settings_hooks;
		}

		/**
		 * Add pos default customer.
		 *
		 * @param array  $actions User actions like edit, delete , set default customer etc.
		 * @param object $user_obj User data.
		 *
		 * @return array $actions User actions like edit, delete , set default customer etc.
		 */
		public function wkwcpos_add_default_customer( $actions, $user_obj ) {
			$user_id = filter_input( INPUT_GET, 'wkpos_set_default_customer', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $user_id ) ) {
				$this->set_default_customer( $user_id );
			}
			$link = admin_url( 'users.php?wkpos_set_default_customer=' . $user_obj->ID );
			if ( in_array( 'customer', $user_obj->roles, true ) ) {
				$actions['wkpos_default_customer'] = '<a href="' . esc_url( $link ) . '">' . esc_html__( 'Set Pos Default Customer', 'wc_pos' ) . '</a>';
			}
			return $actions;
		}

		/**
		 * Set default customer function.
		 *
		 * @param int $user_id User id.
		 */
		public function set_default_customer( $user_id ) {
			$args                 = array(
				'meta_key'   => 'deault_customer_pos',
				'meta_value' => '1',
			);
			$pos_default_customer = get_users( $args );

			if ( ! empty( $pos_default_customer ) ) {
				foreach ( $pos_default_customer as $default_customer ) {
					$default_customer_id = $default_customer->ID;
					delete_user_meta( $default_customer_id, 'deault_customer_pos', '1' );
					update_user_meta( $user_id, 'deault_customer_pos', '1' );
				}
			} else {
				update_user_meta( $user_id, 'deault_customer_pos', '1' );
			}

			wp_safe_redirect( admin_url( 'admin.php?page=wc-pos-settings&tab=customer-settings' ) );
			exit;
		}

		/**
		 * Start setup wizard.
		 */
		public function wkwcpos_start_setup_wizard() {
			// Setup/welcome.
			$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$capability = 'manage_pos';
			if ( is_multisite() ) {
				// Loop through all sites
				$sites = get_sites( array( 'fields' => 'ids' ) );
				foreach ( $sites as $site_id ) {
					switch_to_blog( $site_id );

					// Add capability to administrators of this site
					$admins = get_users( array( 'role' => 'administrator' ) );
					foreach ( $admins as $admin ) {
						if ( ! $admin->has_cap( $capability ) ) {
							$admin->add_cap( $capability );
						}
					}

					restore_current_blog();
				}

				// Add capability to superadmins globally
				$superadmins = get_super_admins(); // returns usernames
				foreach ( $superadmins as $username ) {
					$user = get_user_by( 'login', $username );
					if ( $user && ! $user->has_cap( $capability ) ) {
						$user->add_cap( $capability );
					}
				}
			} else {
				// Single site
				$admins = get_users( array( 'role' => 'administrator' ) );
				foreach ( $admins as $admin ) {
					if ( ! $admin->has_cap( $capability ) ) {
						$admin->add_cap( $capability );
					}
				}
			}
			if ( ! empty( $page ) && 'wkwcpos-setup' === $page ) {
				new Includes\Admin\WKWCPOS_Setup_Wizard();
			}
		}

		/**
		 * Grant 'manage_pos' capability to new admins/superadmins on user creation.
		 *
		 * @param int $user_id The ID of the newly created user.
		 */
		public function wkwcpos_grant_manage_pos_new_admin($user_id) {
			$user = get_userdata( $user_id );

			if ( in_array( 'administrator', (array) $user->roles, true ) || ( is_multisite() && is_super_admin( $user_id ) ) ) {
				$user->add_cap( 'manage_pos' );
			}
		}

		public function wkwcpos_create_tables_for_new_blog($blog_id, $user_id, $domain, $path, $site_id, $meta) {
			switch_to_blog( $blog_id );

			// Initialize WooCommerce Action Scheduler tables
			if ( class_exists( 'ActionScheduler_StoreSchema' ) ) {
				$store_schema = new \ActionScheduler_StoreSchema();
				$store_schema->register_tables( true ); // true = force create
			}

			require_once plugin_dir_path( __FILE__ ) . 'includes/install.php';
			// Call the same table creation function
			$instance = new Includes\WK_WC_POS_Install_Schema(); // replace with your class that has wk_wc_pos_create_tables()
			$instance->wk_wc_pos_create_tables();

			restore_current_blog();
		}

		public function wkwcpos_create_tables_for_init_site($new_site) {
			$blog_id = $new_site->blog_id;
			switch_to_blog( $blog_id );

			// Initialize WooCommerce Action Scheduler tables
			if ( class_exists( 'ActionScheduler_StoreSchema' ) ) {
				$store_schema = new \ActionScheduler_StoreSchema();
				$store_schema->register_tables( true ); // true = force create
			}
			require_once WK_WC_POS_PLUGIN_FILE . 'includes/install.php';
			// Call the same table creation function
			$instance = new Includes\WK_WC_POS_Install_Schema(); // replace with your class that has wk_wc_pos_create_tables()
			$instance->wk_wc_pos_create_tables();

			restore_current_blog();
		}

		/**
		 * Add dashboard menu.
		 */
		public function wk_wc_pos_add_dashboard_menu() {
			new Menu\WC_Pos_Admin_Menu_Template();
		}

		/**
		 * POS general settings.
		 */
		public function wk_wc_pos_general_settings() {

			new Admin\Settings\WC_Pos_General_Settings();
		}

		/**
		 * POS admin screen ids.
		 *
		 * @param array $screen_id Screen id.
		 *
		 * @return array $screen_id Screen id.
		 */
		public function add_pos_screen_ids( $screen_id ) {
			$arr = 'point-of-sale_page_wc-pos-settings';

			array_push( $screen_id, $arr, 'toplevel_page_pos-system', 'toplevel_page_wkwcpos-setup', 'point-of-sale_page_pos-outlets', 'point-of-sale_page_wc-add-pos-user', 'point-of-sale_page_wc-pos-invoice-templates', 'point-of-sale_page_pos-drawer' );

			return $screen_id;
		}

		/**
		 * POS customer settings.
		 */
		public function wk_wc_pos_customer_settings() {
			new Admin\Settings\WC_Pos_Customer_Settings();
		}

		/**
		 * POS printer settings.
		 */
		public function wk_wc_pos_printer_settings() {
			new Admin\Settings\WC_Pos_Printer_Settings();
		}

		/**
		 * POS appearance settings.
		 */
		public function wk_wc_pos_appearance_settings() {
			new Admin\Settings\WC_Pos_Appearance();
		}

		/**
		 * POS endpoint settings.
		 */
		public function wk_wc_pos_endpoint_settings() {
			new Admin\Settings\WC_Pos_Endpoint_Settings();
		}

		/**
		 * POS payment settings.
		 */
		public function wk_wc_pos_payment_settings() {
			$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			do_action( 'wkwcpos_perfom_action_on_payment_page', $this );
			if ( isset( $action ) && ( 'add' === $action || 'edit' === $action ) ) {
				new Admin\Settings\WC_Pos_Manage_Payment();
			} else {
				new Admin\Settings\WC_Pos_Payment_List();
			}
		}

		/**
		 * POS outlet mass assign master stock.
		 */
		public function wk_wc_pos_outlet_mass_assign_master_stock() {
			new Admin\Settings\WC_Pos_Mass_Assign_Product_Master_Stock_Settings();
		}

		/**
		 * POS outlet general settings.
		 */
		public function wk_wc_pos_outlet_general_settings() {
			new Admin\Outlet\WC_Pos_Add_Outlet();
		}

		/**
		 * Save pos user.
		 *
		 * @param array $post Posted data.
		 */
		public function wk_wc_save_pos_user( $post ) {
			new Includes\Admin\User\WC_Pos_Manage_User( $post );
		}

		/**
		 * Save pos outlet.
		 *
		 * @param array $post Posted data.
		 */
		public function wk_wc_save_pos_outlet( $post ) {
			new Includes\Admin\Outlet\WC_Pos_Manage_Outlet( $post );
		}

		/**
		 * Update POS master stock while changing the status from admin end.
		 *
		 * @param int   $post_id  Post/Order id.
		 * @param array $post Post/Order array.
		 * @param bool  $update Is update.
		 */
		public function wk_wc_pos_update_stock( $post_id, $post, $update ) {

			$decrease_status     = array( 'wc-cancelled', 'wc-pending' );
			$increase_status     = array( 'wc-processing', 'wc-on-hold', 'wc-completed', 'wc-refunded' );
			$update_stock_status = array(
				'decrease_status' => $decrease_status,
				'increase_status' => $increase_status,
			);
			$update_stock_status = apply_filters( 'wkwcpos_modify_update_stock_status_list', $update_stock_status, $post_id, $post, $update );
			$decrease_status     = $update_stock_status['decrease_status'];
			$increase_status     = $update_stock_status['increase_status'];
			$post_type           = filter_input( INPUT_POST, 'post_type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$post_status         = filter_input( INPUT_POST, 'post_status', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order_status        = filter_input( INPUT_POST, 'order_status', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( 'shop_order' === $post_type ) {
				$current_post_status  = isset( $post_status ) ? sanitize_text_field( $post_status ) : '';
				$selected_post_status = isset( $order_status ) ? sanitize_text_field( $order_status ) : '';
				if ( ! empty( $current_post_status ) && ! empty( $selected_post_status ) ) {
					if ( in_array( $current_post_status, $decrease_status, true ) ) {
						if ( in_array( $selected_post_status, $increase_status, true ) ) {
							$this->wkwcpos_order_stock_restore( $post_id, 'decrease' );
						}
					} elseif ( in_array( $current_post_status, $increase_status, true ) ) {
						if ( in_array( $selected_post_status, $decrease_status, true ) ) {
							$this->wkwcpos_order_stock_restore( $post_id, 'increase' );
						}
					}
				}
			}
		}

		/**
		 * Prevent woocommerce stock update for pos master stock.
		 *
		 * @param bool   $status Status to prevent woocommerce to update stock.
		 * @param object $order Wc order object.
		 *
		 * @return bool $status Status to prevent woocommerce to update stock.
		 */
		public function wk_wc_pos_prevent_woo_update_stock( $status, $order ) {
			$main_outlet = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_outlet', $order );
			if ( ! empty( $main_outlet ) ) {
				$status = false;
			}
			return $status;
		}

		/**
		 * Restore/Update master stock.
		 *
		 * @param int    $order_id Order id.
		 * @param string $increment_type Increment type ( increase/decrease ).
		 */
		public function wkwcpos_order_stock_restore( $order_id, $increment_type = '' ) {

			$order = wc_get_order( $order_id );

			$main_outlet = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_outlet', $order );

			if ( ! empty( $main_outlet ) && ! empty( $order ) ) {
				$table_name = $this->db->prefix . 'woocommerce_pos_outlet_product_map';

				foreach ( $order->get_items() as $item ) {
					$product_id = $item->get_product_id();

					$product_quantity = $item->get_quantity();

					$product = wc_get_product( $product_id );

					if ( 'simple' === $product->get_type() ) {
						$pos_stock    = $this->db->get_var( $this->db->prepare( "SELECT pos_stock FROM $table_name WHERE product_id = %s AND outlet_id = %s", $product_id, $main_outlet ) );
						$master_stock = get_post_meta( $product_id, '_pos_master_stock', true );
						if ( '' !== $pos_stock ) {
							if ( 'decrease' === $increment_type ) {
								$pos_stock    = intval( $pos_stock ) - intval( $product_quantity );
								$master_stock = $master_stock - $product_quantity;
							} else {
								$pos_stock    = intval( $pos_stock ) + intval( $product_quantity );
								$master_stock = $master_stock + $product_quantity;
							}
							update_post_meta( $product_id, '_pos_master_stock', $master_stock );
							$pos_stock = $this->db->get_results( "UPDATE $table_name SET pos_stock = $pos_stock WHERE product_id = $product_id AND outlet_id = $main_outlet" );
						}
					} elseif ( 'variable' === $product->get_type() ) {
						$product_variation_id = $item->get_variation_id();
						$pos_stock            = $this->db->get_var( $this->db->prepare( "SELECT pos_stock FROM $table_name WHERE product_id = %s AND outlet_id = %s", $product_variation_id, $main_outlet ) );
						$master_stock         = get_post_meta( $product_variation_id, '_pos_variation_master_stock', true );
						if ( '' !== $pos_stock ) {
							if ( 'decrease' === $increment_type ) {
								$pos_stock    = intval( $pos_stock ) - intval( $product_quantity );
								$master_stock = $master_stock - $product_quantity;
							} else {
								$pos_stock    = intval( $pos_stock ) + intval( $product_quantity );
								$master_stock = $master_stock + $product_quantity;
							}
							update_post_meta( $product_variation_id, '_pos_variation_master_stock', $master_stock );
							$pos_stock = $this->db->get_results( "UPDATE $table_name SET pos_stock = $pos_stock WHERE product_id = $product_variation_id AND outlet_id = $main_outlet" );
						}
					}
				}
			}
		}

		/**
		 * Manage pos outlet products settings.
		 */
		public function wk_wc_pos_outlet_mgproducts_settings() {
			$page      = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab       = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet_id = filter_input( INPUT_GET, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( isset( $page ) && 'pos-outlets' === $page && isset( $tab ) && 'manage-products' === $tab && isset( $outlet_id ) && ! empty( $outlet_id ) ) {
				$table_name = $this->db->prefix . 'woocommerce_pos_outlets';
				$outlet_id  = esc_attr( $outlet_id );
				$res_pos    = $this->db->get_results( $this->db->prepare( "SELECT * from $table_name WHERE id=%d", $outlet_id ) );
				if ( $res_pos ) {
					new Admin\Outlet\WC_Pos_Outlet_Product_List();
				} else {
					?>
					<div class='notice notice-error is-dismissible'>
						<p><?php esc_html_e( 'No Such Outlet found.', 'wc_pos' ); ?></p>
					</div>
					<?php
				}
			}
		}

		/**
		 * POS register settings.
		 */
		public function wk_wc_pos_register_settings() {
			$settings                                   = array();
			$settings['pos-general-settings-group']     = array(
				// General settings.
				'wkwcpos_api_password',
				'_pos_heading_login',
				'_pos_footer_brand_link',
				'_pos_footer_brand_name',
				'_pos_popular_product_count',
				'_pos_low_stock_warn',
				'_define_difference_after_absolute',
				'_pos_logo_to_pos_screen',
				'_pos_barcode_print_page_preview',
				'_pos_auto_sync_offline_orders',
				'_pos_load_woo_orders_on_outlet',
				'_pos_order_id_prefix',
				'_pos_enable_keyboard_shortcuts',
				'_pos_invoice_logo',
				'_pos_inventory_type',
				'_pos_product_default_status',
				'_pos_enable_zero_price_products',
				'_pos_unit_price_feature',
				'_pos_opening_amount_drawer',
				'_pos_invoice_option',
				'_pos_mails_at_pos_end',
				'_pos_order_status_permission',
				'_pos_auto_drawer_close',
				'_pos_drawer_close_email',
				'_pos_auto_drawer_time',
				'_pos_cron_type',
				// PWA settings.
				'_pos_pwa_name',
				'_pos_pwa_shortname',
				'_pos_pwa_themecolor',
				'_pos_pwa_bgcolor',
				'_pos_pwa_icon48',
				'_pos_pwa_icon96',
				'_pos_pwa_icon144',
				'_pos_pwa_icon196',
				// Barcode settings.
				'_pos_barcode_width',
				'_pos_barcode_height',
				'_pos_barcode_bg_color',
				'_pos_barcode_display_title',
				'_pos_barcode_text_position',
				'_pos_barcode_text_size',
			);
			$settings['pos-code-settings-group']        = array(
				'_wc_pos_css_code',
				'_wc_pos_js_code',
			);
			$settings['pos-appearance-settings-group']  = array(
				'_pos_theme_mode',
				'_pos_primary_color',
				'_pos_secondary_color',
				'_pos_primary_light_color',
				'_pos_category_listing_mode',
				'_pos_color_schemes',
				'_pos_product_image_view',
				'_pos_payment_method_listing',
			);
			$settings['pos-printer-settings-group']     = array(
				'_pos_printer_type',
				'_pos_invoice_logo',
			);
			$settings['pos-node-server-settings-group'] = array(
				'_pos_node_server_address',
				'_pos_node_server_port',
				'_pos_node_server_https_status',
				'_pos_node_server_timeout',
				'_pos_node_server_ssl_cert_key',
				'_pos_node_server_ssl_private_key',
			);

			$settings = apply_filters( 'wkwcpos_modify_register_setting', $settings );

			if ( ! empty( $settings ) ) {
				foreach ( $settings as $setting_group => $setting ) {
					if ( ! empty( $setting ) ) {
						foreach ( $setting as $setting_name ) {
							if ( method_exists( $this, 'wkwcpos' . $setting_name ) ) {
								register_setting( $setting_group, $setting_name, array( $this, 'wkwcpos' . $setting_name ) );
							} else {
								register_setting( $setting_group, $setting_name );
							}
						}
					}
				}
			}

			register_setting( 'pos-endpoint-settings-group', '_pos_endpoint_name', array( $this, 'pos_endpoint_name_validator' ) );

			do_action( 'wkwcpos_save_endpoint_settings', 'pos-endpoint-settings-group' );
			do_action( 'wkwcpos_save_printer_settings', 'pos-printer-settings-group' );
			do_action( 'wkwcpos_save_general_settings', 'pos-general-settings-group' );
			do_action( 'wkwcpos_save_barcode_settings', 'pos-barcode-settings-group' );
			do_action( 'wkwcpos_save_appearance_settings', 'pos-appearance-settings-group' );
		}

		/**
		 * Server Port validator.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function wkwcpos_pos_node_server_port( $data ) {
			$error    = false;
			$err_data = array();
			switch ( true ) {
				case ! $this->env->check_function_exist( 'putenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, putenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case ! $this->env->check_function_exist( 'getenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, getenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case empty( $data ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						esc_html__( 'Fields cannot be empty', 'wc_pos' ),
						'error',
					);
					break;
				case (int) $data < 1000 || (int) $data > 9999:
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						esc_html__( 'Wrong Port Inserted', 'wc_pos' ),
						'error',
					);
					break;
				case ! is_numeric( $data ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						esc_html__( 'False Port detected', 'wc_pos' ),
						'error',
					);
					break;

				default:
					break;
			}
			if ( ! $error ) {
				return sanitize_text_field( (int) $data );
			} else {
				call_user_func_array( 'add_settings_error', $err_data );
			}
		}

		/**
		 * Server Address validator.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function wkwcpos_pos_node_server_address( $data ) {
			$error    = false;
			$err_data = array();
			switch ( true ) {
				case ! $this->env->check_function_exist( 'putenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, putenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case ! $this->env->check_function_exist( 'getenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, getenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				default:
					break;
			}
			if ( ! $error ) {
				return sanitize_text_field( $data );
			} else {
				call_user_func_array( 'add_settings_error', $err_data );
			}
		}

		/**
		 * Server Status validator.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function wkwcpos_pos_node_server_https_status( $data ) {
			$error    = false;
			$err_data = array();
			switch ( true ) {
				case ! $this->env->check_function_exist( 'putenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, putenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case ! $this->env->check_function_exist( 'getenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, getenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				default:
					break;
			}
			if ( ! $error ) {
				return sanitize_text_field( $data );
			} else {
				call_user_func_array( 'add_settings_error', $err_data );
			}
		}

		/**
		 * Server Timeout validator.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function wkwcpos_pos_node_server_timeout( $data ) {
			$error    = false;
			$err_data = array();
			switch ( true ) {
				case ! $this->env->check_function_exist( 'putenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, putenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case ! $this->env->check_function_exist( 'getenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, getenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				default:
					break;
			}
			if ( ! $error ) {
				return sanitize_text_field( (int) $data );
			} else {
				call_user_func_array( 'add_settings_error', $err_data );
			}
		}

		/**
		 * Server Certificate Keys validator.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function wkwcpos_pos_node_server_ssl_cert_key( $data ) {
			$error    = false;
			$err_data = array();
			switch ( true ) {
				case ! $this->env->check_function_exist( 'putenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, putenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case ! $this->env->check_function_exist( 'getenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, getenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				default:
					break;
			}
			if ( ! $error ) {
				return $data;
			} else {
				call_user_func_array( 'add_settings_error', $err_data );
			}
		}

		/**
		 * Server Private Keys validator.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function wkwcpos_pos_node_server_ssl_private_key( $data ) {
			$error    = false;
			$err_data = array();
			switch ( true ) {
				case ! $this->env->check_function_exist( 'putenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, putenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				case ! $this->env->check_function_exist( 'getenv' ):
					$error    = true;
					$err_data = array(
						'requiredTextFieldEmpty',
						'empty',
						sprintf( '%s ' . esc_html__( 'can not update, getenv is disable in php.ini', 'wc_pos' ), $data ),
						'error',
					);
					break;
				default:
					break;
			}
			if ( ! $error ) {
				return $data;
			} else {
				call_user_func_array( 'add_settings_error', $err_data );
			}
		}

		/**
		 * End point validator name.
		 *
		 * @param string $data End point.
		 *
		 * @return string|Error $data End point.
		 */
		public function pos_endpoint_name_validator( $data ) {

			if ( empty( $data ) ) {
				add_settings_error(
					'requiredTextFieldEmpty',
					'empty',
					esc_html__( 'Fields cannot be empty', 'wc_pos' ),
					'error'
				);
			} else {
				return sanitize_text_field( $data );
			}
		}

		/**
		 *  Custom field to bulk product edit.
		 */
		public function wk_wc_pos_custom_field_product_bulk_edit() {
			?>
			<div class="inline-edit-group">
				<label class="alignleft">
					<span class="title"><?php esc_html_e( 'Master Stock', 'wc_pos' ); ?></span>
					<span class="input-text-wrap">
						<select class="change_t_dostawy change_to" name="change_t_dostawy">
							<?php
							$options = array(
								''  => esc_html__( '— No change —', 'wc_pos' ),
								'1' => esc_html__( 'Change to:', 'wc_pos' ),
							);
							foreach ( $options as $key => $value ) {
								echo '<option value="' . esc_attr( $key ) . '">' . esc_html( $value ) . '</option>';
							}
							?>
						</select>
					</span>
				</label>
				<label class="change-input">
					<input type="number" name="_pos_master_stock" class="text t_dostawy" min='0' placeholder="<?php esc_attr_e( 'Enter master stock', 'wc_pos' ); ?>" value="" />
				</label>
			</div>
			<?php
		}

		/**
		 * Save custom field data while bulk product editing.
		 *
		 * @param object $product Product object.
		 */
		public function wk_wc_pos_save_custom_field_product_bulk_edit( $product ) {
			if ( ! empty( $product ) && $product->is_type( 'simple' ) ) {
				$master_stock = filter_input( INPUT_GET, '_pos_master_stock', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				$product_id   = method_exists( $product, 'get_id' ) ? $product->get_id() : $product->id;

				if ( isset( $master_stock ) ) {
					update_post_meta( $product_id, '_pos_master_stock', intval( $master_stock ) );
				}
			}
		}

		/**
		 * Variation settings field.
		 *
		 * @param int    $loop Loop value.
		 * @param object $variation_data Variation data.
		 * @param object $variation Variation data.
		 */
		public function wk_wc_pos_variation_settings_fields( $loop, $variation_data, $variation ) {
			// Number Field.
			woocommerce_wp_text_input(
				array(
					'id'                => '_pos_variation_master_stock[' . $variation->ID . ']',
					'label'             => esc_html__( 'POS Variation Master Stock', 'wc_pos' ),
					'desc_tip'          => 'true',
					'description'       => esc_html__( 'POS Enter the master stock for variation.', 'wc_pos' ),
					'value'             => get_post_meta( $variation->ID, '_pos_variation_master_stock', true ),
					'custom_attributes' => array(
						'step' => 'any',
						'min'  => '0',
					),
				)
			);
		}

		/**
		 * Save variation settings field.
		 *
		 * Return void.
		 */
		public function wk_wc_pos_save_variation_settings_fields() {
			$variable_post_id          = filter_input( INPUT_POST, 'variable_post_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
			$variable_post_id_data_arr = filter_input( INPUT_POST, '_pos_variation_master_stock', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );

			$pos_variation_master_stock = ! empty( $variable_post_id_data_arr ) ? array_map( 'sanitize_text_field', $variable_post_id_data_arr ) : array();
			$table_name                 = $this->db->prefix . 'woocommerce_pos_outlet_product_map';
			// manage master stock when product main stock is updated.
			if ( ! empty( $variable_post_id ) ) {
				foreach ( $variable_post_id as $value ) {
					$total_stock = $this->db->get_results( $this->db->prepare( "SELECT pos_stock FROM $table_name WHERE product_id = '%d'", $value ) );

					$total_stock = wp_list_pluck( $total_stock, 'pos_stock' );

					$total_stock = array_sum( $total_stock );

					$master_stock           = ! empty( $pos_variation_master_stock[ $value ] ) ? intval( $pos_variation_master_stock[ $value ] ) : 0;
					$remaining_master_stock = $master_stock - $total_stock;

					if ( $remaining_master_stock >= 0 ) {
						update_post_meta( $value, '_pos_variation_master_stock', $master_stock );
					} else {
						update_post_meta( $value, '_pos_variation_master_stock', ( $total_stock ) );
					}
				}
			}
		}

		/**
		 * POS master stock field for simple products.
		 */
		public function wk_wc_pos_simple_woo_custom_fields() {
			global $post_id;
			$product = wc_get_product( $post_id );
			if ( ! empty( $product ) && $product->is_type( 'simple' ) ) {
				// Number Field.
				woocommerce_wp_text_input(
					array(
						'id'                => '_pos_master_stock',
						'label'             => esc_html__( 'POS Master Stock', 'wc_pos' ),
						'desc_tip'          => 'true',
						'description'       => esc_html__( 'POS Enter the master stock for product.', 'wc_pos' ),
						'value'             => get_post_meta( $post_id, '_pos_master_stock', true ),
						'custom_attributes' => array(
							'step' => 'any',
							'min'  => '0',
						),
					)
				);
			}
		}

		/**
		 * Update pos master stock quantity from order.
		 *
		 * @param int $order_id Order id.
		 */
		public function wk_wc_pos_send_order_to_mypage( $order_id ) {
			$order     = wc_get_order( $order_id );
			$pos_order = wkwc_get_order_meta( $order_id, '_wk_wc_pos_outlet', $order );
			if ( ! $pos_order ) {
				$items = $order->get_items();
				if ( ! empty( $items ) ) {
					foreach ( $items as $value ) {
						if ( $value->get_variation_id() ) {
							$item_id              = $value->get_variation_id();
							$item_master_stock    = get_post_meta( $item_id, '_pos_variation_master_stock', true );
							$sold_quantity        = $value->get_quantity();
							$updated_master_stock = ( $item_master_stock >= $sold_quantity ) ? ( $item_master_stock - $sold_quantity ) : $item_master_stock;
							update_post_meta( $item_id, '_pos_variation_master_stock', $updated_master_stock );
						} else {
							$item_id              = $value->get_product_id();
							$item_master_stock    = get_post_meta( $item_id, '_pos_master_stock', true );
							$sold_quantity        = $value->get_quantity();
							$updated_master_stock = ( $item_master_stock >= $sold_quantity ) ? ( $item_master_stock - $sold_quantity ) : $item_master_stock;
							update_post_meta( $item_id, '_pos_master_stock', $updated_master_stock );
						}
					}
				}
			}
		}

		/**
		 * Manage product master stock.
		 *
		 * @param int $post_id Post id.
		 */
		public function wk_wc_pos_manage_product_master_stock( $post_id ) {
			$table_name       = $this->db->prefix . 'woocommerce_pos_outlet_product_map';
			$product_type     = filter_input( INPUT_POST, 'product-type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_master_stock = filter_input( INPUT_POST, '_pos_master_stock', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $product_type ) && 'simple' === $product_type ) {
				$total_stock = $this->db->get_results( $this->db->prepare( "SELECT pos_stock FROM $table_name WHERE product_id = '%d'", $post_id ) );
				$total_stock = wp_list_pluck( $total_stock, 'pos_stock' );
				$total_stock = array_sum( $total_stock );

				$pos_master_stock = ! empty( $pos_master_stock ) ? intval( $pos_master_stock ) : 0;

				$master_stock           = $pos_master_stock;
				$remaining_master_stock = $master_stock - $total_stock;
				if ( $remaining_master_stock >= 0 ) {
					update_post_meta( $post_id, '_pos_master_stock', $master_stock );
				} else {
					update_post_meta( $post_id, '_pos_master_stock', ( $total_stock ) );
				}
			}
		}

		/**
		 * Enable product in outlet.
		 *
		 * @param int $post_id Post id.
		 */
		public function wkwcpos_enable_product_in_outlet( $post_id ) {
			if ( 'enabled' === get_option( '_pos_product_default_status', 'enabled' ) ) {
				$outlets = $this->db->get_results( "SELECT id FROM {$this->db->prefix}woocommerce_pos_outlets", ARRAY_A );
				if ( ! empty( $outlets ) ) {
					$product_obj = wc_get_product( $post_id );
					if ( ! empty( $product_obj ) && is_object( $product_obj ) ) {
						foreach ( $outlets as $key => $outlet ) {
							$entry_exists = $this->db->get_var( $this->db->prepare( "SELECT id FROM {$this->db->prefix}woocommerce_pos_outlet_product_map WHERE outlet_id=%d AND product_id=%d", $outlet['id'], $post_id ) );

							if ( ! empty( $entry_exists ) && 'variable' === $product_obj->get_type() ) {
								$this->db->update(
									$this->db->prefix . 'woocommerce_pos_outlet_product_map',
									array(
										'pos_stock'  => 1000000,
										'pos_status' => 'enabled',
									),
									array(
										'product_id' => $post_id,
										'outlet_id'  => $outlet['id'],
									)
								);
							}
							if ( empty( $entry_exists ) ) {
								if ( 'variable' === $product_obj->get_type() ) {
									$this->db->insert(
										$this->db->prefix . 'woocommerce_pos_outlet_product_map',
										array(
											'outlet_id'  => $outlet['id'],
											'product_id' => $post_id,
											'pos_status' => 'enabled',
											'pos_stock'  => 1000000,
										),
										array( '%d', '%d', '%s', '%d' )
									);
								} else {
									$this->db->insert(
										$this->db->prefix . 'woocommerce_pos_outlet_product_map',
										array(
											'outlet_id'  => $outlet['id'],
											'product_id' => $post_id,
											'pos_status' => 'enabled',
											'pos_stock'  => 0,
										),
										array( '%d', '%d', '%s', '%d' )
									);
								}
							}
						}
					}
				}
			}
		}

		/**
		 * Add pos login in admin bar menu.
		 *
		 * @param object $wp_admin_bar WordPress admin bar object.
		 */
		public function wk_wc_pos_admin_bar_menus( $wp_admin_bar ) {
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			if ( ! is_admin() || ! is_user_logged_in() ) {
				return;
			}
			// Show only when the user is a member of this site, or they're a super admin.
			if ( ! is_user_member_of_blog() && ! is_super_admin() ) {
				return;
			}
			// Don't display when shop page is the same of the page on front.
			if ( get_option( 'page_on_front' ) === wc_get_page_id( $pos_endpoint ) ) {
				return;
			}
			$data = apply_filters(
				'wkwcpos_manage_admin_bar_menu',
				array(
					'parent' => 'site-name',
					'id'     => 'view-pos',
					'title'  => esc_html__( 'Visit POS', 'wc_pos' ),
					'href'   => wp_logout_url( site_url( $pos_endpoint ) ),
				)
			);
			// Add an option to visit the store.
			$wp_admin_bar->add_node(
				$data
			);
		}

		/**
		 * Add pos setup wizard in help tab in screens.
		 */
		public function wk_wc_pos_add_help_tab() {
			if ( ! function_exists( 'wc_get_screen_ids' ) ) {
				return;
			}
			$screen = get_current_screen();
			if ( ! $screen || ! in_array( $screen->id, wc_get_screen_ids(), true ) ) {
				return;
			}
			$page               = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab                = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$wcpos_server_debug = filter_input( INPUT_POST, 'wcpos_server_debug', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			// Add the new help tab.
			$help_tab             = array(
				'title' => esc_html__( 'Point of sale Setup wizard', 'wc_pos' ),
				'id'    => 'woocommerce_pos_onboard_tab',
			);
			$help_tab['content']  = '<h2>' . esc_html__( 'Point Of Sale Onboarding', 'wc_pos' ) . '</h2>';
			$help_tab['content'] .= '<h3>' . esc_html__( 'POS Setup Wizard', 'wc_pos' ) . '</h3>';
			$help_tab['content'] .= '<p>' . esc_html__( 'If you need to access the setup wizard again, please click on the button below.', 'wc_pos' ) . '</p>' .
				'<p><a href="' . wc_admin_url( '&page=wkwcpos-setup' ) . '" class="button button-primary">' . esc_html__( 'Setup wizard', 'wc_pos' ) . '</a></p>';
			$screen->add_help_tab( $help_tab );
			if ( ! empty( $page ) && ! empty( $tab ) && 'wc-pos-settings' === $page && 'node-server' === $tab ) {
				$option                = get_option( 'wcpos_server_debug', 'disable' );
				$debug_tab             = array(
					'title' => esc_html__( 'Point of sale Server Debug', 'wc_pos' ),
					'id'    => 'woocommerce_pos_server_debug_tab',
				);
				$debug_tab['content']  = '<form method="POST">';
				$debug_tab['content'] .= '<h2>' . esc_html__( 'Point Of Sale Server Debug', 'wc_pos' ) . '</h2>';
				$debug_tab['content'] .= '<select name="wcpos_server_debug">';
				$debug_tab['content'] .= '<option value="enable" ' . ( 'enable' === $option ? 'selected' : '' ) . '>' . esc_html__( 'Enable', 'wc_pos' ) . '</option>';
				$debug_tab['content'] .= '<option value="disable" ' . ( 'disable' === $option ? 'selected' : '' ) . '>' . esc_html__( 'Disable', 'wc_pos' ) . '</option>';
				$debug_tab['content'] .= '</select>';
				$debug_tab['content'] .= '<button type="submit" class="button button-primary">Submit</button>';
				$debug_tab['content'] .= '</form>';
				$debug_tab             = apply_filters( 'wkwcpos_modify_debug_tab_content', $debug_tab );
				$screen->add_help_tab( $debug_tab );
				if ( ! empty( $wcpos_server_debug ) ) {
					do_action( 'wcpos_update_server_debug', $_POST );
				}
			}
		}

		/**
		 * Update the server debug option in the WordPress database.
		 *
		 * This function handles updating the 'wcpos_server_debug' option based on the data
		 * provided in the `$post` array. If the 'wcpos_server_debug' key exists in the `$post`
		 * array and is not empty, the function updates the corresponding option in the database.
		 *
		 * @param array $post An associative array containing the data submitted via a form or API.
		 *                   The array should include a key named 'wcpos_server_debug' with the
		 *                   value to be stored in the database.
		 *
		 * @return void This function does not return any value.
		 */
		public function wcpos_update_server_debug( $post ) {
			if ( ! empty( $post['wcpos_server_debug'] ) ) {
				update_option( 'wcpos_server_debug', $post['wcpos_server_debug'] );
			}
		}

		/**
		 * Add prefix in order id in woocommerce order list.
		 *
		 * @param int $order_number Order id.
		 *
		 * @return string $order_number Formatted order number with prefix.
		 */
		public function wkwcpos_add_prefix_in_order( $order_number ) {
			return $this->order_helper->get_prefixed_order_number( $order_number, '' );
		}

		/**
		 * Set screen option.
		 *
		 * @param mixed  $status value to save instead of the option value.
		 * @param string $option option name.
		 * @param int    $value option value.
		 *
		 * @return int.
		 */
		public function wkwcpos_set_options( $status, $option, $value ) {
			return $value;
		}
		/**
		 * Add screen option.
		 *
		 * @return void
		 */
		public function wkwcpos_add_options() {
			$page   = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action = filter_input( INPUT_GET, 'outlet_action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( 'pos-outlets' === sanitize_text_field( $page ) && ! in_array( $action, array( 'edit', 'add' ) ) ) {
				$option = 'per_page';
				$args   = array(
					'label'   => esc_html__( 'Outlets per page', 'wc_pos' ),
					'default' => 20,
					'option'  => 'pos_outlet_per_page',
				);

				add_screen_option( $option, $args );
			}
		}

		/**
		 * Add custom CSS and JS template.
		 */
		public function wk_wc_pos_custom_css_js() {
			new Admin\Settings\WC_Pos_Custom_CSS_JS();
		}

		/**
		 * Manage node server.
		 */
		public function wk_wc_pos_node_server() {
			new Admin\Settings\WC_Pos_Node_Server();
		}

		/**
		 * Process configs update.
		 *
		 * @param mixed  $value Option value.
		 * @param string $option_name Option name.
		 *
		 * @return mixed $value Option value.
		 */
		public function wkwcpos_update_settings( $value = '', $option_name = '' ) {
			switch ( $option_name ) {
				case '_wc_pos_js_code':
				case '_wc_pos_css_code':
					$file_path = '_wc_pos_css_code' === $option_name ? wp_get_upload_dir()['basedir'] . '/pos-script/style.css' : wp_get_upload_dir()['basedir'] . '/pos-script/script.js';
					if ( ! is_dir( wp_get_upload_dir()['basedir'] . '/pos-script' ) ) {
						wp_mkdir_p( wp_get_upload_dir()['basedir'] . '/pos-script' );
					}
					$fp = fopen( $file_path, 'w' );//phpcs:ignore
					fwrite( $fp, $value );//phpcs:ignore
					fclose( $fp );
					$value = '';
					break;
				default:
					break;
			}
			return $value;
		}

		/**
		 * Added menu items.
		 *
		 * @param array $menu Menu array.
		 *
		 * @return array $menu Menu array with POS menues.
		 */
		public function wkwcpos_add_menu_items( $menu ) {
			$capability            = apply_filters( 'wkwc_pos_modify_pos_menu_capabilities', 'manage_woocommerce' );
			$menu['point_of_sale'] = array(
				array(
					'page_title'             => esc_html__( 'Point of Sale', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Point of Sale', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'pos-system',
					'parent_slug'            => '',
					'callback'               => 'wk_wc_pos_list_users',
					'icon'                   => 'dashicons-calculator',
					'position'               => 55,
					'screen_option'          => true,
					'screen_option_callback' => 'wk_wc_pos_add_screen_option',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Users', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Users', 'wc_pos' ),
					'menu_slug'              => 'pos-system',
					'capablity'              => $capability,
					'callback'               => 'wk_wc_pos_list_users',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Outlets', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Outlets', 'wc_pos' ),
					'capablity'              => apply_filters( 'change_user_access_for_outlet_menu', $capability ),
					'menu_slug'              => 'pos-outlets',
					'callback'               => 'wk_wc_pos_outlets',
					'screen_option'          => true,
					'screen_option_callback' => 'wk_wc_pos_add_screen_option',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Products', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Products', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'pos-products',
					'callback'               => 'wk_wc_pos_products',
					'screen_option'          => true,
					'screen_option_callback' => 'wk_wc_pos_add_screen_option',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Orders', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Orders', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'pos-orders',
					'callback'               => 'wk_wc_pos_orders',
					'screen_option'          => true,
					'screen_option_callback' => 'wk_wc_pos_add_screen_option',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Drawer', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Drawer', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'pos-drawer',
					'callback'               => 'wkwcpos_drawer_transaction',
					'screen_option'          => true,
					'screen_option_callback' => 'wk_wc_pos_add_screen_option',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Reports', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Reports', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'wc-pos-reports',
					'callback'               => 'wk_wc_pos_report_tab_manager',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Invoice Templates', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Invoice Templates', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'wc-pos-invoice-templates',
					'callback'               => 'wkwcpos_get_invoice_templates',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Settings', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Settings', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'wc-pos-settings',
					'callback'               => 'wk_wc_pos_settings',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'License', 'wc_pos' ),
					'menu_title'             => esc_html__( 'License', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'wc-pos-licence',
					'callback'               => 'wc_pos_license',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Extensions', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Extensions', 'wc_pos' ),
					'capablity'              => $capability,
					'menu_slug'              => 'wc-pos-extensions',
					'callback'               => 'wc_pos_extension_layout',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'Support & Services', 'wc_pos' ),
					'menu_title'             => esc_html__( 'Support & Services', 'wc_pos' ),
					'capablity'              => $capability,
					'custom_page'            => 'post_type=product',
					'menu_slug'              => 'wc-pos-support-and-services',
					'callback'               => 'wc_pos_support_services_layout',
					'screen_option'          => false,
					'screen_option_callback' => '',
				),
			);
			return apply_filters( 'wkwc_pos_modify_pos_menu', $menu );
		}

		/**
		 * Display plugin adds function.
		 *
		 * @param string $page_id Page id.
		 *
		 * @return void
		 */
		public function wkwcpos_display_plugin_adds( $page_id = '' ) {
			$webkul_plugins = array();
			$active_plugins = get_option( 'active_plugins' );
			$plugin_notices = get_option( 'wkwcpos_plugin_notices' );
			foreach ( $active_plugins as $plugin ) {
				$plugin_data = get_plugin_data( WP_PLUGIN_DIR . '/' . $plugin );
				if ( 'webkul' === strtolower( $plugin_data['AuthorName'] ) ) {
					$webkul_plugins[] = array(
						'name'    => $plugin_data['Name'],
						'version' => isset( $plugin_data['Version'] ) ? $plugin_data['Version'] : ( isset( $plugin_data['version'] ) ? $plugin_data['version'] : '1.0.0' ),
					);
				}
			}

			$last_date    = new \DateTime( ! empty( $plugin_notices['last_date'] ) ? $plugin_notices['last_date'] : wp_date( 'Y-m-d h:i:s' ) );
			$current_date = new \DateTime( wp_date( 'Y-m-d h:i:s' ) );

			if ( empty( $plugin_notices ) || $last_date->diff( $current_date )->days >= 1 ) {
				$url = 'https://wpdemo.webkul.com/wk-extensions/pos-notices.php';

				$args = array(
					'headers' => array(
						'Accept'       => 'application/json',
						'Content-Type' => 'application/json',
					),
					'timeout' => 2,
				);

				$response = wp_remote_get( $url, $args );

				if ( ! is_wp_error( $response ) && wp_remote_retrieve_response_code( $response ) === 200 ) {
					$notices = wp_remote_retrieve_body( $response );

					if ( ! empty( $notices ) ) {
						$decode_notices = json_decode( $notices );

						$plugin_notices = array(
							'last_date'      => current_time( 'mysql' ),
							'plugin_notices' => $decode_notices,
						);

						update_option( 'wkwcpos_plugin_notices', $plugin_notices, true );
					}
				}
			}

			$plugin_names = ! empty( $webkul_plugins ) ? array_column( $webkul_plugins, 'name' ) : array();

			if ( ! empty( $plugin_notices['plugin_notices'] ) ) {
				foreach ( $plugin_notices['plugin_notices'] as $notice ) {
					$version          = ! empty( $notice->version ) ? $notice->version : '';
					$plugin_check     = ! empty( $notice->plugin_check ) ? $notice->plugin_check : 'not-installed';
					$plugin_installed = ! empty( $notice->plugin ) && in_array( $notice->plugin, $plugin_names, true ) ? 'installed' : 'not-installed';
					if ( 'installed' === $plugin_installed ) {
						$plugin_index   = array_search( $notice->plugin, $plugin_names, true );
						$plugin_version = $webkul_plugins[ $plugin_index ]['version'];
						if ( $version && version_compare( $version, $plugin_version ) !== 1 ) {
							continue;
						}
					}

					if ( ! empty( $notice->pages ) && ( ( is_array( $notice->pages ) && in_array( $page_id, $notice->pages, true ) ) || 'all' === $notice->pages ) && $plugin_installed === $plugin_check ) {
						?>
							<div class="wkwcpos-plugin-adds-wrap notice notice-<?php echo ! empty( $notice->type ) ? esc_html( $notice->type ) : 'success'; ?> is-dismissible">
								<?php if ( ! empty( $notice->logo ) ) : ?>
									<div class="wkwcpos-plugin-logo">
										<img src="<?php echo esc_url( $notice->logo ); ?>"/>
									</div>
								<?php endif; ?>
								<div class="wkwcpos-plugin-content">
									<?php if ( ! empty( $notice->title ) ) : ?>
										<span class="wkwcpos-plugin-title"><?php echo esc_html( $notice->title ); ?></span>
									<?php endif; ?>
									<?php if ( ! empty( $notice->description ) ) : ?>
										<p class="wkwcpos-plugin-description"><?php echo wp_kses_post( $notice->description ); ?></p>
									<?php endif; ?>
									<?php if ( ! empty( $notice->links ) ) : ?>
										<div class="wkwcpos-plugin-links">
											<?php foreach ( $notice->links as $link ) : ?>
												<?php if ( ! empty( $link->link ) && ! empty( $link->label ) ) : ?>
													<a target="_blank" href="<?php echo esc_url( $link->link ); ?>" class="button button-primary"><?php echo esc_html( $link->label ); ?></a>
												<?php endif; ?>
											<?php endforeach; ?>
										</div>
									<?php endif; ?>
								</div>
							<?php if ( ! empty( $notice->badge ) ) : ?>
									<span class="wkwcpos-plugin-recommend-badge"><?php echo esc_html( $notice->badge ); ?></span>
							<?php endif; ?>
							</div>
							<?php
					}
				}
			}
		}

		/**
		 * Display the plugin addvertisements.
		 *
		 * @return void
		 */
		public function wkwcpos_add_plugin_notices_compatibility() {
			$tab     = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$screen  = get_current_screen();
			$page_id = $screen->id . ( ! empty( $tab ) ? '-' . $tab : '' );
			$page_id = apply_filters( 'wkwcpos_modify_plugin_adds_page_id', $page_id, $screen );
			do_action( 'wkwcpos_display_plugin_adds', $page_id );
		}

		/**
		 * Display order origin for POS orders.
		 *
		 * @param string $label Origin label.
		 * @param string $source_type Origin type.
		 *
		 * @return string $label Origin label.
		 */
		public function wkwcpos_display_origin( $label, $source_type ) {

			switch ( $source_type ) {
				case 'POS':
					$label = esc_html__( 'Point of Sale', 'wc_pos' );
					break;
				case 'POSAPP':
					$label = esc_html__( 'POS Mobile App', 'wc_pos' );
					break;
				default:
					break;
			}
			return $label;
		}

		/**
		 * Process config update for server setup.
		 *
		 * @param string $option_name Option name.
		 * @param mixed  $old_value Option old value.
		 * @param mixed  $value Option value.
		 */
		public function update_server_option_settings( $option_name = '', $old_value = '', $value = '' ) {
			$this->server_helper->update_server_option_settings( $option_name, $old_value, $value );
		}

		/**
		 * Process config add for server setup.
		 *
		 * @param string $option_name Option name.
		 * @param mixed  $value Option value.
		 */
		public function added_server_option_settings( $option_name = '', $value = '' ) {
			$old_value = '';
			$this->server_helper->update_server_option_settings( $option_name, $old_value, $value );
		}


		/**
		 * Connect disconnect node server.
		 */
		public function connect_disconnect_node_server() {
			$response = array(
				'success' => false,
				'message' => '',
				'data'    => array(),
			);
			$nonce    = filter_input( INPUT_POST, 'nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$type     = filter_input( INPUT_POST, 'type', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( wp_verify_nonce( $nonce, 'wc_pos_node_server_ajax_nonce' ) ) {
				$type     = isset( $type ) ? sanitize_text_field( $type ) : 'start';
				$response = $this->server_helper->connect_disconnect_node_server( $type );
			} else {
				$response['message'] = esc_html__( 'Security check faild', 'wc_pos' );
			}
			wp_send_json( $response );
		}
	}
}
