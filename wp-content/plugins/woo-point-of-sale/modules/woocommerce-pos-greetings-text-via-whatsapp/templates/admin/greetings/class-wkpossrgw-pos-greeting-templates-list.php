<?php
/**
 * Greetings list template.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */
namespace POSADDONSRGW\Templates\Admin\Greetings;

use POSADDONSRGW\Helper\Greeting;

use POSADDONSRGW\Inc\Wkpossrgw_Errors;


if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'Wkpossrgw_Pos_Greeting_Templates_List' ) ) {

	/**
	 * Gettings List template class.
	 */
	class Wkpossrgw_Pos_Greeting_Templates_List extends \WP_List_Table {
		/**
		 * Greeting Object.
		 *
		 * @var object $greeting_obj Greeting Object.
		 */
		public $greeting_obj = '';

		/**
		 * Error Object.
		 *
		 * @var object $wkpossrgw_error Error Object.
		 */
		public $wkpossrgw_error = '';

		/**
		 * Constructor.
		 */
		public function __construct() {

			parent::__construct(
				array(

					'singular' => esc_html__( 'POS Greeting Template List', 'wk-pos-srgw' ),
					'plural'   => esc_html__( 'POS Greeting Templates List', 'wk-pos-srgw' ),
					'ajax'     => false,

				)
			);
		}

		/**
		 * Prepare greeting items
		 *
		 * @return void
		 */
		public function prepare_items() {

			$this->greeting_obj = new Greeting\Wkpossrgw_Pos_Greeting_Queries();

			$this->wkpossrgw_error = new Wkpossrgw_Errors();

			$columns = $this->get_columns();

			$sortable = $this->get_sortable_columns();

			$hidden = $this->get_hidden_columns();

			$this->process_bulk_action();

			$data = $this->table_data();

			$search = '';
			if ( isset( $_POST ) && ! empty( $_POST ) ) {
				if ( isset( $_POST['wkpossrgw_nonce'] ) ) {
					if ( ! wp_verify_nonce( sanitize_text_field( $_POST['wkpossrgw_nonce'] ), 'wkpossrgw_nonce' ) ) {
						return;
					}
				}

				if ( isset( $_POST['s'] ) && ! empty( $_POST['s'] ) ) {
					$search = sanitize_text_field( $_POST['s'] );
				}
			}

			$total_items = $this->greeting_obj->wkpossrgw_get_all_greeting_by_search_count( $search );

			$screen  = get_current_screen();
			$perpage = $this->get_items_per_page( 'wkpossrgw_per_page', 20 );

			$this->_column_headers = array( $columns, $hidden, $sortable );

			if ( empty( $perpage ) || $perpage < 1 ) {
				$perpage = $screen->get_option( 'wkpossrgw_per_page', 'default' );
			}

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
		 * Define the columns that are going to be used in the table
		 *
		 * @return array $columns, the array of columns to use with the table
		 */
		public function get_columns() {

			$columns = array(

				'cb'       => '<input type="checkbox" />',

				'headings' => esc_html__( 'Headings', 'wk-pos-srgw' ),

				'template' => esc_html__( 'Templates', 'wk-pos-srgw' ),

				'status'   => esc_html__( 'Status', 'wk-pos-srgw' ),

			);

			return apply_filters( 'wkpossrgw_add_coloumn_greeting_templates_table', $columns );
		}

		/**
		 * Define table columns
		 *
		 * @param array  $item cloumn item.
		 * @param string $column_name cloumn name.
		 *
		 * @return string
		 */
		public function column_default( $item, $column_name ) {
			switch ( $column_name ) {
				case 'headings':
				case 'template':
				case 'status':
					return $item[ $column_name ];
				default:
					return $item[ $column_name ];
			}
		}

		/**
		 * Decide which columns to activate the sorting functionality on
		 *
		 * @return array $sortable, the array of columns that can be sorted by the user.
		 */
		public function get_sortable_columns() {
			return array(
				'headings' => array( 'headings', true ),
				'status'   => array( 'status', true ),
			);
		}

		/**
		 * Get hidden columns
		 *
		 * @return array
		 */
		public function get_hidden_columns() {
			return array();
		}

		/**
		 * Checkbox column
		 *
		 * @param array $item greeting row.
		 * @return string
		 */
		public function column_cb( $item ) {
			return sprintf( '<input type="checkbox" id="greeting_%s" name="greeting[]" value="%s" />', $item['id'], $item['id'] );
		}

		/**
		 * Greetings list table data
		 *
		 * @return array
		 */
		private function table_data() {
			$data    = array();
			$perpage = $this->get_items_per_page( 'wkpossrgw_per_page', 20 );
			$paged   = $this->get_pagenum();
			$offset  = ( $paged - 1 ) * $perpage;
			$search  = '';
			if ( isset( $_POST['wkpossrgw_nonce'] ) ) {
				if ( ! wp_verify_nonce( sanitize_text_field( $_POST['wkpossrgw_nonce'] ), 'wkpossrgw_nonce' ) ) {
					return;
				}
			}
			if ( isset( $_POST['s'] ) && ! empty( $_POST['s'] ) ) {
				$search = sanitize_text_field( $_POST['s'] );
			}
			$wkpossrgw_greetings = $this->greeting_obj->wkpossrgw_get_all_greeting_by_search( $search, $offset, $perpage );

			if ( ! empty( $wkpossrgw_greetings ) ) :
				foreach ( $wkpossrgw_greetings as $wkpossrgw_value ) {
					$data[] = array(
						'id'       => $wkpossrgw_value->id,
						'headings' => $wkpossrgw_value->template_heading,
						'template' => html_entity_decode(
							$wkpossrgw_value->template_content,
							ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML401,
							'UTF-8'
						),
						'status'   => "<button class='pos-btn-green posever' disabled>" . ucfirst( $wkpossrgw_value->template_status ) . '</button>',
					);
				}
			endif;

			return apply_filters( 'wkpossrgw_add_custom_greeting_data', $data );
		}

		/**
		 * Column headings links
		 *
		 * @param array $item greeting row data.
		 * @return string
		 */
		public function column_headings( $item ) {

			$id = $item['id'];

			$actions = array(

				'edit'   => sprintf( '<a href="' . esc_url( 'admin.php?page=wkpossrgw-greeting-templates&action=edit&greeting_id=%s' ) . '">%s</a>', $item['id'], esc_html__( 'Edit', 'wk-pos-srgw' ) ),

				'delete' => sprintf( '<a href="' . esc_url( 'admin.php?page=wkpossrgw-greeting-templates&action=delete&greeting_id=%s' ) . '">%s</a>', $item['id'], esc_html__( 'Delete', 'wk-pos-srgw' ) ),

			);

			return sprintf( '%1$s %2$s', $item['headings'], $this->row_actions( $actions ) );
		}

		/**
		 * Greeting list bulk action
		 *
		 * @return array
		 */
		public function get_bulk_actions() {
			$actions = array(
				'enable'  => esc_html__( 'Enable', 'wk-pos-srgw' ),
				'disable' => esc_html__( 'Disable', 'wk-pos-srgw' ),
				'delete'  => esc_html__( 'Delete', 'wk-pos-srgw' ),

			);
			return $actions;
		}

		/**
		 * Process bulk acyions
		 *
		 * @return void
		 */
		public function process_bulk_action() {
			$error = new Wkpossrgw_Errors();

			if ( $this->current_action() === 'enable' || $this->current_action() === 'disable' ) {
				if ( isset( $_POST['wkpossrgw_nonce'] ) ) {
					if ( ! wp_verify_nonce( sanitize_text_field( $_POST['wkpossrgw_nonce'] ), 'wkpossrgw_nonce' ) ) {
						return;
					}
				}
				if ( isset( $_POST['greeting'] ) && ! empty( $_POST['greeting'] ) ) {
					if ( is_array( $_POST['greeting'] ) ) {
						$greetings = array_map( 'sanitize_text_field', wp_unslash( $_POST['greeting'] ) );

						$count = 0;

						foreach ( $greetings as $greeting_id ) {
							$result = $this->greeting_obj->wkpossrgw_update_greeting_status( $greeting_id, $this->current_action() );

							if ( $result ) {
								++$count;
							}
						}

						if ( $count ) {
							$error->set_error_code( 0 );

							$error->wkpossrgw_print_notification( $count . esc_html__( ' Greeting(s) status updated Successfully', 'wk-pos-srgw' ) );
						}
					}
				}
			} elseif ( $this->current_action() === 'delete' ) {
				if ( isset( $_GET['greeting_id'] ) && ! empty( intval( $_GET['greeting_id'] ) ) ) {
						$result = $this->greeting_obj->wkpossrgw_delete_greeting( sanitize_text_field( $_GET['greeting_id'] ) );

					if ( $result ) {
						$error->set_error_code( 0 );

						$error->wkpossrgw_print_notification( $result . esc_html__( ' Greeting(s) deleted Successfully', 'wk-pos-srgw' ) );
					}
				} elseif ( isset( $_POST['greeting'] ) && ! empty( $_POST['greeting'] ) ) {
					if ( is_array( $_POST['greeting'] ) ) {
						$greetings = array_map( 'sanitize_text_field', wp_unslash( $_POST['greeting'] ) );

						$count = 0;

						foreach ( $greetings as $greeting_id ) {
							$result = $this->greeting_obj->wkpossrgw_delete_greeting( $greeting_id );

							if ( $result ) {
								++$count;
							}
						}

						if ( $count ) {
							$error->set_error_code( 0 );

							$error->wkpossrgw_print_notification( $count . esc_html__( ' Greeting(s) deleted Successfully', 'wk-pos-srgw' ) );
						}
					}
				}
			}
		}
	}

}


$wkpossrgw_list = new Wkpossrgw_Pos_Greeting_Templates_List();
$wkpossrgw_list->prepare_items();
$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
?>
<div class="wrap">
	<h1><?php esc_html_e( 'POS Greeting Template List', 'wk-pos-srgw' ); ?>
	<a href="<?php echo esc_url( admin_url() . 'admin.php?page=wkpossrgw-greeting-templates&action=add' ); ?>" class="page-title-action"><?php esc_html_e( 'Add New', 'wk-pos-srgw' ); ?></a></h1>
	<form method="POST">
		<?php wp_nonce_field( 'wkpossrgw_nonce', 'wkpossrgw_nonce', true ); ?>
			<input type="hidden" name="page" value="<?php echo esc_attr( ( isset( $page ) ) ? sanitize_text_field( $page ) : '' ); ?>" />
		<?php
		$wkpossrgw_list->search_box( esc_html__( 'Search Template', 'wk-pos-srgw' ), 'search-id' );
		$wkpossrgw_list->display();
		?>
	</form>
</div>
