<?php
/**
 * POS customer list report admin class file.
 *
 * @package WooCommerce Point of Sale
 * @version 2.1.0
 */

namespace WKWC_POS\Templates\Admin\Reports;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_User_Query;
use WP_List_table;
use WKWC_POS\Helper\Outlet\WC_Pos_Outlet_Helper;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

/**
 * POS customer list report admin class.
 */
class WC_Pos_Report_Customer_List extends WP_List_Table {
	/**
	 * Database object.
	 *
	 * @var object $db Worderpress database object.
	 */
	public $db;

	/**
	 * Pos operator.
	 *
	 * @var string $pos_operator Operator like '=', '>', '<' etc.
	 */
	public $pos_operator = '';

	/**
	 * POS outlet id.
	 *
	 * @var int $outlet_id POS outlet id.
	 */
	public $outlet_id;

	/**
	 * POS payment operator.
	 *
	 * @var string $pos_pay_operator Operator like '=', '>', '<' etc.
	 */
	public $pos_pay_operator = '';

	/**
	 * POS payment method.
	 *
	 * @var string $pos_payment POS payment method.
	 */
	public $pos_payment = '';

	/**
	 * POS outlet map table name.
	 *
	 * @var string $outlet_map_table POS outlet map table name.
	 */
	public $outlet_map_table = '';

	/**
	 * POS outlet table name.
	 *
	 * @var string $outlet_table POS outlet table name.
	 */
	public $outlet_table = '';

	/**
	 * Outlet helper class.
	 *
	 * @var object $outlet_helper Oulet helper class object.
	 */
	public $outlet_helper;


