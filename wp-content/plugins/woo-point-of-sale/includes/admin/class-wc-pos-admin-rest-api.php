<?php
/**
 * This file handles all admin end actions.
 *
 * @package     WooCommerce Point of Sale
 * @version 4.1.0
 */

namespace WKWC_POS\Includes\Admin;

use WKWC_POS\Api\Includes\SetupWizard;
use WKWC_POS\Api\Includes;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Admin_Rest_Api' ) ) {

	/**
	 * POS admin rest api class.
	 */
	class WC_Pos_Admin_Rest_Api {
		/**
		 * Get reports api class data.
		 *
		 * @var object $get_reports Get reports api class object.
		 */
		public $get_reports;

		/**
		 * Get reports api class data.
		 *
		 * @var object $get_search_reports Get search reports api class object.
		 */
		public $get_search_reports;

		/**
		 * Setup wizard api.
		 *
		 * @var object $setup_wizard_api Setup wizard api class instance.
		 */
		public $setup_wizard_api;

		/**
		 * Permission callback capability.
		 *
		 * @var object $capability capablity for permission callback.
		 */
		public $capability;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->setup_wizard_api = new SetupWizard\WKWCPOS_Setup_Wizard_API();
			$this->get_reports        = new Includes\Reports\WKWCPOS_API_Reports();
			$this->get_search_reports = new Includes\Reports\WKWCPOS_API_Search_Reports();
			$this->capability         = apply_filters( 'wkwcpos_api_capability', 'manage_pos' );

			add_action( 'rest_api_init', array( $this, 'wkwcpos_admin_register_api_routes' ) );
		}

		/**
		 * Register admin api routes.
		 */
		public function wkwcpos_admin_register_api_routes() {
			register_rest_route(
				'adminpos/v1',
				$this->setup_wizard_api->get_base,
				array(
					'methods'             => 'GET',
					'callback'            => array( $this->setup_wizard_api, 'wk_wc_pos_get_setup_wizard_data' ),
					'permission_callback' => function() {
						$user_id = filter_input( INPUT_GET, 'user_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
						$user = get_userdata( $user_id );
						return $user && $user->has_cap( 'manage_pos' );
					},
				)
			);

			register_rest_route(
				'adminpos/v1',
				$this->setup_wizard_api->post_base,
				array(
					'methods'             => 'POST',
					'callback'            => array( $this->setup_wizard_api, 'wk_wc_pos_save_setup_wizard_data' ),
					'permission_callback' => function($data) {
						$data = $data->get_json_params();
						$user_id = !empty($data['user_id']) ? $data['user_id'] : 0;
						$user = get_userdata( $user_id );
						return $user && $user->has_cap( 'manage_pos' );
					},
				)
			);

			// ************GET Reports API************ //
			register_rest_route(
				'adminpos/v1',
				$this->get_reports->base,
				array(
					'methods'             => 'POST',
					'callback'            => array( $this->get_reports, 'get_reports_order_details' ),
					'permission_callback' => function($data) {
						$data = $data->get_json_params();
						$user_id = !empty($data['user_id']) ? $data['user_id'] : 0;
						$user = get_userdata( $user_id );
						return $user && $user->has_cap( 'manage_pos' );
					},
				)
			);

			// ************GET Search Reports API************ //
			register_rest_route(
				'adminpos/v1',
				$this->get_search_reports->base,
				array(
					'methods'             => 'POST',
					'callback'            => array( $this->get_search_reports, 'get_report_search_data' ),
					'permission_callback' => function($data) {
						$data = $data->get_json_params();
						$user_id = !empty($data['user_id']) ? $data['user_id'] : 0;
						$user = get_userdata( $user_id );
						return $user && $user->has_cap( 'manage_pos' );
					},
				)
			);
		}
	}
}
