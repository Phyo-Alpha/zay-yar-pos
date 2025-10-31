<?php
/**
 * POS invoice list template class file.
 *
 * @package WooCommerce Point of Sale
 * @version  1.0.0
 */

namespace WKWC_POS\Templates\Admin\Invoice;

use WP_List_Table;
use WKWC_POS\Helper;
use WKWC_POS\Includes\WC_Pos_Errors;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'WKWCPOS_Invoice_Template_List' ) ) {

	/**
	 * POS invoice list template class.
	 */
	class WKWCPOS_Invoice_Template_List extends WP_List_Table {
		/**
		 * Invoice helper class instance.
		 *
		 * @var object $invoice_helper Invoice helper class instance.
		 */
		public $invoice_helper = '';

		/**
		 * Error class instance.
		 *
		 * @var object $error_obj Error class instance.
		 */
		public $error_obj = '';

		/**
		 * Constructor of the class.
		 */
		public function __construct() {

			parent::__construct(
				array(

					'singular' => esc_html__( 'Invoice Template', 'wc_pos' ),
					'plural'   => esc_html__( 'Invoice Templates', 'wc_pos' ),
					'ajax'     => false,

				)
			);

			$this->invoice_helper = new Helper\Invoice\WKWCPOS_Invoice_Helper();

			$this->error_obj = new WC_Pos_Errors();
		}

		/**
		 * Prepare items function.
		 */
		public function prepare_items() {

			$columns = $this->get_columns();

			$sortable = $this->get_sortable_columns();

			$hidden = $this->get_hidden_columns();

			$this->process_bulk_action();

			$data = $this->table_data();

			$search = filter_input( INPUT_POST, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			$search = ! empty( $search ) ? sanitize_text_field( $search ) : '';

			$total_items = $this->invoice_helper->wkwcpos_get_all_invoice_templates_count( $search );

			$screen = get_current_screen();

			$perpage = $this->get_items_per_page( 'option_per_page', 20 );

			$this->_column_headers = array( $columns, $hidden, $sortable );

			if ( empty( $perpage ) || $perpage < 1 ) {
				$perpage = $screen->get_option( 'per_page', 'default' );
			}

			usort( $data, array( $this, 'usort_reorder' ) );

			$total_pages = ceil( $total_items / $perpage );

			$this->set_pagination_args(
				array(

					'total_items' => $total_items,

					'total_pages' => $total_pages,

					'per_page'    => $perpage,

				)
			);

			$this->items = $data;
		}

		/**
		 * Sort and reorder function.
		 *
		 * @param array $a First data.
		 * @param array $b Second data.
		 */
		public function usort_reorder( $a, $b ) {
			$orderby = filter_input( INPUT_GET, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order   = filter_input( INPUT_GET, 'order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			$orderby = ( ! empty( $orderby ) ) ? sanitize_text_field( $orderby ) : 'created_at';

			$order = ( ! empty( $order ) ) ? sanitize_text_field( $order ) : 'asc';

			$result = strcmp( $a[ $orderby ], $b[ $orderby ] );

			return ( 'asc' === $order ) ? $result : -$result;
		}

		/**
		 * Define the columns that are going to be used in the table.
		 *
		 * @return array $columns Array of columns to use with the table.
		 */
		public function get_columns() {

			$columns = array(

				'cb'          => '<input type="checkbox" />',

				'name'        => esc_html__( 'Name', 'wc_pos' ),

				'created_at'  => esc_html__( 'Created At', 'wc_pos' ),

				'modified_at' => esc_html__( 'Modified At', 'wc_pos' ),

			);

			return apply_filters( 'wkwcpos_modify_invoice_columns', $columns );
		}

		/**
		 * Default columns.
		 *
		 * @param array  $item Columns array.
		 * @param string $column_name Column name.
		 */
		public function column_default( $item, $column_name ) {

			switch ( $column_name ) {
				case 'id':
				case 'name':
				case 'created_at':
				case 'modified_at':
					return $item[ $column_name ];

				default:
					return $item[ $column_name ];
			}
		}

		/**
		 * Decide which columns to activate the sorting functionality on.
		 *
		 * @return array $sortable Array of columns that can be sorted by the user.
		 */
		public function get_sortable_columns() {

			return array(
				'name'        => array( 'name', true ),
				'created_at'  => array( 'created_at', true ),
				'modified_at' => array( 'modified_at', true ),
			);
		}

		/**
		 * Get hidden columns function.
		 *
		 * @return array hidden columns.
		 */
		public function get_hidden_columns() {

			return array();
		}

		/**
		 * Checkbox column function
		 *
		 * @param array $item Data.
		 */
		public function column_cb( $item ) {

			return sprintf( '<input type="checkbox" name="id[]" value="%d" />', $item['id'], $item['id'] );
		}

		/**
		 * Table data function.
		 */
		private function table_data() {

			$data = array();

			$perpage = get_option( 'posts_per_page', true );

			$paged = $this->get_pagenum();

			$offset = ( $paged - 1 ) * $perpage;

			$search = filter_input( INPUT_POST, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			$search = ! empty( $search ) ? sanitize_text_field( $search ) : '';

			$invoices = $this->invoice_helper->wkwcpos_get_all_invoice_templates( $search, $perpage, $offset );

			if ( ! empty( $invoices ) ) {
				foreach ( $invoices as $invoice ) {
					$data[] = array(
						'id'          => $invoice['id'],
						'name'        => $invoice['name'],
						'created_at'  => date_i18n( 'F j, Y H:i:s', strtotime( $invoice['created_at'] ) ),
						'modified_at' => date_i18n( 'F j, Y H:i:s', strtotime( $invoice['modified_at'] ) ),
					);
				}
			}

			return apply_filters( 'wkwcpos_modify_invoice_list_data', $data, $invoices );
		}

		/**
		 * Column name function.
		 *
		 * @param array $item Data of particular column.
		 */
		public function column_name( $item ) {
			$page    = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$actions = array(
				'edit'   => sprintf( '<a href="admin.php?page=%s&action=edit&id=%d">%s</a>', sanitize_text_field( $page ), sanitize_text_field( $item['id'] ), esc_html__( 'Edit', 'wc_pos' ) ),
				'delete' => sprintf( '<a href="admin.php?page=%s&action=delete&id=%d">%s</a>', sanitize_text_field( $page ), sanitize_text_field( $item['id'] ), esc_html__( 'Delete', 'wc_pos' ) ),
			);
			return sprintf( '%1$s %2$s', $item['name'], $this->row_actions( $actions ) );
		}

		/**
		 * Bulk actions on list.
		 *
		 * @return array $actions Bulk action list.
		 */
		public function get_bulk_actions() {
			$actions = array(
				'delete' => esc_html__( 'Delete', 'wc_pos' ),
			);
			return $actions;
		}

		/**
		 * Process bulk actions.
		 */
		public function process_bulk_action() {
			$pos_nonce = filter_input( INPUT_POST, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $pos_nonce ) && $this->current_action() && wp_verify_nonce( $pos_nonce, '_pos_nonce_action' ) ) {
				$action = filter_input( INPUT_POST, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				if ( empty( $action ) ) {
					$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				}
				$ids = filter_input( INPUT_POST, 'id', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
				$id  = filter_input( INPUT_GET, 'id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				if ( ! empty( $action ) && 'delete' === $action ) {
					$success = false;
					if ( ! empty( $ids ) && is_array( $ids ) ) {
						foreach ( $ids as $invoice_id ) {
							$success = $this->invoice_helper->wkwcpos_delete_invoice_template( $invoice_id );
						}
					} elseif ( ! empty( $id ) ) {
						$success = $this->invoice_helper->wkwcpos_delete_invoice_template( $id );
					}

					if ( $success ) {
						$message = esc_html__( 'Invoice deleted successfully', 'wc_pos' );
						$this->error_obj->set_error_code( 0 );
						$this->error_obj->wk_wc_pos_print_notification( $message );
					} else {
						$message = esc_html__( 'Not a Valid Invoice.', 'wc_pos' );
						$this->error_obj->set_error_code( 1 );
						$this->error_obj->wk_wc_pos_print_notification( $message );
					}
				}
			}
		}
	}

}

$wc_pos_list = new WKWCPOS_Invoice_Template_List();
$wc_pos_list->prepare_items();
$page_data = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
?>
<div class="wrap">
	<h1><?php esc_html_e( 'Invoice Templates', 'wc_pos' ); ?> <a href="<?php echo esc_url( admin_url( 'admin.php?page=wc-pos-invoice-templates&action=add' ) ); ?>" class="page-title-action pos_button_css"><?php esc_html_e( 'Add New', 'wc_pos' ); ?></a></h1>
	<form method="POST">
		<input type="hidden" name="page" value="<?php echo esc_attr( $page_data ); ?>" />
		<?php
			wp_nonce_field( '_pos_nonce_action', '_pos_nonce', false );
			$wc_pos_list->search_box( esc_html__( 'Search', 'wc_pos' ), 'search-template' );
			$wc_pos_list->display();
		?>
	</form>
</div>
