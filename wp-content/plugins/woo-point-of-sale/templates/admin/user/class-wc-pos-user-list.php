<?php
/**
 * POS User List.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\User;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_List_Table;
use WKWC_POS\Helper;
use WKWC_POS\Includes\WC_Pos_Errors;
use DateTime;
use WP_User;
use DateTimeZone;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'WC_Pos_User_List' ) ) {

	/**
	 * Pos user list class.
	 */
	class WC_Pos_User_List extends WP_List_Table {
		/**
		 * User helper object.
		 *
		 * @var object $user_obj User helper object.
		 */
		public $user_obj;

		/**
		 * Error helper object.
		 *
		 * @var object $error_obj Error helper object.
		 */
		public $error_obj;

		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {
			parent::__construct(
				array(
					'singular' => esc_html__( 'POS User List', 'wc_pos' ),
					'plural'   => esc_html__( 'POS User List', 'wc_pos' ),
					'ajax'     => false,
				)
			);
		}

		/**
		 * Prepare items.
		 *
		 * @return void
		 */
		public function prepare_items() {

			$this->user_obj = new Helper\User\WC_Pos_User_Helper();

			$this->error_obj = new WC_Pos_Errors();

			$columns = $this->get_columns();

			$sortable = $this->get_sortable_columns();

			$hidden = $this->get_hidden_columns();

			$this->process_bulk_action();

			$data = $this->table_data();

			$search = filter_input( INPUT_POST, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $search ) ) {
				$search = sanitize_text_field( $search );
			}

			$totalitems = $this->user_obj->pos_get_all_users_count( $search );

			$screen                = get_current_screen();
			$option                = $screen->get_option( 'per_page', 'option' );
			$user                  = get_current_user_ID();
			$perpage               = ( get_user_meta( $user, $option, true ) ) ? get_user_meta( $user, $option, true ) : 20;
			$this->_column_headers = array( $columns, $hidden, $sortable );

			usort( $data, array( $this, 'usort_reorder' ) );
			$totalpages = ceil( $totalitems / $perpage );
			$this->set_pagination_args(
				array(
					'total_items' => $totalitems,
					'total_pages' => $totalpages,
					'per_page'    => $perpage,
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
		 * @return int $result Result.
		 */
		public function usort_reorder( $a, $b ) {
			$orderby = filter_input( INPUT_GET, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order   = filter_input( INPUT_GET, 'order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$orderby = ( ! empty( $orderby ) ) ? sanitize_text_field( $orderby ) : 'date_created';
			$order   = ( ! empty( $order ) ) ? sanitize_text_field( $order ) : 'asc';
			$result  = strcmp( $a[ $orderby ], $b[ $orderby ] );
			return ( 'asc' === $order ) ? $result : -$result;
		}

		/**
		 * Define the columns that are going to be used in the table
		 *
		 * @return array $columns, the array of columns to use with the table
		 */
		public function get_columns() {
			$columns = array(
				'cb'           => '<input type="checkbox" />',
				'image'        => esc_html__( 'Image', 'wc_pos' ),
				'username'     => esc_html__( 'UserName', 'wc_pos' ),
				'outlet'       => esc_html__( 'Outlet', 'wc_pos' ),
				'status'       => esc_html__( 'Status', 'wc_pos' ),
				'date_created' => esc_html__( 'Date Created', 'wc_pos' ),
			);
			return apply_filters( 'wkwc_add_coloumn_user_table', $columns );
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
				case 'image':
				case 'username':
				case 'outlet':
				case 'status':
				case 'date_created':
					return $item[ $column_name ];

				default:
					return $item[ $column_name ];
			}
		}

		/**
		 * Decide which columns to activate the sorting functionality on
		 *
		 * @return array $sortable, the array of columns that can be sorted by the user
		 */
		public function get_sortable_columns() {
			return array(
				'username'     => array( 'username', true ),
				'outlet'       => array( 'outlet', true ),
				'date_created' => array( 'date_created', true ),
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
			return sprintf( '<input type="checkbox" id="user_%s" name="user[]" value="%s" />', $item['id'], $item['id'] );
		}

		/**
		 * Table data.
		 *
		 * @return array $data Table data.
		 */
		private function table_data() {
			global $wpdb;
			$data      = array();
			$time_zone = get_option( 'timezone_string' );
			$screen    = get_current_screen();
			$option    = $screen->get_option( 'per_page', 'option' );
			$user      = get_current_user_ID();
			$perpage   = ( get_user_meta( $user, $option, true ) ) ? get_user_meta( $user, $option, true ) : 20;
			$paged     = $this->get_pagenum();
			$offset    = ( $paged - 1 ) * $perpage;
			$search    = filter_input( INPUT_POST, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $search ) ) {
				$search = sanitize_text_field( $search );
			}
			$pos_users = $this->user_obj->pos_get_all_users( $search, $perpage, $offset );
			if ( ! empty( $pos_users ) ) :
				$pic = esc_url( WK_WC_POS_API . '/assets/images/17241-200.png' );
				foreach ( $pos_users as $u_value ) {
					$short_pic = get_user_meta( $u_value->ID, 'shr_pic', true );
					if ( ! empty( $short_pic ) ) {
						$pic = wp_upload_dir()['baseurl'] . $short_pic;
					} else {
						$pic = get_avatar_url( $u_value->ID );
					}
					$user_pic     = '<img src=';
					$user_pic    .= $pic;
					$user_pic    .= " alt='profile pic' class='image-url' width='50'>";
					$my_role      = $u_value->roles;
					$date_created = $u_value->user_registered;
					$username     = $u_value->user_login;
					$status       = '<button class="pos-btn-red posever" disabled>' . esc_html__( 'Deactive', 'wc_pos' ) . '</button>';
					$custom_rule  = apply_filters( 'wkwc_allow_other_user', false, $my_role );
					if ( empty( $my_role ) || ( ! empty( $my_role ) && ( in_array( 'pos_user', $my_role, true ) || $custom_rule ) ) ) {
						if ( 0 === (int) $u_value->data->user_status ) {
							$status = ' <button class="pos-btn-green posever" disabled > ' . esc_html__( 'Active', 'wc_pos' ) . '</button>';
						}
						if ( ! empty( $time_zone ) ) {
							$date = new DateTime( $date_created, new DateTimeZone( 'UTC' ) );
							$date->setTimezone( new DateTimeZone( $time_zone ) );
							$date_created = $date->format( 'l, d - M - y H:i:s T' );
						}
						$pos_outlet_id = $wpdb->get_row( $wpdb->prepare( "SELECT outlet_id FROM {$wpdb->prefix}woocommerce_pos_outlet_map where user_id=%d", $u_value->ID ) );
						$outlet        = '';
						if ( ! empty( $pos_outlet_id ) ) {
							$pos_outlet = $wpdb->get_row( $wpdb->prepare( "SELECT outlet_name FROM {$wpdb->prefix}woocommerce_pos_outlets where id=%d", $pos_outlet_id->outlet_id ) );
							if ( ! empty( $pos_outlet ) ) {
								$outlet = $pos_outlet->outlet_name;
							}
						}

						$data[] = array(
							'id'           => $u_value->ID,
							'image'        => $user_pic,
							'username'     => $username,
							'outlet'       => ! empty( $outlet ) ? $outlet : 'N / A',
							'status'       => $status,
							'date_created' => $date_created,
							'user_type'    => reset( $u_value->roles ),
						);
					}
				}
			endif;
			return apply_filters( 'add_custom_user_data', $data );
		}

		/**
		 * Column image.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_image( $item ) {
			$actions = array(
				'edit'   => sprintf( ' <a href=admin.php?page=pos-system&action=edit&pos_user=%s> %s </a>', $item['id'], esc_html__( 'Edit', 'wc_pos' ) ),
				'delete' => sprintf( ' <a href=admin.php?page=pos-system&action=delete&pos_user=%s>%s</a>', $item['id'], esc_html__( 'Delete', 'wc_pos' ) ),
			);
			return sprintf( ' %1$s %2$s', $item['image'], $this->row_actions( $actions ) );
		}

		/**
		 * Bulk actions on list.
		 *
		 * @return array $actions Bulk actions.
		 */
		public function get_bulk_actions() {
			$actions = array(
				'activate'   => esc_html__( 'Activate', 'wc_pos' ),
				'deactivate' => esc_html__( 'Deactivate', 'wc_pos' ),
				'delete'     => esc_html__( 'Delete', 'wc_pos' ),
			);

			return apply_filters( 'wkwcpos_modify_user_list_bulk_action', $actions );
		}

		/**
		 * Process bulk actions.
		 *
		 * @return void
		 */
		public function process_bulk_action() {
			$pos_nonce = filter_input( INPUT_POST, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $pos_nonce ) && $this->current_action() && wp_verify_nonce( $pos_nonce, '_pos_nonce_action' ) ) {
				global $wpdb;
				$activate_count   = 0;
				$deactivate_count = 0;
				$delete_count     = 0;
				$pos_users        = filter_input( INPUT_POST, 'user', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY );
				$action           = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				$pos_user         = filter_input( INPUT_GET, 'pos_user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
				if ( $this->current_action() === 'activate' ) {
					if ( ! empty( $pos_users ) && is_array( $pos_users ) ) {
						foreach ( $pos_users as $user_id ) {
							$response = $wpdb->update(
								$wpdb->prefix . 'users',
								array( 'user_status' => 0 ),
								array( 'ID' => $user_id ),
								array( '%d' ),
								array( '%d' ),
							);

							if ( $response ) {
								++$activate_count;
							}
						}
					}
				} elseif ( $this->current_action() === 'deactivate' ) {
					if ( ! empty( $pos_users ) && is_array( $pos_users ) ) {
						foreach ( $pos_users as $user_id ) {
							$response = $wpdb->update(
								$wpdb->prefix . 'users',
								array( 'user_status' => 1 ),
								array( 'ID' => $user_id ),
								array( '%d' ),
								array( '%d' ),
							);
							if ( $response ) {
								++$deactivate_count;
							}
						}
					}
				} elseif ( 'delete' === $this->current_action() ) {
					if ( ! empty( $pos_users ) && is_array( $pos_users ) ) {
						foreach ( $pos_users as $user_id ) {
							$user = get_user_by( 'ID', (int) $user_id );
							if ( ! empty( $user ) && in_array( 'pos_user', (array) $user->roles, true ) ) {
								$response = wp_delete_user( $user_id );
								// check if pos user have outlet assigned.
								$pos_outlet_id = $wpdb->get_row( $wpdb->prepare( "SELECT outlet_id FROM {$wpdb->prefix}woocommerce_pos_outlet_map WHERE user_id=%d", intval( $user_id ) ) );

								if ( $pos_outlet_id ) {
									$wpdb->update(
										$wpdb->prefix . 'woocommerce_pos_outlet_map',
										array(
											'user_id' => 0,
										),
										array(
											'outlet_id' => $pos_outlet_id->outlet_id,
											'user_id'   => $user_id,
										)
									);
								}
							}
							++$delete_count;
						}
					}
				}

				if ( isset( $action ) && 'delete' === $action && isset( $pos_user ) && ! empty( intval( $pos_user ) ) ) {
					$user = get_user_by( 'ID', $pos_user );
					if ( $user ) {
						if ( in_array( 'pos_user', (array) $user->roles, true ) ) {
							wp_delete_user( $pos_user );
							// check if pos user have outlet assigned.
							$pos_outlet_id = $wpdb->get_row( $wpdb->prepare( "SELECT outlet_id FROM {$wpdb->prefix}woocommerce_pos_outlet_map WHERE user_id=%d", intval( $pos_user ) ) );

							if ( $pos_outlet_id ) {
								$wpdb->update(
									$wpdb->prefix . 'woocommerce_pos_outlet_map',
									array(
										'user_id' => 0,
									),
									array(
										'outlet_id' => $pos_outlet_id->outlet_id,
										'user_id'   => $pos_user,
									)
								);
							}

							$message = esc_html__( 'User deleted successfully', 'wc_pos' );
							$this->error_obj->set_error_code( 1 );
							$this->error_obj->wk_wc_pos_print_notification( $message );
						} else {
							$message = esc_html__( 'Not a Valid POS User . ', 'wc_pos' );
							$this->error_obj->set_error_code( 0 );
							$this->error_obj->wk_wc_pos_print_notification( $message );
						}
					} else {
						$message = esc_html__( 'Not a Valid POS User . ', 'wc_pos' );
						$this->error_obj->set_error_code( 0 );
						$this->error_obj->wk_wc_pos_print_notification( $message );
					}
					wp_safe_redirect( admin_url( 'admin.php?page=pos-system' ) );
					exit( 0 );
				}

				if ( $activate_count > 0 ) {
					echo '<div class="notice notice-success is-dismissible">';
					echo '<p>' . esc_html( $activate_count ) . esc_html__( ' user(s) activated successfully.', 'wc_pos' ) . '</p>';
					echo '</div>';
				} elseif ( $deactivate_count > 0 ) {
					echo '<div class="notice notice-success is-dismissible">';
					echo '<p>' . esc_html( $deactivate_count ) . esc_html__( ' user(s) deactivated successfully.', 'wc_pos' ) . '</p>';
					echo '</div>';
				} elseif ( $delete_count > 0 ) {
					echo '<div class="notice notice-success is-dismissible">';
					echo '<p>' . esc_html( $delete_count ) . esc_html__( ' user(s) deleted successfully.', 'wc_pos' ) . '</p>';
					echo '</div>';
				}
			}
		}
	}
}

$wc_pos_list = new WC_Pos_User_List();
$wc_pos_list->prepare_items();

$page_name = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
?>
<div class="wrap">
	<h1><?php echo esc_html__( 'POS User list', 'wc_pos' ); ?> <a href="<?php echo esc_url( admin_url( 'admin.php?page=pos-system&action=add' ) ); ?>" class="page-title-action pos_button_css"><?php esc_html_e( 'Add New', 'wc_pos' ); ?></a></h1>
	<form method="POST">
		<input type="hidden" name="page" value="<?php echo esc_attr( $page_name ); ?>" />
		<?php
			wp_nonce_field( '_pos_nonce_action', '_pos_nonce', false );
			$wc_pos_list->search_box( esc_html__( 'Search Users', 'wc_pos' ), 'search-user' );
			$wc_pos_list->display();
		?>
	</form>
</div>
