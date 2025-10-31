<?php
/**
 * Greeting queries controller
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */


namespace POSADDONSRGW\Helper\Greeting;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Wkpossrgw_Pos_Greeting_Queries' ) ) {

	/**
	 * Wkpossrgw_Pos_Greeting_Queries
	 */
	class Wkpossrgw_Pos_Greeting_Queries {
		/**
		 * Table name.
		 *
		 * @var string $table_name Table name.
		 */
		public $table_name = '';
		/**
		 * Greetings id.
		 *
		 * @var int $greeting_id Greetings id.
		 */
		public $greeting_id = '';
		/**
		 * Database Object.
		 *
		 * @var object $db Database Object.
		 */
		public $db = '';

		/**
		 * Construct
		 *
		 * @param int $greeting_id greeting unique id.
		 */
		public function __construct( $greeting_id = '' ) {

			global $wpdb;

			$this->greeting_id = $greeting_id;

			$this->db = $wpdb;

			$this->table_name = $this->db->prefix . 'wkpossrgw_list';
		}

		/**
		 * Insert greeting data into table
		 *
		 * @param array $data greeting data.
		 * @return int
		 */
		public function wkpossrgw_insert_greeting( $data ) {
			$response = $this->db->insert(
				$this->table_name,
				$data,
				array( '%s', '%s', '%s' )
			);

			return $this->db->insert_id;
		}

		/**
		 * Update greeting data
		 *
		 * @param array $data greeting data.
		 *
		 * @return boolean
		 */
		public function wkpossrgw_update_greeting( $data ) {
			$response = $this->db->update(
				$this->table_name,
				$data,
				array(

					'id' => intval( $this->greeting_id ),

				),
				array( '%s', '%s', '%s' ),
				array( '%d' )
			);

			return $response;
		}

		/**
		 * Update greeting status
		 *
		 * @param int    $greeting_id greeting id.
		 * @param string $action greeting status.
		 *
		 * @return boolean
		 */
		public function wkpossrgw_update_greeting_status( $greeting_id, $action = 'disable' ) {

			$response = $this->db->update(
				$this->table_name,
				array(

					'template_status' => $action,

				),
				array(

					'id' => intval( $greeting_id ),

				),
				array(

					'%s',

				),
				array(

					'%d',

				)
			);

			return $response;
		}

		/**
		 * Delete signle greeting data
		 *
		 * @param int $greeting_id greeting id.
		 *
		 * @return boolean
		 */
		public function wkpossrgw_delete_greeting( $greeting_id ) {

			$response = $this->db->delete(
				$this->table_name,
				array(

					'id' => $greeting_id,

				),
				array(

					'%d',

				)
			);

			return $response;
		}

		/**
		 * All greetings count data by search
		 *
		 * @param string $text greeting search input.
		 * @return int
		 */
		public function wkpossrgw_get_all_greeting_by_search_count( $text = '' ) {
			global $wpdb;
			$text = apply_filters( 'wkpossrgw_modify_search_term_for_getting_all_greetings_count', $text );

			$response = array();

			$response = $this->db->get_var( $wpdb->prepare( "SELECT COUNT(*) FROM {$wpdb->prefix}wkpossrgw_list WHERE template_heading LIKE %s", '%' . $text . '%' ) );

			return apply_filters( 'wkpossrgw_modify_all_greetings_count', $response, $text );
		}

		/**
		 * Search greetings
		 *
		 * @param string $text greeting search input.
		 * @param int    $off offset of pagination.
		 * @param int    $perpage number of items on single page.
		 *
		 * @return array
		 */
		public function wkpossrgw_get_all_greeting_by_search( $text, $off, $perpage ) {
			global $wpdb;
			$text = apply_filters( 'wkpossrgw_modify_search_term_for_getting_all_greetings', $text );

			$response = array();

			if ( ! empty( $text ) ) {
				$response = $this->db->get_results( $wpdb->prepare( "SELECT * FROM `{$wpdb->prefix}wkpossrgw_list` WHERE template_heading LIKE %s ORDER BY id DESC LIMIT %d OFFSET %d", '%' . $text . '%', $perpage, $off ) );
			} else {
				$response = $this->db->get_results( $wpdb->prepare( "SELECT * FROM `{$wpdb->prefix}wkpossrgw_list` ORDER BY id DESC LIMIT %d OFFSET %d ", $perpage, $off ) );
			}

			return apply_filters( 'wkpossrgw_modify_all_greetings', $response, $text, $off, $perpage );
		}

		/**
		 * Get all Greetings
		 *
		 * @param string $status Status.
		 * @return array
		 */
		public function wkpossrgw_get_all_greetings( $status = null ) {
			global $wpdb;
			$response = array();
			if ( is_null( $status ) ) {
				$response = $this->db->get_results( "SELECT * FROM {$wpdb->prefix}wkpossrgw_list" );
			} else {
				$response = $this->db->get_results( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}wkpossrgw_list WHERE `template_status`=%s", $status ) );
			}
			return apply_filters( 'wkpossrgw_modify_all_greetings_for_filter_values', $response );
		}

		/**
		 * Get greeting data
		 *
		 * @return object
		 */
		public function wkpossrgw_get_greeting() {
			global $wpdb;
			$response = $this->db->get_row( $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}wkpossrgw_list WHERE id=%d", $this->greeting_id ) );

			return apply_filters( 'wkpossrgw_modify_greeting_by_greeting_id', $response, $this->greeting_id );
		}
		/**
		 * Get greeting data
		 *
		 * @param string $heading Heading.
		 * @return object
		 */
		public function wkpossrgw_template_exist_by_heading( $heading = null ) {
			global $wpdb;
			if ( ! is_null( $heading ) ) {
				$response = $this->db->get_var( $wpdb->prepare( "SELECT count(*) FROM {$wpdb->prefix}wkpossrgw_list WHERE template_heading=%s", $heading ) );
				if ( 1 === intval( $response ) && ! empty( $this->greeting_id ) ) {
					$eheading = $this->db->get_var( $wpdb->prepare( "SELECT `template_heading` FROM {$wpdb->prefix}wkpossrgw_list WHERE id=%d", $this->greeting_id ) );

					$response = ( $eheading === $heading ) ? 0 : 1;
				}
			} else {
				$response = false;
			}
			return apply_filters( 'wkpossrgw_modify_template_exist_by_heading', $response, $heading );
		}
	}
}
