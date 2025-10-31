<?php
/**
 * POS most stocked report admin class file.
 *
 * @package WooCommerce Point of Sale
 * @version 2.1.0
 */

namespace WKWC_POS\Templates\Admin\Reports;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Report_Stock' ) ) {
	require_once __DIR__ . '/class-wc-report-stock.php';
}

/**
 * POS most stocked report admin class.
 */
class WC_Pos_Report_Most_Stocked extends WC_Report_Stock {
	/**
	 * Wpdb Database Object.
	 *
	 * @var object
	 */
	protected $db;

	/**
	 * Initiate new background process
	 */
	public function __construct() {
		parent::__construct();
		global $wpdb;
		$this->db = $wpdb;
	}

	/**
	 * Get Products matching stock criteria.
	 *
	 * @param int $current_page Current page.
	 * @param int $per_page Item per page.
	 * @param int $outlet_id Outlet id.
	 */
	public function get_items( $current_page, $per_page, $outlet_id ) {
		$this->max_items               = 0;
		$this->items                   = array();
		$outlet_id                     = ! empty( $outlet_id ) && intval( $outlet_id ) > 0 ? intval( $outlet_id ) : 0;
		$stock                         = absint( max( get_option( '_pos_low_stock_warn' ), 0 ) );
		$centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );
		$offset                        = ( $current_page - 1 ) * $per_page;

		if ( $centralized_inventory_enabled ) {
			$this->items = $this->db->get_results(
				$this->db->prepare(
					"SELECT posts.ID AS id, posts.post_parent AS parent, meta1.meta_value AS manage_stock, meta2.meta_value AS stock_status, meta3.meta_value AS stock FROM {$this->db->prefix}posts AS posts,
				{$this->db->prefix}postmeta as meta1,
				{$this->db->prefix}postmeta as meta2,
				{$this->db->prefix}postmeta as meta3,
				{$this->db->prefix}woocommerce_pos_outlet_product_map as mapped
				WHERE posts.ID = meta1.post_id AND
				posts.ID = meta2.post_id AND
				posts.ID = meta3.post_id AND
				posts.post_type IN ('product','product_variation') AND
				posts.post_status = '%s' AND
				meta1.meta_key = '%s' AND ( (meta1.meta_value = '%s' AND meta2.meta_key = '%s' AND meta2.meta_value = '%s')
			OR (meta1.meta_value = '%s' AND meta3.meta_key = '%s' AND meta3.meta_value > %d ) ) GROUP BY posts.ID ORDER BY CAST(meta1.meta_value AS SIGNED) DESC LIMIT %d, %d",
					'publish',
					'_manage_stock',
					'no',
					'_stock_status',
					'instock',
					'yes',
					'_stock',
					$stock,
					$offset,
					$per_page
				)
			);
		} else {
			$this->items = $this->db->get_results(
				$this->db->prepare(
					"SELECT posts.ID AS id, posts.post_parent AS parent, meta1.meta_value AS manage_stock, meta2.meta_value AS stock_status, meta3.meta_value AS stock FROM {$this->db->prefix}posts AS posts,
				{$this->db->prefix}postmeta as meta1,
				{$this->db->prefix}postmeta as meta2,
				{$this->db->prefix}postmeta as meta3,
				{$this->db->prefix}woocommerce_pos_outlet_product_map as mapped
				WHERE posts.ID = meta1.post_id AND
				posts.ID = meta2.post_id AND
				posts.ID = meta3.post_id AND
				posts.post_type IN ('product','product_variation') AND
				posts.post_status = '%s' AND
				meta1.meta_key = '%s' AND posts.ID = mapped.product_id AND mapped.outlet_id = %d AND mapped.pos_stock > %d GROUP BY posts.ID ORDER BY CAST(meta1.meta_value AS SIGNED) DESC LIMIT %d, %d",
					'publish',
					'_manage_stock',
					$outlet_id,
					$stock,
					$offset,
					$per_page
				)
			);
		}
		$this->max_items = count( $this->items );
	}
}
