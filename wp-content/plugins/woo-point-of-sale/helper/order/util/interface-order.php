<?php
/**
 * This file handles core pos orders interface.
 *
 * @version 4.1.0
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Order\Util;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

interface Order_Interface {
	/**
	 * Get all orders count by search.
	 *
	 * @param string $search_query Search string.
	 * @param string $pay_method Payment method.
	 */
	public function pos_get_all_order_by_search_count( $search_query = '', $pay_method = '' );

	/**
	 * Get all pos orders.
	 *
	 * @param int $perpage Orders perpage.
	 * @param int $offset Offset.
	 */
	public function pos_get_all_orders( $perpage, $offset );

	/**
	 * Get pos api orders.
	 *
	 * @param int $limit Orders perpage.
	 * @param int $page Paginition page.
	 * @param int $outlet_id Outlet id.
	 *
	 * @return object $orders Orders collection.
	 */
	public function get_api_orders( $limit = 10, $page = 0, $outlet_id = 0 );
}
