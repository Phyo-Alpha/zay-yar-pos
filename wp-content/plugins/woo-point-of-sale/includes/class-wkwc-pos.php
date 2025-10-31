<?php
/**
 * This file handle main class.
 *
 * @package WooCommerce Point of Sale
 * @version 4.1.0
 */


if ( ! class_exists( 'WKWC_POS' ) ) {
	/**
	 * Point of sale main class.
	 */
	final class WKWC_POS {
		/**
		 * Instance of main class.
		 *
		 * @var object $instance Instance of pos main class.
		 */
		private static $instance = null;

		/**
		 * Assigning the instance of this class in $instance.
		 */
		public static function instance() {
			if ( is_null( self::$instance ) ) {
				self::$instance = new self();
			}

			return self::$instance;
		}

		/**
		 * Constructor of the class.
		 */
		public function __construct() {

			require_once WK_WC_POS_PLUGIN_FILE . 'includes/autoload.php';
			$args         = array(
				'meta_key'   => 'deault_customer_pos',
				'meta_value' => '1',
			);
			$pos_customer = get_users( $args );
			if ( $pos_customer ) {
				foreach ( $pos_customer as $customer ) {
					$id = $customer->ID;
				}
			}
			add_filter(
				'wk_wc_pos_enable_centralized_inventory',
				function () {
					if ( empty( get_option( '_pos_inventory_type' ) ) || 'master_stock' === get_option( '_pos_inventory_type' ) ) {
						return false;
					}
					return true;
				},
				10,
				1
			);

			add_filter( 'plugin_row_meta', array( __CLASS__, 'pos_plugin_row_meta' ), 10, 2 );
			add_filter( 'plugin_action_links_' . WK_WC_POS_BASENAME, array( $this, 'wkpccs_plugin_settings_link' ) );
			add_action(
				'before_woocommerce_init',
				function () {
					$this->includes();
				},
			);
		}

		/**
		 * Plugin settings link
		 *
		 * @param array $links Links Array.
		 * @return array $links
		 */
		public function wkpccs_plugin_settings_link( $links ) {
			$action_links = array(
				'settings' => '<a href="' . admin_url( 'admin.php?page=wc-pos-settings' ) . '" aria-label="' . esc_attr__( 'View settings', 'wc_pos' ) . '">' . esc_html__( 'Settings', 'wc_pos' ) . '</a>',
			);
			return array_merge( $action_links, $links );
		}


		/**
		 * Add pos plugin and doc link in plugin row meta.
		 *
		 * @param string $links Links.
		 * @param string $file Filename.
		 *
		 * @return array links and row_meta.
		 */
		public static function pos_plugin_row_meta( $links, $file ) {
			if ( WK_WC_POS_BASENAME !== $file ) {
				return $links;
			}
			$row_meta = array(
				'docs'    => '<a href="' . esc_url( apply_filters( 'wkwc_pos_docs_url', 'https://webkul.com/blog/woocommerce-pos/' ) ) . '" aria-label="' . esc_attr__( 'View WooCommerce Point Of Sale documentation', 'wc_pos' ) . '">' . esc_html__( 'Docs', 'wc_pos' ) . '</a>',
				'support' => '<a href="' . esc_url( apply_filters( 'wkwc_pos_community_support_url', 'https://webkul.uvdesk.com/' ) ) . '" aria-label="' . esc_attr__( 'Visit Webkul community forums', 'wc_pos' ) . '">' . esc_html__( 'Community support', 'wc_pos' ) . '</a>',
				'review'  => '<a href="' . esc_url( 'https://marketplace.webkul.com/knowledgebase/how-to-rate/' ) . '" aria-label="' . esc_attr__( 'Review the product', 'wc_pos' ) . '">' . esc_html__( 'Review', 'wc_pos' ) . '</a>',
			);
			return array_merge( $links, $row_meta );
		}

		/**
		 * Including the required files.
		 */
		private function includes() {
			require_once WK_WC_POS_PLUGIN_FILE . 'includes/wc-pos-file-handler.php';
			require_once WK_WC_POS_PLUGIN_FILE . 'includes/wc-pos-defaults.php';
		}



		/**
		 * Get number of items sold among all orders.
		 *
		 * @param object $order WC_Order object.
		 * @return int
		 */
		protected static function get_num_items_sold( $order ) {
			$num_items  = 0;
			$line_items = $order->get_items( 'line_item' );
			foreach ( $line_items as $line_item ) {
				$num_items += $line_item->get_quantity();
			}
			return $num_items;
		}

		/**
		 * Get the net amount from an order without shipping, tax, or refunds.
		 *
		 * @param object $order WC_Order object.
		 * @return float
		 */
		protected static function get_net_total( $order ) {
			$net_total = floatval( $order->get_total() ) - floatval( $order->get_total_tax() ) - floatval( $order->get_shipping_total() );
			return (float) $net_total;
		}

		/**
		 * Check to see if an order's customer has made previous orders or not.
		 *
		 * @param object $order WC_Order object.
		 *
		 * @return bool
		 */
		protected static function is_returning_customer( $order ) {
			$customer_id = $order->get_customer_id();
			if ( ! $customer_id ) {
				return false;
			}
			return wc_get_customer_order_count( $customer_id ) > 1;
		}

		/**
		 * Maps order status provided by the user to the one used in the database.
		 *
		 * @param string $status Order status.
		 *
		 * @return string
		 */
		protected static function normalize_order_status( $status ) {
			return 'wc-' . trim( $status );
		}
	}
}
