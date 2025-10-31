<?php
/**
 * Outlet Order List.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_List_Table;
use WKWC_POS\Includes\WC_Pos_Errors;
use WKWC_POS\Helper\Order\WC_Pos_Orders_Helper;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'WC_Pos_Outlet_Order_List' ) ) {
	/**
	 * Outlet order list class.
	 */
	class WC_Pos_Outlet_Order_List extends WP_List_Table {
		/**
		 * Database variable.
		 *
		 * @var object $wpdb Database variable.
		 */
		protected $wpdb;

		/**
		 * Post meta table name.
		 *
		 * @var string $table_name Post meta table name.
		 */
		protected $table_name;

		/**
		 * Post table name.
		 *
		 * @var string $table_name_post Post table name.
		 */
		protected $table_name_post;

		/**
		 * Orders helper object.
		 *
		 * @var object $order_obj Orders helper.
		 */
		protected $order_obj;

		/**
		 * Error helper object.
		 *
		 * @var object $error_obj Error helper.
		 */
		protected $error_obj;

		/**
		 * Per page.
		 *
		 * @var int $perpage Per page.
		 */
		protected $perpage;

		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			global $wpdb;
			$this->wpdb            = $wpdb;
			$this->table_name      = $this->wpdb->prefix . 'postmeta';
			$this->table_name_post = $this->wpdb->prefix . 'posts';

			parent::__construct(
				array(
					'singular' => esc_html__( 'POS Order List', 'wc_pos' ),
					'plural'   => esc_html__( 'POS Order List', 'wc_pos' ),
					'ajax'     => false,
				)
			);
		}

		/**
		 * Initialize the class.
		 */
		public function initialize() {
			$pos_nonce = filter_input( INPUT_GET, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search    = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $search ) && ! wp_verify_nonce( isset( $pos_nonce ) ? $pos_nonce : '', '_pos_nonce_action' ) ) {
				wp_safe_redirect( wp_get_referer() );
				exit;
			}
		}

		/**
		 * Prepare item.
		 *
		 * @return void
		 */
		public function prepare_items() {
			$this->order_obj = new WC_Pos_Orders_Helper();
			$this->error_obj = new WC_Pos_Errors();
			$columns         = $this->get_columns();
			$sortable        = $this->get_sortable_columns();
			$hidden          = $this->get_hidden_columns();
			$this->process_bulk_action();
			$screen        = get_current_screen();
			$search_query  = '';
			$outlet        = '';
			$search        = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$select_outlet = filter_input( INPUT_GET, 'pos-select-outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( isset( $search ) && ! empty( $search ) ) {
				$search_query = sanitize_text_field( $search );
			}
			if ( isset( $select_outlet ) && ! empty( $select_outlet ) ) {
				$outlet = intval( sanitize_text_field( $select_outlet ) );
			}
			$this->perpage = $this->get_items_per_page( 'pos_orders_per_page', 20 );

			if ( empty( $this->perpage ) || 1 > $this->perpage ) {
				$this->perpage = $screen->get_option( 'per_page', 'default' );
			}
			$items                 = $this->order_obj->pos_get_all_order_by_search_count( $search_query, $outlet );
			$data                  = $this->table_data();
			$total_items           = $items;
			$this->_column_headers = array( $columns, $hidden, $sortable );
			usort( $data, array( $this, 'usort_reorder' ) );
			$total_pages = ceil( $total_items / $this->perpage );
			$this->set_pagination_args(
				array(
					'total_items' => $total_items,
					'total_pages' => $total_pages,
					'per_page'    => $this->perpage,
				)
			);
			$this->items = $data;
		}

		/**
		 * Usort reorder function.
		 *
		 * @param string $a First argument.
		 * @param string $b Second argument.
		 *
		 * @return int
		 */
		public function usort_reorder( $a, $b ) {
			$orderby = filter_input( INPUT_GET, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order   = filter_input( INPUT_GET, 'order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$orderby = ( ! empty( $orderby ) ) ? sanitize_text_field( $orderby ) : 'order_id';
			$order   = ( ! empty( $order ) ) ? sanitize_text_field( $order ) : 'desc';
			$order   = ( 'asc' === $order ) ? 'asc' : 'desc';
			if ( 'asc' === $order ) {
				if ( $a[ $orderby ] === $b[ $orderby ] ) {
					return 1;
				} elseif ( $a[ $orderby ] < $b[ $orderby ] ) {
					return -1;
				} else {
					return 1;
				}
			} elseif ( $a[ $orderby ] === $b[ $orderby ] ) {
					return 1;
			} elseif ( $a[ $orderby ] > $b[ $orderby ] ) {
				return -1;
			} else {
				return 1;
			}
		}

		/**
		 * Define the columns that are going to be used in the table.
		 *
		 * @return array $columns The array of columns to use with the table.
		 */
		public function get_columns() {
			return apply_filters(
				'wkwcpos_modify_order_list_column',
				array(
					'order'          => esc_html__( 'Order', 'wc_pos' ),
					'pos_outlet'     => esc_html__( 'POS Outlet', 'wc_pos' ),
					'cashier'        => esc_html__( 'Cashier', 'wc_pos' ),
					'customer'       => esc_html__( 'Customer', 'wc_pos' ),
					'total_quantity' => esc_html__( 'Total Quantity', 'wc_pos' ),
					'status'         => esc_html__( 'Status', 'wc_pos' ),
					'total'          => esc_html__( 'Total', 'wc_pos' ),
					'date_added'     => esc_html__( 'Date Added', 'wc_pos' ),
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
				case 'order':
				case 'pos_outlet':
				case 'cashier':
				case 'customer':
				case 'total_quantity':
				case 'status':
				case 'total':
				case 'date_added':
					return $item[ $column_name ];
				default:
					return $item[ $column_name ];
			}
		}

		/**
		 * Decide which columns to activate the sorting functionality on.
		 *
		 * @return array $sortable The array of columns that can be sorted by the user.
		 */
		public function get_sortable_columns() {
			return array(
				'order'      => array( 'order', true ),
				'date_added' => array( 'date_added', true ),
				'pos_outlet' => array( 'pos_outlet', true ),
				'customer'   => array( 'customer', true ),
			);
		}

		/**
		 * Get hidden columns.
		 *
		 * @return array
		 */
		public function get_hidden_columns() {
			$columns = $this->get_column_info();
			return ! empty( $columns[1] ) ? $columns[1] : array();
		}

		/**
		 * Table data.
		 *
		 * @return array $data Table data.
		 */
		private function table_data() {
			$data          = array();
			$page_name     = filter_input( INPUT_GET, 'paged', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search        = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$select_outlet = filter_input( INPUT_GET, 'pos-select-outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( isset( $page_name ) ) {
				$page = intval( sanitize_text_field( $page_name ) );
			} else {
				$page = 1;
			}
			$search_query = '';
			$outlet       = '';
			if ( isset( $search ) && ! empty( $search ) ) {
				$search_query = sanitize_text_field( $search );
			}
			if ( isset( $select_outlet ) && ! empty( $select_outlet ) ) {
				$outlet = intval( sanitize_text_field( $select_outlet ) );
			}

			$offset     = intval( $page - 1 ) * $this->perpage;
			$pos_orders = $this->order_obj->pos_get_all_orders( $this->perpage, $offset, $search_query, $outlet );

			if ( ! empty( $pos_orders ) ) {
				foreach ( $pos_orders as $pos_order_v ) {
					$order_id          = $pos_order_v->ID;
					$order             = wc_get_order( $order_id );
					$order_link        = '<a href="' . wkwc_get_order_edit_url( $order_id ) . '">' . $this->order_obj->get_prefixed_order_number( $order_id, 'hash' ) . '</a>';
					$pos_outlet        = $this->order_obj->pos_get_outlet_name_by_id( wkwc_get_order_meta( $order_id, '_wk_wc_pos_outlet', $order ) );
					$pos_customer_name = get_user_meta( $order->get_user_id(), 'first_name', true ) . ' ' . get_user_meta( $order->get_user_id(), 'last_name', true );
					$pos_customer      = '<div style="display:flex; align-items:center"><img width="25" style="border-radius:50%" src="' . get_avatar_url( $order->get_user_id() ) . '"> ' . $pos_customer_name . '</div>';
					$cashier           = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_order_cashier', $order );
					$total_quantity    = $order->get_item_count();
					$status            = $order->get_status();
					$date_created      = wc_format_datetime( $order->get_date_created(), 'M d, Y h:i A' );
					$order_total       = $order->get_formatted_order_total();
					$status            = "<mark class='order-status status-" . $status . " tips'><span>" . ucwords( $status ) . '</span></mark>';
					$cashier_name      = ! empty( $cashier ) ? get_user_meta( $cashier, 'first_name', true ) . ' ' . get_user_meta( $cashier, 'last_name', true ) : '';

					$data[] = array(
						'order_id'       => $order_id,
						'order'          => $order_link,
						'pos_outlet'     => ! empty( $pos_outlet ) ? $pos_outlet : 'N/A',
						'cashier'        => $cashier_name ? "<a target='_blank' href='" . esc_url(
							add_query_arg(
								array(
									'page'     => 'pos-system',
									'action'   => 'edit',
									'pos_user' => $cashier,
								),
								admin_url( 'user-edit.php' )
							)
						) . "'>$cashier_name</a>" : 'N/A',
						'customer'       => ! empty( trim( $pos_customer_name ) ) ? "<a target='_blank' href='" . esc_url( add_query_arg( array( 'user_id' => $order->get_user_id() ), admin_url( 'user-edit.php' ) ) ) . "'>$pos_customer</a>" : 'N/A',
						'total_quantity' => $total_quantity,
						'status'         => $status,
						'total'          => $order_total,
						'date_added'     => $date_created,
					);
				}
			}
			return apply_filters( 'wc_pos_orders_list_table_data_filter', $data );
		}

		/**
		 * Extra table nav.
		 *
		 * @param string $which Position.
		 *
		 * @return void
		 */
		public function extra_tablenav( $which ) {
			$nonce         = wp_create_nonce();
			$outlet        = '';
			$select_outlet = filter_input( INPUT_GET, 'pos-select-outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			if ( isset( $select_outlet ) && ! empty( $select_outlet ) ) {
				$outlet = intval( sanitize_text_field( $select_outlet ) );
			}
			if ( 'top' === $which ) {
				?>
				<div class="alignleft actions bulkactions">
					<select name="pos-select-outlet" id="pos-select-outlet" class="pos_input_css" style="min-width:200px;">
						<option value=""><?php echo esc_html__( 'Select Outlet', 'wc_pos' ); ?></option>
					<?php
					$pos_outlets = $this->order_obj->pos_get_all_outlets_name_and_id();
					foreach ( $pos_outlets as $u_value ) {
						?>
							<option value="<?php echo esc_attr( $u_value['id'] ); ?>" <?php selected( $outlet, intval( $u_value['id'] ), true ); ?>><?php echo ! empty( $u_value['id'] ) ? esc_html( $u_value['outlet_name'] ) : 'N/A'; ?></option>
							<?php
					}
					?>
					</select>
					<input type="hidden" name="pos_nonce" value="<?php echo esc_attr( $nonce ); ?>">
					<?php submit_button( esc_html__( 'Select Outlet', 'wc_pos' ), 'button', 'select-agent', false ); ?>
				</div>
					<?php
			}
		}

		/**
		 * Column order function.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_order( $item ) {
			$actions = array(
				'edit' => sprintf( '<a href="' . wkwc_get_order_edit_url( $item['order_id'] ) . '">' . esc_html__( 'Edit', 'wc_pos' ) . '</a>' ),
			);
			$actions = apply_filters( 'wkwcpos_modify_pos_orders_table_action', $actions, $item );
			return sprintf( '%1$s %2$s', $item['order'], $this->row_actions( $actions ) );
		}
	}
}
