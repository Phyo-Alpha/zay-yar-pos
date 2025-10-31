<?php
/**
 * This file handles helper config class.
 *
 * @version 4.1.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Outlet;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Outlet_Helper' ) ) {

	/**
	 * Pos outlet helper class extends outlet_interface.
	 */
	class WC_Pos_Outlet_Helper implements Util\Outlet_Interface {
		/**
		 * Pos outlet table name.
		 *
		 * @var $table_name Outlet table name.
		 */
		public $table_name = '';

		/**
		 * Pos outlet map table name.
		 *
		 * @var $table_name2 Outlet map table name.
		 */
		public $table_name2 = '';

		/**
		 * Pos outlet product table name.
		 *
		 * @var $table_name3 Outlet product table name.
		 */
		public $table_name3 = '';

		/**
		 * Outlet id.
		 *
		 * @var int $outlet_id Outlet id.
		 */
		public $outlet_id = '';

		/**
		 * Database object.
		 *
		 * @var object $db Database object.
		 */
		public $db = '';

		/**
		 * Class constructor.
		 *
		 * @param int $outlet_id Outlet id.
		 */
		public function __construct( $outlet_id = '' ) {

			global $wpdb;

			$this->db          = $wpdb;
			$this->table_name  = $this->db->prefix . 'woocommerce_pos_outlets';
			$this->table_name2 = $this->db->prefix . 'woocommerce_pos_outlet_map';
			$this->table_name3 = $this->db->prefix . 'woocommerce_pos_outlet_product_map';

			if ( ! empty( $outlet_id ) ) {
				$this->outlet_id = $outlet_id;
			}
		}

		/**
		 * Update outlet status method.
		 *
		 * @param string $action Action type ( activate, deactivate, delete ).
		 * @param int    $outlet_id Outlet id.
		 *
		 * @return int|false The number of rows updated, or false on error.
		 */
		public function update_outlet_status( $action, $outlet_id ) {

			switch ( $action ) {
				case 'activate':
					$status = 0;
					break;

				case 'deactivate':
					$status = 1;
					break;

				case 'delete':
					$status = 0;
					break;

				default:
					$status = 0;
					break;
			}

			$response = $this->db->update(
				$this->table_name,
				array(
					'outlet_status' => $status,
				),
				array(
					'id' => intval( $outlet_id ),
				),
				array(
					'%d',
				),
				array(
					'%d',
				)
			);

			return $response;
		}

		/**
		 * Delete vendor outlet.
		 *
		 * @param int $outlet_id Outlet id.
		 *
		 * @return bool $response true on successful delete otherwise false.
		 */
		public function delete_vendor_outlet( $outlet_id ) {

			$response = $this->db->delete(
				$this->table_name,
				array(
					'id' => $outlet_id,
				),
				array(
					'%d',
				)
			);

			if ( $response ) {
				$this->db->delete(
					$this->table_name2,
					array(
						'outlet_id' => $outlet_id,
					),
					array(
						'%d',
					)
				);

				$this->db->delete(
					$this->table_name3,
					array(
						'outlet_id' => $outlet_id,
					),
					array(
						'%d',
					)
				);

				return true;
			} else {
				return false;
			}
		}

		/**
		 * Get all outlet count by search.
		 *
		 * @param string $text Search string.
		 *
		 * @return int $response Outlet count.
		 */
		public function pos_get_all_outlet_by_search_count( $text = '' ) {

			$text = apply_filters( 'wkwcpos_modify_search_term_for_getting_all_outlets_count', $text );

			$response = array();

			if ( ! empty( $text ) ) {
				$response = $this->db->get_var( $this->db->prepare( "Select count(*) from $this->table_name where outlet_name like %s", '%' . $text . '%' ) );
			} else {
				$response = $this->db->get_var( $this->db->prepare( "Select count(*) from $this->table_name where outlet_name like %s", '%' . $text . '%' ) );
			}

			return apply_filters( 'wkwcpos_modify_all_outlets_count', $response, $text );
		}

		/**
		 * Get all outlet list.
		 *
		 * @param string $text Search string.
		 * @param int    $off Offset for limit.
		 * @param int    $per_page Outlet list per page.
		 *
		 * @return array $response Outlet list.
		 */
		public function pos_get_all_outlet_by_search( $text, $off, $per_page ) {

			$text = apply_filters( 'wkwcpos_modify_search_term_for_getting_all_outlets', $text );

			$response = array();
			$orderby  = filter_input( INPUT_GET, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order_by = ! empty( $orderby ) ? sanitize_text_field( $orderby ) : 'id';

			$order   = filter_input( INPUT_GET, 'order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$sort_by = ! empty( $order ) ? sanitize_text_field( $order ) : 'DESC';

			switch ( $order_by ) {
				case 'outlet_name':
					$order_by = 'outlet_name';
					break;
				default:
					$order_by = 'id';
					break;
			}

			$query = "SELECT * FROM {$this->table_name} WHERE 1=1";

			if ( ! empty( $text ) ) {
				$query .= " AND outlet_name LIKE '%$text%'";
			}

			$query .= " ORDER BY {$order_by} {$sort_by}";

			if ( ! empty( $per_page ) ) {
				$query .= " LIMIT {$off}, {$per_page}";
			}

			$response = $this->db->get_results( $query );

			return apply_filters( 'wkwcpos_modify_all_outlets', $response, $text, $off, $per_page );
		}

		/**
		 * Get all pos outlets.
		 *
		 * @return array $response All outlet list.
		 */
		public function pos_get_all_outlets() {

			$response = array();

			$response = $this->db->get_results( "SELECT * FROM $this->table_name" );

			return apply_filters( 'wkwcpos_modify_all_outlets_for_filter_values', $response );
		}

		/**
		 * Retrieves POS outlet details by outlet ID.
		 *
		 * This function fetches the details of a specific POS outlet from the database.
		 * If no outlet ID is provided, it defaults to the outlet ID stored in the class property.
		 *
		 * @param int|string $outlet_id Optional. The ID of the outlet to retrieve. Defaults to an empty string.
		 *
		 * @return object|null The outlet details as an object, or null if no outlet is found.
		 *                     The response can be modified using the 'wkwcpos_modify_outlet_by_outlet_id' filter.
		 */
		public function get_pos_outlet( $outlet_id = '' ) {
			$outlet_id = ! empty( $outlet_id ) ? $outlet_id : $this->outlet_id;
			$response  = $this->db->get_row( "SELECT * FROM $this->table_name WHERE `id`=" . $outlet_id );

			return apply_filters( 'wkwcpos_modify_outlet_by_outlet_id', $response, $this->outlet_id );
		}

		/**
		 * Retrieve the outlet ID associated with the current user.
		 *
		 * @param int $user_id User id.
		 *
		 * @return int|null The outlet ID if found, or null if not found.
		 */
		public function wcpos_cc_get_current_user_outlet_id( $user_id ) {
			return $this->db->get_var( $this->db->prepare( "SELECT outlet_id FROM {$this->db->prefix}woocommerce_pos_outlet_map WHERE user_id=%d", $user_id ) );
		}
	}

}
