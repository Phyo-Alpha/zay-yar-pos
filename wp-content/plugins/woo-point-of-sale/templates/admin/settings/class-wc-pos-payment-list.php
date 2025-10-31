<?php
/**
 * Pos Payment List Template.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes\WC_Pos_Errors;
use WP_List_Table;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'WC_Pos_Payment_List' ) ) {
	/**
	 * Pos payment list class.
	 */
	class WC_Pos_Payment_List extends WP_List_Table {
		/**
		 * Error helper object.
		 *
		 * @var object $error_obj Error helper object.
		 */
		public $error_obj;

		/**
		 * Database object.
		 *
		 * @var object $db Database object.
		 */
		public $db;

		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			global $wpdb;
			$this->db = $wpdb;

			parent::__construct(
				array(
					'singular' => esc_html__( 'POS Payment List', 'wc_pos' ),
					'plural'   => esc_html__( 'POS Payment(s) List', 'wc_pos' ),
					'ajax'     => false,
				)
			);
		}

		/**
		 * Prepare item.
		 *
		 * @return void
		 */
		public function prepare_items() {
			$this->error_obj = new WC_Pos_Errors();
			$columns         = $this->get_columns();
			$sortable        = $this->get_sortable_columns();
			$hidden          = $this->get_hidden_columns();
			$this->process_bulk_action();
			$data   = $this->table_data();
			$search = '';
			$search = filter_input( INPUT_POST, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $search ) && ! empty( $search ) ) {
				$search = $search;
			}
			$totalItems = 0;
			if ( '' !== $search ) {
				$totalItems = $this->db->get_var( "SELECT COUNT(id) FROM {$this->db->prefix}woocommerce_pos_payments where payment_name LIKE '%$search%'" );
			} else {
				$totalItems = $this->db->get_var( "SELECT COUNT(id) FROM {$this->db->prefix}woocommerce_pos_payments" );
			}
			$totalItems            = apply_filters( 'wkwcpos_modify_payment_list_total_items', $totalItems, $search );
			$screen                = get_current_screen();
			$per_page              = $this->get_items_per_page( 'option_per_page', 20 );
			$this->_column_headers = array( $columns, $hidden, $sortable );
			if ( empty( $per_page ) || $per_page < 1 ) {
				$per_page = $screen->get_option( 'per_page', 'default' );
			}
			$totalPages = 0;
			if ( $totalItems > 0 ) {
				$totalPages = ceil( $totalItems / $per_page );
			}
			$this->set_pagination_args(
				array(
					'total_items' => $totalItems,
					'total_pages' => $totalPages,
					'per_page'    => $per_page,
				)
			);
			$this->items = $data;
		}

		/**
		 * Define the columns that are going to be used in the table.
		 *
		 * @return array $columns, the array of columns to use with the table
		 */
		public function get_columns() {
			return apply_filters(
				'wkwcpos_modify_payment_list_column',
				array(
					'cb'          => '<input type="checkbox" />',
					'paymentname' => esc_html__( 'Payment Name', 'wc_pos' ),
					'decription'  => esc_html__( 'Description', 'wc_pos' ),
					'status'      => esc_html__( 'Status', 'wc_pos' ),
				)
			);
		}

		/**
		 * Column default.
		 *
		 * @param array  $item Item.
		 * @param string $column_name Column name.
		 *
		 * @return string
		 */
		public function column_default( $item, $column_name ) {
			switch ( $column_name ) {
				case 'paymentname':
				case 'decription':
				case 'status':
					return $item[ $column_name ];

				default:
					return $item[ $column_name ];
			}
		}

		/**
		 * Decide which columns to activate the sorting functionality on.
		 *
		 * @return array $sortable, the array of columns that can be sorted by the user
		 */
		public function get_sortable_columns() {
			return array(
				'paymentname' => array( 'paymentname', true ),
				'status'      => array( 'status', true ),
			);
		}

		/**
		 * Get hidden columns.
		 *
		 * @return array
		 */
		public function get_hidden_columns() {
			return array();
		}

		/**
		 * Column cb.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_cb( $item ) {
			return sprintf( '<input type="checkbox" id="payment_%s" name="payment[]" value="%s" />', $item['id'], $item['id'] );
		}

		/**
		 * Table data.
		 *
		 * @return array $data Table data.
		 */
		private function table_data() {
			$data     = array();
			$per_page = $this->get_items_per_page( 'option_per_page', 20 );
			$paged    = $this->get_pagenum();
			$offset   = ( $paged - 1 ) * $per_page;
			$search   = '';
			$search   = filter_input( INPUT_POST, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$orderby  = filter_input( INPUT_POST, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order    = filter_input( INPUT_POST, 'order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $search ) && ! empty( $search ) ) {
				$search = $search;
			}
			$order_by = ! empty( $orderby ) ? sanitize_text_field( $orderby ) : 'id';
			$sort_by  = ! empty( $order ) ? sanitize_text_field( $order ) : 'DESC';
			switch ( $order_by ) {
				case 'paymentname':
					$order_by = 'payment_name';
					break;
				case 'status':
					$order_by = 'payment_status';
					break;
				default:
					$order_by = 'id';
					break;
			}
			$query = "SELECT id, payment_name, payment_description, payment_status FROM {$this->db->prefix}woocommerce_pos_payments WHERE 1=1";
			if ( '' !== $search ) {
				$query .= " AND payment_name LIKE '%$search%'";
			}
			$query .= " ORDER BY {$order_by} {$sort_by}";
			if ( ! empty( $per_page ) ) {
				$query .= " LIMIT {$offset}, {$per_page}";
			}
			$payment_methods = $this->db->get_results( $query );
			$payment_methods = apply_filters( 'wkwcpos_modify_payments_list_items', $payment_methods, $search );
			if ( ! empty( $payment_methods ) ) :
				foreach ( $payment_methods as $u_value ) {
					$data[] = array(
						'id'          => $u_value->id,
						'paymentname' => $u_value->payment_name,
						'decription'  => $u_value->payment_description,
						'status'      => 1 === (int) $u_value->payment_status ? '<button class="pos-btn-green posever" disabled>' . esc_html__( 'Enable', 'wc_pos' ) . '</button>' : '<button class="pos-btn-red posever" disabled>' . esc_html__( 'Disable', 'wc_pos' ) . '</button>',
					);
				}
			endif;
			return apply_filters(
				'wkwcpos_modify_payment_list_data',
				$data
			);
		}

		/**
		 * Column payment name function.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_paymentname( $item ) {
			$actions = array(
				'edit'   => sprintf( '<a href="admin.php?page=wc-pos-settings&tab=payment-option&action=edit&payment_id=%s">%s</a>', $item['id'], esc_html__( 'Edit', 'wc_pos' ) ),
				'delete' => sprintf( '<a href="admin.php?page=wc-pos-settings&tab=payment-option&action=delete&payment_id=%s">%s</a>', $item['id'], esc_html__( 'Delete', 'wc_pos' ) ),
			);
			$actions = apply_filters( 'wkwcpos_modify_column_actions', $actions, $item, $this );

			return sprintf( '%1$s %2$s', $item['paymentname'], $this->row_actions( $actions ) );
		}

		/**
		 * Bulk actions on list.
		 *
		 * @return array $actions Bulk actions.
		 */
		public function get_bulk_actions() {
			$actions = array(
				'enable'  => esc_html__( 'Enable', 'wc_pos' ),
				'disable' => esc_html__( 'Disable', 'wc_pos' ),
				'delete'  => esc_html__( 'Delete', 'wc_pos' ),
			);

			return $actions;
		}

		/**
		 * Process bulk actions.
		 *
		 * @return void
		 */
		public function process_bulk_action() {
			$pos_nonce = filter_input( INPUT_POST, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $pos_nonce ) && $this->current_action() && wp_verify_nonce( $pos_nonce, '_pos_nonce_action' ) ) {
				$action     = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				$payment_id = filter_input( INPUT_GET, 'payment_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
				if ( empty( $payment_id ) ) {
					$payment_id = filter_input( INPUT_GET, 'payment_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				}

				$payment = filter_input( INPUT_POST, 'payment', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );

				if ( $this->current_action() === 'enable' ) {
					if ( isset( $payment ) && ! empty( $payment ) ) {
						if ( is_array( $payment ) ) {
							$payments = $payment;
							foreach ( $payments as $payment ) {
								$this->db->query( $this->db->prepare( "UPDATE {$this->db->prefix}woocommerce_pos_payments SET payment_status = %d WHERE id = %d", 1, $payment ) );
							}
							$message = esc_html__( 'Payment Method(s) updated successfully', 'wc_pos' );
							$this->error_obj->set_error_code( 0 );
							$this->error_obj->wk_wc_pos_print_notification( $message );
						}
					}
				} elseif ( $this->current_action() === 'disable' ) {
					if ( isset( $payment ) && ! empty( $payment ) ) {
						if ( is_array( $payment ) ) {
							$payments = $payment;
							foreach ( $payments as $payment ) {
								$this->db->query( $this->db->prepare( "UPDATE {$this->db->prefix}woocommerce_pos_payments SET payment_status = %d WHERE id = %d", 0, $payment ) );
							}
							$message = esc_html__( 'Payment Method(s) updated successfully', 'wc_pos' );
							$this->error_obj->set_error_code( 0 );
							$this->error_obj->wk_wc_pos_print_notification( $message );
						}
					}
				} elseif ( $this->current_action() === 'delete' ) {
					if ( isset( $payment ) && ! empty( $payment ) ) {
						if ( is_array( $payment ) ) {
							$payments = $payment;
							foreach ( $payments as $payment ) {
								$this->db->query( $this->db->prepare( "DELETE FROM {$this->db->prefix}woocommerce_pos_payments WHERE id = %d", $payment ) );
							}
							$message = esc_html__( 'Payment Method(s) deleted successfully', 'wc_pos' );
							$this->error_obj->set_error_code( 0 );
							$this->error_obj->wk_wc_pos_print_notification( $message );
						}
					}
				}

				if ( isset( $action ) && 'delete' === $action && isset( $payment_id ) && ! empty( intval( $payment_id ) ) ) {
					if ( $payment_id ) {
						$this->db->query( $this->db->prepare( "DELETE FROM {$this->db->prefix}woocommerce_pos_payments WHERE id = %d", $payment_id ) );
						$message = esc_html__( 'Payment Method deleted successfully', 'wc_pos' );
						$this->error_obj->set_error_code( 0 );
						$this->error_obj->wk_wc_pos_print_notification( $message );
					} else {
						$message = esc_html__( 'Not a Valid Payment Method.', 'wc_pos' );
						$this->error_obj->set_error_code( 1 );
						$this->error_obj->wk_wc_pos_print_notification( $message );
					}
				}
			}
		}
	}
}

$wc_pos_list = new WC_Pos_Payment_List();
$wc_pos_list->prepare_items();
$page_value = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );

?>
<div class="wrap">
	<h2><?php echo esc_html__( 'Payment Method(s)', 'wc_pos' ); ?> <a href="<?php echo esc_url( admin_url( 'admin.php?page=wc-pos-settings&tab=payment-option&action=add' ) ); ?>" class="page-title-action pos_button_css"><?php esc_html_e( 'Add New', 'wc_pos' ); ?></a></h2>
	<form method="POST">
		<input type="hidden" name="page" value="<?php echo esc_attr( $page_value ); ?>" />
		<?php
			wp_nonce_field( '_pos_nonce_action', '_pos_nonce', false );
			$wc_pos_list->search_box( esc_html__( 'Search Payment', 'wc_pos' ), 'search-payment' );
			$wc_pos_list->display();
		?>
	</form>
</div>
