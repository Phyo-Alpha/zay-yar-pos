<?php
/**
 * This file handles Drawer helper class.
 *
 * @package WooCommerce Point of Sale
 * @version 6.0.0
 */

namespace WKWC_POS\Helper\Drawer;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes\WC_Pos_Errors;

if ( ! class_exists( 'WKWCPOS_Drawer_Helper' ) ) {

	/**
	 * Class for including drawer data.
	 */
	class WKWCPOS_Drawer_Helper {
		/**
		 * Table name.
		 *
		 * @var string $drawer_table Table name.
		 */
		public $drawer_table = '';

		/**
		 * Table name.
		 *
		 * @var string $outlet_table Table name.
		 */
		public $outlet_table = '';

		/**
		 * Database object.
		 *
		 * @var object $db Database object.
		 */
		public $db;

		/**
		 * Error class object.
		 *
		 * @var object $error_obj Error class object.
		 */
		public $error_obj;

		/**
		 * Class constructor for initializing the WC_Pos_Drawer class.
		 *
		 * This constructor sets up the necessary properties, including database access,
		 * error handling, and references to specific WooCommerce POS database tables.
		 */
		public function __construct() {
			// Access the global $wpdb object to interact with the WordPress database.
			global $wpdb;

			// Store the $wpdb object in a class property for database operations.
			$this->db = $wpdb;

			// Initialize the error handling object for POS-related errors.
			$this->error_obj = new WC_Pos_Errors();

			// Set the drawer table name with the correct WordPress table prefix.
			$this->drawer_table = $this->db->prefix . 'woocommerce_pos_drawer_transaction';

			// Set the outlet table name with the correct WordPress table prefix.
			$this->outlet_table = $this->db->prefix . 'woocommerce_pos_outlets';
		}

		/**
		 * Retrieves paginated drawer data from the database with optional search filtering.
		 *
		 * @param int    $page The current page number for pagination.
		 * @param int    $offset The number of records to retrieve per page.
		 * @param string $search_query (Optional) A search query to filter drawer records by specific criteria.
		 *
		 * @return array Filtered and paginated drawer data.
		 */
		public function wkwcpos_get_all_drawers_data( $page, $offset, $search_query ) {
			// Calculate the starting point for pagination.
			$start = ( $page - 1 ) * $offset;

			// Start building the base query.
			$query = "SELECT d.*, o.outlet_name FROM $this->drawer_table AS d JOIN $this->outlet_table AS o ON o.id = d.outlet_id WHERE 1=1";

			// Add search condition if a search query is provided.
			if ( ! empty( $search_query ) ) {
				// Sanitize and add the search query to the SQL.
				$search_query = '%' . $this->db->esc_like( $search_query ) . '%';
				$query       .= $this->db->prepare( ' AND (d.date LIKE %s OR d.remark LIKE %s OR o.outlet_name LIKE %s)', $search_query, $search_query, $search_query );
			}

			$query .= ' ORDER BY d.date DESC';

			// Add pagination to the query.
			$query .= $this->db->prepare( ' LIMIT %d, %d', $start, $offset );

			// Execute the query and retrieve the drawer data.
			$drawer_data = $this->db->get_results( $query, ARRAY_A );

			return apply_filters( 'wkwcpos_modify_drawer_data', $drawer_data );
		}

		/**
		 * Retrieves paginated drawer data from the database with optional search filtering.
		 *
		 * @param int $drawer_id Drawer ID to retrieve data from Drawer.
		 *
		 * @return array Filtered and paginated drawer data.
		 */
		public function wkwcpos_get_all_drawers_data_by_id( $drawer_id ) {
			// Calculate the starting point for pagination.

			// Start building the base query.
			$query = "SELECT d.*, o.outlet_name FROM $this->drawer_table AS d JOIN $this->outlet_table AS o ON o.id = d.outlet_id WHERE 1=1";

			// Add pagination to the query.
			$query .= $this->db->prepare( ' AND t_id=%d', $drawer_id );

			// Execute the query and retrieve the drawer data.
			$drawer_data = $this->db->get_results( $query, ARRAY_A );

			return apply_filters( 'wkwcpos_modify_drawer_data_by_id', $drawer_data );
		}

		/**
		 * Retrieves the total count of drawers from the database.
		 *
		 * This function joins the drawer table and outlet table to count the number of drawer records.
		 * If a search query is provided, it filters the results based on the outlet name.
		 *
		 * @param string $search_query The search term to filter the drawer data by outlet name.
		 * @return int The count of drawers matching the query.
		 */
		public function wkwcpos_get_all_drawers_count( $search_query ) {
			// Start building the base query.
			$query = "SELECT COUNT(*) AS count FROM $this->drawer_table AS d JOIN $this->outlet_table AS o ON o.id = d.outlet_id WHERE 1=1";
			// Add search condition if a search query is provided.
			if ( ! empty( $search_query ) ) {
				// Sanitize the search query and add it to the SQL query.
				$search_query = '%' . $this->db->esc_like( $search_query ) . '%';
				$query       .= $this->db->prepare( ' AND o.outlet_name LIKE %s', $search_query );
			}
			// Execute the query and get the count.
			$drawer_count_result = $this->db->get_row( $query, ARRAY_A );

			return apply_filters( 'wkwcpos_modify_drawer_data_count', $drawer_count_result['count'] );
		}
	}
}
