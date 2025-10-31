<?php
/**
 * This file handles helper config class.
 *
 * @version 4.1.0
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Order;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Orders_Helper' ) ) {
	/**
	 * Class for including pos Orders data.
	 */
	class WC_Pos_Orders_Helper implements Util\Order_Interface {
		/**
		 * Postmeta table name.
		 *
		 * @var string $table_name Postmeta table name.
		 */
		public $table_name = '';

		/**
		 * Post table name.
		 *
		 * @var string $table_name_post Post table name.
		 */
		public $table_name_post = '';

		/**
		 * Order status list.
		 *
		 * @var array|string $order_status_list Order status list.
		 */
		public $order_status_list = '';

		/**
		 * Database object.
		 *
		 * @var object $db Database object.
		 */
		public $db = '';

		/**
		 * Pos outlet table name.
		 *
		 * @var string $table_name_outlet Pos outlet table name.
		 */
		public $table_name_outlet = '';

		/**
		 * Class constructor.
		 */
		public function __construct() {
			global $wpdb;

			$this->db = $wpdb;

			$this->table_name = $wpdb->prefix . 'postmeta';

			$this->table_name_outlet = $this->db->prefix . 'woocommerce_pos_outlets';

			$this->table_name_post = $wpdb->prefix . 'posts';

			$order_status = array_keys( wc_get_order_statuses() );

			$this->order_status_list = implode(
				',',
				array_map(
					function ( $val ) {
						return sprintf( "'%s'", $val );
					},
					$order_status
				)
			);
		}

		/**
		 * Get all pos outlet name and its id.
		 *
		 * @return array $response Outlet name and id.
		 */
		public function pos_get_all_outlets_name_and_id() {
			$response = array();
			$response = $this->db->get_results( "Select id, outlet_name from $this->table_name_outlet", ARRAY_A );

			return apply_filters( 'wkwcpos_modify_all_outlets_names_for_filter_values', $response );
		}

		/**
		 * Get outlet name by outlet id.
		 *
		 * @param int $outlet_id Outlet id.
		 *
		 * @return string $response Outlet name.
		 */
		public function pos_get_outlet_name_by_id( $outlet_id ) {
			$response = '';
			$response = $this->db->get_var( $this->db->prepare( "Select outlet_name from $this->table_name_outlet WHERE id = %d", $outlet_id ) );

			return apply_filters( 'wkwcpos_modify_outlet_name_for_filter_values', $response );
		}

		/**
		 * Get orders count.
		 *
		 * @param string $search Search query.
		 * @param int    $outlet_id Outlet id.
		 *
		 * @return int $result Orders count.
		 */
		public function pos_get_all_order_by_search_count( $search = '', $outlet_id = '' ) {
			$pos_orders_count = 0;
			if ( wkwc_is_hpos_enabled() ) {
				$meta_query = array(
					'key' => '_wk_wc_pos_outlet',
				);

				if ( ! empty( $outlet_id ) ) {
						$meta_query['value']   = $outlet_id;
						$meta_query['compare'] = '=';
				} else {
					$meta_query['compare'] = 'EXISTS';
				}

				$args = array(
					'status'     => array_keys( wc_get_order_statuses() ),
					'meta_query' => array(
						$meta_query,
					),
					'paginate'   => true,
					'return'     => 'ids',

				);
				if ( ! empty( $search ) ) {
					$args['post__in'] = array( $search );
				}

				$orders           = new \WC_Order_Query( $args );
				$pos_orders_count = $orders->get_orders()->total;
			} else {
				$args = array(
					'post_type'   => 'shop_order',
					'meta_key'    => '_wk_wc_pos_outlet',
					'fields'      => 'ids',
					'numberposts' => '-1',
					'post_status' => array_keys( wc_get_order_statuses() ),
				);

				switch ( true ) {
					case ( ! empty( $search ) && ! empty( $outlet_id ) ):
						$args['include']    = $search;
						$args['meta_value'] = $outlet_id;
						break;
					case ( ! empty( $search ) && empty( $outlet_id ) ):
						$args['include'] = $search;
						break;
					case ( empty( $search ) && ! empty( $outlet_id ) ):
						$args['meta_value'] = $outlet_id;
						break;
					default:
						break;
				}

				$pos_orders_count = count( get_posts( $args ) );
			}

			return apply_filters( 'wkwcpos_modify_pos_orders_count', $pos_orders_count, $search, $outlet_id );
		}

		/**
		 * Get all orders.
		 *
		 * @param int    $perpage Perpage order.
		 * @param int    $offset Offset.
		 * @param string $search Search order string.
		 * @param int    $outlet_id Outlet id.
		 *
		 * @return array $pos_orders Pos orders.
		 */
		public function pos_get_all_orders( $perpage, $offset, $search = '', $outlet_id = '' ) {
			$pos_orders = array();
			if ( wkwc_is_hpos_enabled() ) {
				$meta_query = array(
					'key' => '_wk_wc_pos_outlet',
				);

				if ( ! empty( $outlet_id ) ) {
						$meta_query['value']   = $outlet_id;
						$meta_query['compare'] = '=';
				} else {
					$meta_query['compare'] = 'EXISTS';
				}

				$args = array(
					'limit'      => $perpage,
					'offset'     => $offset,
					'status'     => array_keys( wc_get_order_statuses() ),
					'meta_query' => array(
						$meta_query,
					),
					'return'     => 'ids',

				);

				if ( ! empty( $search ) ) {
					$args['s'] = $search;
				}

				$orders = new \WC_Order_Query( $args );

				$pos_orders = $orders->get_orders();

				if ( ! empty( $pos_orders ) ) {
					$pos_orders = array_map(
						function ( $order ) {
							$order = (object) array( 'ID' => $order );
							return $order;
						},
						$pos_orders
					);
				}
			} else {
				$args = array(
					'post_type'      => 'shop_order',
					'meta_key'       => '_wk_wc_pos_outlet',
					'posts_per_page' => $perpage,
					'offset'         => $offset,
					'post_status'    => array_keys( wc_get_order_statuses() ),
				);

				switch ( true ) {
					case ( ! empty( $search ) && ! empty( $outlet_id ) ):
						$args['include']    = $search;
						$args['meta_value'] = $outlet_id;
						break;
					case ( ! empty( $search ) && empty( $outlet_id ) ):
						$args['include'] = $search;
						break;
					case ( empty( $search ) && ! empty( $outlet_id ) ):
						$args['meta_value'] = $outlet_id;
						break;
					default:
						break;
				}

				$pos_orders = get_posts( $args );
			}

			return apply_filters( 'wkwcpos_modify_pos_orders', $pos_orders, $perpage, $offset, $search, $outlet_id );
		}

		/**
		 * Get prefixed order number.
		 *
		 * @param int    $order_number Order number.
		 * @param string $hash String( 'hash' | '' ) to return prefixed with hash.
		 *
		 * @return string $prefixed_order_number Prefixed order number.
		 */
		public function get_prefixed_order_number( $order_number, $hash = '' ) {

			$prefixed_order_number = $order_number;

			if ( ! empty( $order_number ) ) {
				$is_pos_order = wkwc_get_order_meta( $order_number, '_wk_wc_pos_outlet' );

				if ( ! empty( $is_pos_order ) ) {
					$prefix = get_option( '_pos_order_id_prefix', '' );

					if ( ! empty( $prefix ) ) {
						$prefixed_order_number = $prefix . '' . $prefixed_order_number;
					}

					if ( 'hash' === $hash ) {
						$prefixed_order_number = '#' . $prefixed_order_number;
					}
				}
			}

			return apply_filters( 'wkwcpos_modify_prefixed_order_number', $prefixed_order_number, $order_number, $hash );
		}

		/**
		 * Get api orders.
		 *
		 * @param int    $limit Limit for orders fetching.
		 * @param int    $page Pagination page number.
		 * @param int    $outlet_id Outlet id.
		 * @param string $search Search text.
		 *
		 * @return object Collection of orders data.
		 */
		public function get_api_orders( $limit = 10, $page = 0, $outlet_id = 0, $search = '' ) {
			$clouses = array(
				'table'    => "{$this->db->prefix}wc_orders",
				'fields'   => array(),
				'join'     => array(),
				'where'    => array(),
				'orderby'  => array(),
				'group_by' => array(),
				'limits'   => array(
					'per_page' => $limit,
					'offset'   => $limit * $page,
				),
			);
			if ( wkwc_is_hpos_enabled() ) {
				$clouses['fields'][] = "{$this->db->prefix}wc_orders.`id` as ID";

				$clouses['join'][] = "{$this->db->prefix}wc_orders_meta AS meta0 ON {$this->db->prefix}wc_orders.`id` = meta0.`order_id`";

				if ( 'enable' === get_option( '_pos_load_woo_orders_on_outlet', 'disable' ) ) {
					$clouses['join'][]  = "{$this->db->prefix}wc_order_operational_data AS wcod ON {$this->db->prefix}wc_orders.`id` = wcod.`order_id`";
					$clouses['where'][] = $this->db->prepare( '(wcod.created_via=%s OR wcod.created_via=%s OR (meta0.meta_key=%s AND meta0.meta_value=%d) )', 'checkout', 'store-api', '_wk_wc_pos_outlet', $outlet_id );
				} else {
					$clouses['where'][] = $this->db->prepare( '(meta0.meta_key=%s AND meta0.meta_value=%d)', '_wk_wc_pos_outlet', $outlet_id );
				}
				$clouses['where'][] = $this->db->prepare( "({$this->db->prefix}wc_orders.`status` != %s)", 'trash' );

				if ( ! empty( $search ) ) {
					$clouses['where'][] = "({$this->db->prefix}wc_orders.`id` LIKE '%" . $search . "%' OR {$this->db->prefix}wc_orders.`billing_email` LIKE '%" . $search . "%' )";
				}

				$clouses['orderby'][]  = "{$this->db->prefix}wc_orders.`id` DESC";
				$clouses['group_by'][] = "{$this->db->prefix}wc_orders.`id`";
			} else {
				$clouses['table']    = $this->db->posts;
				$clouses['fields'][] = "{$this->db->posts}.`ID` as ID";

				$clouses['join'][] = "{$this->db->postmeta} AS meta0 ON {$this->db->posts}.`ID` = meta0.`post_id`";

				if ( 'enable' === get_option( '_pos_load_woo_orders_on_outlet', 'disable' ) ) {
					$clouses['join'][]  = "{$this->db->postmeta} AS meta1 ON {$this->db->posts}.`ID` = meta1.`post_id`";
					$clouses['where'][] = $this->db->prepare( '( (meta0.meta_key=%s AND ( meta0.meta_value=%s OR meta0.meta_value=%s)) OR (meta1.meta_key=%s AND meta1.meta_value=%d) )', '_created_via', 'checkout', 'store-api', '_wk_wc_pos_outlet', $outlet_id );
				} else {
					$clouses['where'][] = $this->db->prepare( '((meta0.meta_key=%s AND meta0.meta_value=%d) )', '_wk_wc_pos_outlet', $outlet_id );
				}

				if ( ! empty( $search ) ) {
					$clouses['join'][] = "{$this->db->postmeta} AS meta2 ON {$this->db->posts}.`ID` = meta2.`post_id`";

					$clouses['where'][] = "({$this->db->posts}.`ID` LIKE '%" . $search . "%' OR ( meta2.meta_key=`_billing_email` AND meta2.meta_value LIKE '%" . $search . "%' ) )";
				}

				$clouses['where'][] = $this->db->prepare( "{$this->db->posts}.post_type=%s AND {$this->db->posts}.post_status!=%s", 'shop_order', 'trash' );

				$clouses['orderby'][]  = "{$this->db->posts}.`ID` DESC";
				$clouses['group_by'][] = "{$this->db->posts}.`ID`";
			}

			$clouses = apply_filters( 'wkwc_pos_modify_get_api_orders_clouses_data', $clouses, $outlet_id, $search );

			$fields   = ! empty( $clouses['fields'] ) ? implode( ', ', $clouses['fields'] ) : '*';
			$table    = ! empty( $clouses['table'] ) ? $clouses['table'] : $this->db->posts;
			$join     = ! empty( $clouses['join'] ) ? 'JOIN ' . implode( ' JOIN ', $clouses['join'] ) : '';
			$where    = ! empty( $clouses['where'] ) ? 'WHERE 1=1 AND ' . implode( ' AND ', $clouses['where'] ) : '';
			$group_by = ! empty( $clouses['group_by'] ) ? 'GROUP BY ' . implode( ' ', $clouses['group_by'] ) : '';
			$order_by = ! empty( $clouses['orderby'] ) ? 'ORDER BY ' . implode( ' ', $clouses['orderby'] ) : '';
			$limit    = ! empty( $clouses['limits'] ) ? 'LIMIT ' . $clouses['limits']['per_page'] . ' OFFSET ' . $clouses['limits']['offset'] : '';

			$query = "SELECT {$fields} FROM {$table} {$join} {$where} {$group_by} {$order_by} {$limit}";

			$orders = $this->db->get_results( $query );

			$orders = apply_filters( 'wkwc_pos_modify_get_api_orders_response', $orders, $outlet_id, $page );

			return $orders;
		}
	}
}