	/**
	 * Constructor of the class.
	 */
	public function __construct() {
		global $wpdb;
		$this->db               = $wpdb;
		$this->outlet_map_table = $this->db->prefix . 'woocommerce_pos_outlet_map';
		$this->outlet_table     = $this->db->prefix . 'woocommerce_pos_outlets';
		$this->outlet_helper    = new WC_Pos_Outlet_Helper();

		parent::__construct(
			array(
				'singular' => 'customer',
				'plural'   => 'customers',
				'ajax'     => false,
			)
		);
		$outlet_id = filter_input( INPUT_GET, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$payment   = filter_input( INPUT_GET, 'payment', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		if ( isset( $outlet_id ) && ! empty( $outlet_id ) && (int) $outlet_id > 0 ) {
			$this->outlet_id    = (int) sanitize_text_field( $outlet_id );
			$this->pos_operator = '=';
		} else {
			$this->outlet_id    = 0;
			$this->pos_operator = '>';
			$this->outlet_id    = apply_filters( 'wkwcpos_change_user_value', $this->outlet_id );
			$this->pos_operator = apply_filters( 'wkwcpos_change_user_operatior_value', $this->pos_operator );
		}

		if ( isset( $payment ) && ! empty( $payment ) ) {
			$this->pos_payment      = $payment;
			$this->pos_pay_operator = '=';
		} else {
			$this->pos_payment      = esc_html__( 'All Method', 'wc_pos' );
			$this->pos_pay_operator = '!=';
		}
	}

	/**
	 * No customers found text.
	 */
	public function no_items() {
		esc_html_e( 'No customers found.', 'wc_pos' );
	}

	/**
	 * Output the report.
	 */
	public function output_report() {
		$this->prepare_items();
		$nonce       = filter_input( INPUT_GET, '_wpnonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$link_orders = filter_input( INPUT_GET, 'link_orders', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$refresh     = filter_input( INPUT_GET, 'refresh', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		echo '<div id="poststuff" class="woocommerce-reports-wide">';

		if ( ! empty( $link_orders ) && ! empty( $nonce ) && wp_verify_nonce( $nonce, 'link_orders' ) ) {
			$linked = wc_update_new_customer_past_orders( absint( $link_orders ) );

			/* translators: %s Previous order linked */
			$linked_text = ( intval( $linked ) === 1 )
			? esc_html( sprintf( '%s previous order linked', intval( $linked ) ) )
			: esc_html( sprintf( '%s previous orders linked', intval( $linked ) ) );

			echo '<div class="updated"><p>' . wp_kses_post( $linked_text ) . '</p></div>';
		}

		if ( ! empty( $refresh ) && wp_verify_nonce( $nonce, 'refresh' ) ) {
			$user_id = absint( $refresh );
			$user    = get_user_by( 'id', $user_id );

			delete_user_meta( $user_id, '_money_spent' );
			delete_user_meta( $user_id, '_order_count' );

			/* translators: %s User display name */
			echo '<div class="notice notice-success is-dismissible"><p>' . wp_sprintf( esc_html__( 'Refreshed stats for %s', 'wc_pos' ), esc_html( $user->display_name ) ) . '</p></div>';
		}

		$outlets = $this->outlet_helper->pos_get_all_outlets();
		echo "<form action='' method = 'GET' style='float: left;margin: 5px;'>";
		echo '<div><strong>' . esc_html__( 'Select Outlet', 'wc_pos' ) . '</strong></div>';
		echo '<select name="outlet_id">';
		echo '<option value="0">' . esc_html__( 'All Outlet', 'wc_pos' ) . '</option>';

		foreach ( $outlets as $outlet ) {
			$current_outlet_id = $outlet->id;
			$outlet_name       = $outlet->outlet_name;

			echo '<option value="' . intval( $current_outlet_id ) . '" ' . selected( intval( $this->outlet_id ), intval( $current_outlet_id ), true ) . '>' . esc_html( $outlet_name ) . '</option>';
		}
		echo '</select>';
		echo '<span> </span>';
		echo '<input type="submit" class ="button" value = "' . esc_html__( 'Apply', 'wc_pos' ) . '"> ';
		echo "<input type='hidden' value='wc-pos-reports' name='page'>";
		echo "<input type='hidden' value='customer' name='tab'>";

		$this->search_box( esc_html__( 'Search customers', 'wc_pos' ), 'customer_search' );
		$this->display();
		echo '</form>';
		echo '</div>';
	}

	/**
	 * Default columns
	 *
	 * @param WP_User $user User object.
	 * @param string  $column_name Column name.
	 *
	 * @return string
	 */
	public function column_default( $user, $column_name ) {
		switch ( $column_name ) {
			case 'customer_name':
				if ( $user->last_name && $user->first_name ) {
					return $user->last_name . ', ' . $user->first_name;
				} else {
					return '-';
				}

				// no break.
			case 'username':
				return $user->user_login;

			case 'location':
				$state_code   = get_user_meta( $user->ID, 'billing_state', true );
				$country_code = get_user_meta( $user->ID, 'billing_country', true );
				$state        = isset( WC()->countries->states[ $country_code ][ $state_code ] ) ? WC()->countries->states[ $country_code ][ $state_code ] : $state_code;
				$country      = isset( WC()->countries->countries[ $country_code ] ) ? WC()->countries->countries[ $country_code ] : $country_code;
				$value        = '';

				if ( $state ) {
					$value .= $state . ', ';
				}
				$value .= $country;
				if ( $value ) {
					return $value;
				} else {
					return '-';
				}

				// no break.
			case 'email':
				return '<a href="mailto:' . $user->user_email . '">' . $user->user_email . '</a>';

			case 'spent':
				$currency_arg = apply_filters(
					'wkwcpos_update_report_currency_format',
					array(
						'currency' => get_option( 'woocommerce_currency' ),
					),
					(int) $user->ID
				);
				return wc_price( $this->wc_get_customer_total_pos_spent( $user->ID ), $currency_arg );

			case 'orders':
				return $this->wc_get_customer_pos_order_count( $user->ID );

			case 'last_order':
				$last_order = $this->wc_get_customer_pos_order_last_date( $user->ID );
				if ( ! empty( $last_order ) ) {
					$date = date_i18n( 'F j, Y', strtotime( $last_order['last_date'] ) );
					return '<a href="' . admin_url( 'post.php?post=' . $last_order['order_id'] . '&action=edit' ) . '">' . _x( '#', 'hash before order number', 'wc_pos' ) . $last_order['order_id'] . '</a> &ndash; ' . $date;
				} else {
					return '-';
				}
				break;

			case 'wc_actions':
				ob_start();
				?><p>
					<?php
					do_action( 'woocommerce_admin_user_actions_start', $user );
					$actions            = array();
					$actions['refresh'] = array(
						'url'    => wp_nonce_url( add_query_arg( 'refresh', $user->ID ), 'refresh' ),
						'name'   => esc_html__( 'Refresh stats', 'wc_pos' ),
						'action' => 'refresh',
					);
					$actions['edit']    = array(
						'url'    => admin_url( 'user-edit.php?user_id=' . $user->ID ),
						'name'   => esc_html__( 'Edit', 'wc_pos' ),
						'action' => 'edit',
					);
					$orders             = wc_get_orders(
						array(
							'limit'    => 1,
							'status'   => array_map( 'wc_get_order_status_name', wc_get_is_paid_statuses() ),
							'customer' => array( array( 0, $user->user_email ) ),
						)
					);
					if ( $orders ) {
						$actions['link'] = array(
							'url'    => wp_nonce_url( add_query_arg( 'link_orders', $user->ID ), 'link_orders' ),
							'name'   => esc_html__( 'Link previous orders', 'wc_pos' ),
							'action' => 'link',
						);
					}
					$actions = apply_filters( 'woocommerce_admin_user_actions', $actions, $user );
					foreach ( $actions as $action ) {
						printf( '<a class="button tips %s" href="%s" data-tip="%s">%s</a>', esc_attr( $action['action'] ), esc_url( $action['url'] ), esc_attr( $action['name'] ), esc_attr( $action['name'] ) );
					}
					do_action( 'woocommerce_admin_user_actions_end', $user );
					?>
				</p>
				<?php
				$user_actions = ob_get_contents();
				ob_end_clean();
				return $user_actions;
		}

		return '';
	}

	/**
	 * Get customer total spent.
	 *
	 * @param int $user_id User id.
	 *
	 * @return float $total_spents Total spents.
	 */
	public function wc_get_customer_total_pos_spent( $user_id ) {
		$total_spents = 0;
		if ( wkwc_is_hpos_enabled() ) {
			$query = $this->db->prepare( "SELECT SUM(pos_stats.total_sales) as total_sale FROM {$this->db->prefix}woocommerce_pos_order_stats as pos_stats RIGHT JOIN {$this->db->prefix}wc_orders as wc_orders ON pos_stats.order_id= wc_orders.id AND pos_stats.status = wc_orders.status WHERE pos_stats.customer_id=%d ", $user_id );
		} else {
			$query = $this->db->prepare( "SELECT SUM(pos_stats.total_sales) as total_sale FROM {$this->db->prefix}woocommerce_pos_order_stats as pos_stats RIGHT JOIN {$this->db->posts} as posts ON pos_stats.order_id= posts.ID AND pos_stats.status = posts.post_status WHERE pos_stats.customer_id=%d", $user_id );
		}
		if ( ! empty( $this->outlet_id ) ) {
				$query .= $this->db->prepare( ' AND pos_stats.outlet_id=%d', $this->outlet_id );
		}
		$total_spents = $this->db->get_var( $query );
		return (float) $total_spents;
	}

	/**
	 * Get pos orders count of the customer.
	 *
	 * @param int $user_id Customer id.
	 *
	 * @return int $count Order count.
	 */
	public function wc_get_customer_pos_order_count( $user_id ) {
		$total_orders = 0;
		if ( wkwc_is_hpos_enabled() ) {
			$query = $this->db->prepare( "SELECT COUNT(*) as total_orders FROM {$this->db->prefix}woocommerce_pos_order_stats as pos_stats RIGHT JOIN {$this->db->prefix}wc_orders as wc_orders ON pos_stats.order_id= wc_orders.id AND pos_stats.status = wc_orders.status WHERE pos_stats.customer_id=%d ", $user_id );
		} else {
			$query = $this->db->prepare( "SELECT  COUNT(*) as total_orders FROM {$this->db->prefix}woocommerce_pos_order_stats as pos_stats RIGHT JOIN {$this->db->posts} as posts ON pos_stats.order_id= posts.ID AND pos_stats.status = posts.post_status WHERE pos_stats.customer_id=%d", $user_id );
		}
		if ( ! empty( $this->outlet_id ) ) {
				$query .= $this->db->prepare( ' AND pos_stats.outlet_id=%d', $this->outlet_id );
		}
		$total_orders = $this->db->get_var( $query );
		return (float) $total_orders;
	}

	/**
	 * Get customer's last order data.
	 *
	 * @param int $user_id Customer id.
	 *
	 * @return array $last_order Last order data.
	 */
	public function wc_get_customer_pos_order_last_date( $user_id ) {
		$last_order = array();
		if ( wkwc_is_hpos_enabled() ) {
			$query = $this->db->prepare( "SELECT pos_stats.date_created as last_date, pos_stats.order_id as order_id FROM {$this->db->prefix}woocommerce_pos_order_stats as pos_stats RIGHT JOIN {$this->db->prefix}wc_orders as wc_orders ON pos_stats.order_id= wc_orders.id AND pos_stats.status = wc_orders.status WHERE pos_stats.customer_id=%d", $user_id );
		} else {
			$query = $this->db->prepare( "SELECT  pos_stats.date_created as last_date,  pos_stats.order_id as order_id FROM {$this->db->prefix}woocommerce_pos_order_stats as pos_stats RIGHT JOIN {$this->db->posts} as posts ON pos_stats.order_id= posts.ID AND pos_stats.status = posts.post_status WHERE pos_stats.customer_id=%d", $user_id );
		}
		if ( ! empty( $this->outlet_id ) ) {
				$query .= $this->db->prepare( ' AND pos_stats.outlet_id=%d', $this->outlet_id );
		}
		$query     .= ' ORDER BY pos_stats.order_id DESC';
		$last_order = $this->db->get_row( $query, ARRAY_A );
		return $last_order;
	}

	/**
	 * Get columns.
	 *
	 * @return array $columns Columns.
	 */
	public function get_columns() {
		$columns = array(
			'customer_name' => esc_html__( 'Name (Last, First)', 'wc_pos' ),
			'username'      => esc_html__( 'Username', 'wc_pos' ),
			'email'         => esc_html__( 'Email', 'wc_pos' ),
			'location'      => esc_html__( 'Location', 'wc_pos' ),
			'orders'        => esc_html__( 'Orders', 'wc_pos' ),
			'spent'         => esc_html__( 'Money spent', 'wc_pos' ),
			'last_order'    => esc_html__( 'Last order', 'wc_pos' ),
			'wc_actions'    => esc_html__( 'Actions', 'wc_pos' ),
		);

		return $columns;
	}

	/**
	 * Order users by name.
	 *
	 * @param WP_User_Query $query Wp user query.
	 *
	 * @return WP_User_Query
	 */
	public function order_by_last_name( $query ) {
		$search = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$s      = ! empty( $search ) ? sanitize_text_field( stripslashes( $search ) ) : '';

		$query->query_from   .= " LEFT JOIN {$this->db->usermeta} as meta2 ON ({$this->db->users}.ID = meta2.user_id) ";
		$query->query_where  .= " AND meta2.meta_key = 'last_name' ";
		$query->query_orderby = ' ORDER BY meta2.meta_value, user_login ASC ';

		if ( $s ) {
			$query->query_from   .= " LEFT JOIN {$this->db->usermeta} as meta3 ON ({$this->db->users}.ID = meta3.user_id)";
			$query->query_where  .= " AND ( user_login LIKE '%" . esc_sql( str_replace( '*', '', $s ) ) . "%' OR user_nicename LIKE '%" . esc_sql( str_replace( '*', '', $s ) ) . "%' OR meta3.meta_value LIKE '%" . esc_sql( str_replace( '*', '', $s ) ) . "%' ) ";
			$query->query_orderby = ' GROUP BY ID ' . $query->query_orderby;
		}

		return $query;
	}

	/**
	 * Prepare customer list items.
	 */
	public function prepare_items() {
		$current_page = absint( $this->get_pagenum() );
		$per_page     = 20;

		/*
		 * Init column headers.
		 */
		$this->_column_headers = array( $this->get_columns(), array(), $this->get_sortable_columns() );
		add_action( 'pre_user_query', array( $this, 'order_by_last_name' ) );
		$query       = new WP_User_Query(
			array(
				'role'   => 'customer',
				'number' => $per_page,
				'offset' => ( $current_page - 1 ) * $per_page,
			)
		);
		$this->items = $query->get_results();
		remove_action( 'pre_user_query', array( $this, 'order_by_last_name' ) );

		/*
		 * Pagination.
		 */
		$this->set_pagination_args(
			array(
				'total_items' => $query->total_users,
				'per_page'    => $per_page,
				'total_pages' => ceil( $query->total_users / $per_page ),
			)
		);
	}
}
