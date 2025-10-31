<?php
/**
 * Products List Template.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Drawer;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_List_Table;
use WKWC_POS\Includes\WC_Pos_Errors;
use WKWC_POS\Helper\Drawer;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'WC_Pos_Drawer_List' ) ) {
	/**
	 * Products list class.
	 */
	class WC_Pos_Drawer_List extends WP_List_Table {
		/**
		 * Error object.
		 *
		 * @var object $error_obj Error object.
		 */
		protected $error_obj;

		/**
		 * Drawer helper object.
		 *
		 * @var object $drawer_helper WKWCPOS_Drawer_Helper object.
		 */
		protected $drawer_helper;

		/**
		 * Per page variable.
		 *
		 * @var integer $perpage Per page.
		 */
		protected $perpage = 20;

		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			parent::__construct(
				array(
					'singular' => esc_html__( 'POS Drawer List', 'wc_pos' ),
					'plural'   => esc_html__( 'POS Drawer List', 'wc_pos' ),
					'ajax'     => false,
				)
			);

			$this->drawer_helper = new Drawer\WKWCPOS_Drawer_Helper();
			$this->error_obj     = new WC_Pos_Errors();
		}

		/**
		 * Prepare item.
		 *
		 * @return void
		 */
		public function prepare_items() {
			$columns       = $this->get_columns();
			$sortable      = $this->get_sortable_columns();
			$hidden        = $this->get_hidden_columns();
			$this->perpage = $this->get_items_per_page( 'drawer_per_page', 20 );
			$this->process_bulk_action();
			$search                = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search_query          = ! empty( $search ) ? sanitize_text_field( $search ) : '';
			$total_items           = $this->drawer_helper->wkwcpos_get_all_drawers_count( $search_query );
			$data                  = $this->table_data();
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
		 * Usort function.
		 *
		 * @param string $a First argument.
		 * @param string $b Second argument.
		 *
		 * @return int $result Result.
		 */
		public function usort_reorder( $a, $b ) {
			$orderby = filter_input( INPUT_GET, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$date    = filter_input( INPUT_GET, 'date', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$orderby = ( ! empty( $orderby ) ) ? sanitize_text_field( $orderby ) : 'outlet';
			$order   = ( ! empty( $date ) ) ? sanitize_text_field( $date ) : 'asc';
			$result  = strcmp( $a[ $orderby ], $b[ $orderby ] );

			return ( 'asc' === $order ) ? $result : -$result;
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
		 * Define the columns that are going to be used in the table.
		 *
		 * @return array $columns, the array of columns to use with the table
		 */
		public function get_columns() {
			$columns = array(
				'cb'             => '<input type="checkbox" />',
				'outlet'         => esc_html__( 'Outlet', 'wc_pos' ),
				'card_amount'    => esc_html__( 'Card Amount', 'wc_pos' ),
				'cash_amount'    => esc_html__( 'Cash Amount', 'wc_pos' ),
				'opening_amount' => esc_html__( 'Opening Amount', 'wc_pos' ),
				'closing_amount' => esc_html__( 'Closing Amount', 'wc_pos' ),
				'date'           => esc_html__( 'Date', 'wc_pos' ),
				'remark'         => esc_html__( 'Remark', 'wc_pos' ),
			);
			return apply_filters( 'wkwcpos_modify_drawer_list_column', $columns );
		}

		/**
		 * Column default function.
		 *
		 * @param array  $item Item.
		 * @param string $column_name Column name.
		 *
		 * @return string
		 */
		public function column_default( $item, $column_name ) {
			switch ( $column_name ) {
				case 'outlet':
				case 'card_amount':
				case 'cash_amount':
				case 'opening_amount':
				case 'closing_amount':
				case 'date':
				case 'remark':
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
				'date' => array( 'date', true ),
			);
		}

		/**
		 * Column cb.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_cb( $item ) {

			return sprintf( '<input type="checkbox" id="pos_drawer_%s" name="pos_drawer[]" value="%s" />', $item['id'], $item['id'] );
		}

		/**
		 * Table data.
		 *
		 * @return array $data Table data.
		 */
		private function table_data() {
			$paged  = filter_input( INPUT_GET, 'paged', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $paged ) ) {
				$page = intval( sanitize_text_field( $paged ) );
			} else {
				$page = 1;
			}
			$search_query = ! empty( $search ) ? sanitize_text_field( $search ) : '';
			$data         = array();
			$drawer_data  = $this->drawer_helper->wkwcpos_get_all_drawers_data( $page, $this->perpage, $search_query );
			if ( ! empty( $drawer_data ) ) {
				foreach ( $drawer_data as $key => $d_data ) {
					$outlet_url   = add_query_arg(
						array(
							'page'          => 'pos-outlets',
							'outlet_action' => 'edit',
							'outlet_id'     => $d_data['outlet_id'],
						),
						admin_url( 'admin.php' )
					);
					$arr          = array(
						'a' => array(
							'href'   => array(),
							'class'  => array(),
							'target' => array(),
						),
					);
					$arg          = apply_filters(
						'wkwcpos_update_currency_format',
						array(
							'currency' => get_option( 'woocommerce_currency' ),
						),
						(int) $d_data['outlet_id']
					);
					$data[ $key ] = array(
						'id'             => $d_data['t_id'],
						'outlet'         => sprintf( wp_kses( "<a href='%s' target='_blank'>%s</a>", $arr ), $outlet_url, esc_html( $d_data['outlet_name'] ) ),
						'card_amount'    => wc_price( $d_data['card_amount'], $arg ),
						'cash_amount'    => wc_price( $d_data['cash_amount'], $arg ),
						'opening_amount' => wc_price( $d_data['opening_amount'], $arg ),
						'closing_amount' => wc_price( $d_data['closing_amount'], $arg ),
						'date'           => wp_date( get_option( 'date_format', 'F j, Y' ), strtotime( $d_data['date'] ) ),
						'remark'         => ! empty( $d_data['remark'] ) ? $d_data['remark'] : 'N/A',
					);
				}
			}
			return apply_filters( 'wkwcpos_modify_drawer_list_data', $data );
		}

		/**
		 * Bulk actions on list.
		 *
		 * @return array
		 */
		public function get_bulk_actions() {
			return apply_filters(
				'wkwcpos_add_bulk_action_in_drawer_page',
				array(
					'get_email' => esc_html__( 'Drawer Report', 'wc_pos' ),
				)
			);
		}

		/**
		 * Process bulk actions.
		 *
		 * @return void
		 */
		public function process_bulk_action() {
			$pos_nonce = filter_input( INPUT_GET, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $pos_nonce ) && $this->current_action() && wp_verify_nonce( $pos_nonce, '_pos_nonce_action' ) ) {
				$drawer_ids = filter_input( INPUT_GET, 'pos_drawer', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
				do_action( 'wkwcpos_custom_bulk_action_in_product_page', $_GET, $this );
				if ( ! empty( $drawer_ids ) && is_array( $drawer_ids ) ) {
					$redirect_url = admin_url( 'admin.php?page=pos-drawer&action=mail_sended' );
					foreach ( $drawer_ids as $d_id ) {
						// send email to admin.
						$drawer_data = $this->drawer_helper->wkwcpos_get_all_drawers_data_by_id( $d_id );
						if ( ! empty( $drawer_data ) ) {
							$drawer_data                 = $drawer_data[0];
							$drawer_data['sender_email'] = get_option( 'admin_email', '' );
							$drawer_data['admin_email']  = get_option( 'admin_email', '' );
							do_action( 'wkwcpos_drawer_email', $drawer_data );
						}
					}
					wp_safe_redirect( $redirect_url );
					exit();
				}
			}
		}

		/**
		 * Column product name function.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_outlet( $item ) {
			$actions = apply_filters(
				'wkwcpos_add_coloum_drawer_action',
				array(
					'get_email' => sprintf( '<a href="' . admin_url( 'admin.php?page=pos-drawer&action=sent_mail&pos_drawer=%d' ) . '" class="send-email" data-title="%s">%s</a>', $item['id'], get_the_title( $item['id'] ), esc_html__( 'Drawer Report', 'wc_pos' ) ),
				),
				$item
			);
			return sprintf( '%1$s %2$s', $item['outlet'], $this->row_actions( $actions ) );
		}
	}
}
$wcpos_drawer_list = new WC_Pos_Drawer_List();
$wcpos_drawer_list->prepare_items();

$action_name = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
$page_name   = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
$drawer_id   = filter_input( INPUT_GET, 'pos_drawer', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

if ( ! empty( $page_name ) && ! empty( $action_name ) && ! empty( $drawer_id ) && 'pos-drawer' === $page_name && 'sent_mail' === $action_name ) {
	$drawer_helper = new Drawer\WKWCPOS_Drawer_Helper();
	$drawer_data   = $drawer_helper->wkwcpos_get_all_drawers_data_by_id( $drawer_id );
	if ( ! empty( $drawer_data ) && 'sent_mail' === $action_name ) {
		$drawer_data                 = $drawer_data[0];
		$drawer_data['sender_email'] = get_option( 'admin_email', '' );
		$drawer_data['admin_email']  = get_option( 'admin_email', '' );
		do_action( 'wkwcpos_drawer_email', $drawer_data );
		$redirect_url = admin_url( 'admin.php?page=pos-drawer&action=mail_sended' );
		wp_safe_redirect( $redirect_url );
		exit();
	}
}
if ( ! empty( $page_name ) && ! empty( $action_name ) && 'pos-drawer' === $page_name && 'mail_sended' === $action_name ) {
	$error_obj    = new WC_Pos_Errors();
	$message      = esc_html__( 'Drawer Email Sent Successfully', 'wc_pos' );
	$redirect_url = esc_url( admin_url( 'admin.php?page=pos-drawer' ) );
	$error_obj->set_error_code( 0 );
	$error_obj->wk_wc_pos_print_notification( $message );
}
?>
<div class="wrap">
	<h1><?php esc_html_e( 'Drawers List', 'wc_pos' ); ?></h1>
	<form method="GET">
		<input type="hidden" name="page" value="<?php echo esc_attr( $page_name ); ?>" />
		<?php
			wp_nonce_field( '_pos_nonce_action', '_pos_nonce', false );
			$wcpos_drawer_list->search_box( esc_html__( 'Search Drawers', 'wc_pos' ), 'search-drawers' );
			$wcpos_drawer_list->display();
		?>
	</form>
</div>
