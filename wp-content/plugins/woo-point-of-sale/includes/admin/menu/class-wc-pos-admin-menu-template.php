<?php
/**
 * Setup Wizard Class
 *
 * Takes new users through some basic steps to setup their pos.
 *
 * @package WooCommerce Point of Sale/Admin
 * @version 1.0.0
 */

namespace WKWC_POS\Includes\Admin\Menu;

use WKWC_POS\Templates\Admin;
use WKWC_POS\Helper\Outlet\Importer\WKWCPOS_Outlet_Importer_Controller;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Admin_Menu_Template' ) ) {

	/**
	 * Admin menu template class.
	 */
	class WC_Pos_Admin_Menu_Template {
		/**
		 * Add menu in backend.
		 *
		 * @return void
		 */
		public function __construct() {

			$menues_list = apply_filters( 'wk_modules_admin_page_slugs', array() );

			if ( ! empty( $menues_list['point_of_sale'] ) ) {
				wkwc_create_menu( $menues_list['point_of_sale'], $this );
			}

			do_action( 'wkwcpos_manage_submenus' );

			add_filter( 'set-screen-option', array( $this, 'wk_wc_pos_set_option' ), 10, 3 );

			$screen_option = filter_input( INPUT_POST, 'wp_screen_options', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( ! empty( $screen_option ) ) {
				$screen_option['value'] = $screen_option['value'] > 100 ? 100 : $screen_option['value'];
				update_option( $screen_option['option'], $screen_option['value'], true );
			}
		}

		/**
		 * Pos license listing function.
		 *
		 * @return void
		 */
		public function wc_pos_license() {
			wp_pcc_show_licence_listing();
		}

		/**
		 * Set options.
		 *
		 * @param mixed  $status Mixed value.
		 * @param string $option Option name.
		 * @param int    $value Option value.
		 *
		 * @return int $value Option value.
		 */
		public function wk_wc_pos_set_option( $status, $option, $value ) {
			return $value;
		}

		/**
		 * Extension layout template function.
		 *
		 * @return void
		 */
		public function wc_pos_extension_layout() {
			add_filter( 'admin_footer_text', array( $this, 'wc_pos_admin_footer_text' ) );

			?>
				<webkul-extensions></webkul-extensions>
			<?php
		}

		/**
		 *  Support and services layout template function.
		 *
		 * @return void
		 */
		public function wc_pos_support_services_layout() {
			?>
				<wk-area></wk-area>
			<?php
		}

		/**
		 * Admin footer text.
		 *
		 * @return string Text with link for admin footer.
		 */
		public function wc_pos_admin_footer_text() {
			return sprintf( __( 'If you like <strong>Point of sale</strong> from <strong><a href="https://webkul.com/" target="_blank" class="wc-rating-link" data-rated="Thanks :)">Webkul</a></strong> please leave us a <a href="https://codecanyon.net/item/wordpress-woocommerce-pos-system-point-of-sale/21254976" target="_blank" class="wc-rating-link" data-rated="Thanks :)">★★★★★</a> rating. A huge thanks in advance!', 'wc_pos' ) );
		}

		/**
		 * List of pos users.
		 *
		 * @return void
		 */
		public function wk_wc_pos_list_users() {
			$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $action ) && ( 'add' === $action || 'edit' === $action ) ) {
				new Admin\User\WC_Pos_Add_User();
			} else {
				new Admin\User\WC_Pos_User_List();
			}
		}

		/**
		 * Add/edit pos outlet function.
		 *
		 * @return void
		 */
		public function wk_wc_pos_outlets() {
			$action        = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet_action = filter_input( INPUT_GET, 'outlet_action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ( ! empty( $action ) && 'add' === $action ) || ( isset( $outlet_action ) && 'edit' === $outlet_action ) ) {
				new Admin\Outlet\WC_Pos_Outlet_Tab_Manager();
			} elseif ( isset( $action ) && 'outlet-import' === $action ) {
				/**
				 * The product importer.
				 *
				 * This has a custom screen - the Tools > Import item is a placeholder.
				 * If we're on that screen, redirect to the custom one.
				 */
				if ( defined( 'WP_LOAD_IMPORTERS' ) ) {
					wp_safe_redirect( admin_url( 'admin.php?&page=pos-outlets&action=outlet-import' ) );
					exit;
				}

				include_once WC_ABSPATH . 'includes/import/class-wc-product-csv-importer.php';

				$importer = new WKWCPOS_Outlet_Importer_Controller();
				$importer->dispatch();
			} else {
				new Admin\Outlet\WC_Pos_Outlet_List();
			}
		}

		/**
		 * Display pos products on admin.
		 *
		 * @return void
		 */
		public function wk_wc_pos_products() {
			$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$obj  = new Admin\WC_Pos_Products_List();

			?>
				<div class="wrap">

					<h2 class="handle ui-sortable-handle"><span><?php echo esc_html__( 'POS Products', 'wc_pos' ); ?> </span></h2>

					<form method="GET">
						<input type="hidden" name="page" value="<?php echo esc_attr( $page ); ?>" />
						<?php
							wp_nonce_field( '_pos_nonce_action', '_pos_nonce', false );
							$obj->initialize();
							$obj->prepare_items();
							$obj->search_box( esc_html__( 'Search', 'wc_pos' ), 'search-product' );
						?>
					</form>
					<form method="GET">
						<input type="hidden" name="page" value="<?php echo ! empty( $page ) ? esc_attr( $page ) : ''; ?>" />
						<?php
							wp_nonce_field( '_pos_nonce_action', '_pos_nonce' );
							$obj->display();
						?>
					</form>
					<span class="wc-pos-barcode-print-demo" style="display: none;"><svg></svg></span>
				</div>
				<?php
		}

		/**
		 * Display pos orders on admin.
		 *
		 * @return void
		 */
		public function wk_wc_pos_orders() {
			$obj  = new Admin\WC_Pos_Outlet_Order_List();
			$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			?>
				<div class = 'wrap' >

					<h2 class = 'hndle ui-sortable-handle' > <span>
					<?php
					esc_html_e( 'POS Orders', 'wc_pos' );
					?>
					</span></h2>
					<form method="GET">
						<input type="hidden" name="page" value="<?php echo ! empty( $page ) ? esc_attr( $page ) : ''; ?>" />
						<?php
							wp_nonce_field( '_pos_nonce_action', '_pos_nonce', false );
							$obj->initialize();
							$obj->prepare_items();
							$obj->search_box( esc_html__( 'Search', 'wc_pos' ), 'pos-order-search-id' );
						?>
					</form>

					<form method="GET">
						<input type="hidden" name="page" value="<?php echo ! empty( $page ) ? esc_attr( $page ) : ''; ?>" />
						<?php $obj->display(); ?>
					</form>
				</div>
			<?php
		}

		/**
		 * Display pos orders on admin.
		 *
		 * @return void
		 */
		public function wkwcpos_drawer_transaction() {
			new Admin\Drawer\WC_Pos_Drawer_List();
		}

		/**
		 * Pos sales report by date.
		 *
		 * @return void
		 */
		public function wk_wc_pos_report_tab_manager() {
			new Admin\Reports\WC_Pos_Report_Tab_Manager_Template();
		}

		/**
		 * Get invoice template.
		 *
		 * @return void
		 */
		public function wkwcpos_get_invoice_templates() {
			$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $action ) && ( 'add' === $action || 'edit' === $action ) ) {
				new Admin\Invoice\WKWCPOS_Manage_Invoice_Template();
			} else {
				new Admin\Invoice\WKWCPOS_Invoice_Template_list();
			}
		}

		/**
		 * Pos settings template function.
		 *
		 * @return void
		 */
		public function wk_wc_pos_settings() {
			new Admin\WC_Pos_Settings_Template();
		}

		/**
		 * Add screen option for table on admin.
		 *
		 * @return void
		 */
		public function wk_wc_pos_add_screen_option() {
			$options = 'per_page';
			$page    = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$tab     = filter_input( INPUT_GET, 'tab', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$action  = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( ! empty( $page ) ) {
				switch ( $page ) {
					case 'pos-products':
						$args = array(
							'label'   => esc_html__( 'Products per page', 'wc_pos' ),
							'default' => 20,
							'option'  => 'pos_products_per_page',
							'hidden'  => 'id',
						);
						add_screen_option( $options, $args );
						new Admin\WC_Pos_Products_List();
						break;
					case 'pos-orders':
						$args = array(
							'label'   => esc_html__( 'Orders per page', 'wc_pos' ),
							'default' => 20,
							'option'  => 'pos_orders_per_page',
							'hidden'  => 'id',
						);
						add_screen_option( $options, $args );
						new Admin\WC_Pos_Outlet_Order_List();
						break;
					case 'pos-outlets':
						if ( isset( $tab ) && 'manage-products' === $tab ) {
							$args = array(
								'label'   => esc_html__( 'Outlet product Per Page', 'wc_pos' ),
								'default' => get_option( 'pos_outlet_manage_products_per_page', 20 ),
								'option'  => 'pos_outlet_manage_products_per_page',
								'hidden'  => 'id',
							);
							add_screen_option( $options, $args );
						}
						break;
					case 'pos-system':
						if ( ! in_array( $action, array( 'edit', 'add' ) ) ) {
							$args = array(
								'label'   => esc_html__( 'Users Per Page', 'wc_pos' ),
								'default' => get_option( 'users_per_page', 20 ),
								'option'  => 'users_per_page',
								'hidden'  => 'id',
							);
							add_screen_option( $options, $args );
						}
						break;
					case 'pos-drawer':
						$args = array(
							'label'   => esc_html__( 'Drawer Per Page', 'wc_pos' ),
							'default' => get_option( 'drawer_per_page', 20 ),
							'option'  => 'drawer_per_page',
							'hidden'  => 'id',
						);
						add_screen_option( $options, $args );
						break;
					default:
						$args = array(
							'label'   => esc_html__( 'Users Per Page', 'wc_pos' ),
							'default' => get_option( 'users_per_page', 20 ),
							'option'  => 'users_per_page',
							'hidden'  => 'id',
						);
						add_screen_option( $options, $args );
						break;
				}
			}
		}
	}
}

