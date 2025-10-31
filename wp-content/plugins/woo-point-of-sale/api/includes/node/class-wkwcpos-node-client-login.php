<?php
/**
 * Node client login api.
 *
 * @since 5.3.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Node;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\Auth;
use WKWC_POS\Helper\Server;

if ( ! class_exists( 'WKWCPOS_Node_Client_Login' ) ) {
	/**
	 * Node client login api class.
	 */
	class WKWCPOS_Node_Client_Login {
		/**
		 * Base name.
		 *
		 * @var string $base the route base.
		 */
		public $base = 'node-client-login';

		/**
		 * Namespace name.
		 *
		 * @var string $namespace the route namespace.
		 */
		public $namespace = 'pos/v1';

		/**
		 * Authentication class instance.
		 *
		 * @var object $jwt_auth Authentication class instance.
		 */
		private $jwt_auth = null;

		/**
		 * Node server helper class instance.
		 *
		 * @var object $node_server_helper Node server helper class instance..
		 */
		private $node_server_helper = null;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->jwt_auth           = Auth\WKWCPOS_Jwt_Auth::get_instance();
			$this->node_server_helper = Server\WC_Pos_Server_Helper::get_instance();
		}

		/**
		 * Login node client.
		 *
		 * @param object $request Request object.
		 *
		 * @throws \Exception Throw exception.
		 */
		public function login_node_client( $request ) {
			$response = array(
				'error'   => true,
				'message' => '',
			);

			try {
				$username = isset( $request['username'] ) ? $request['username'] : '';
				$password = isset( $request['password'] ) ? $request['password'] : '';

				if ( empty( $username ) || empty( $password ) ) {
					throw new \Exception( esc_html__( 'Username and password can not be empty.', 'wc_pos' ) );
				}

				$user = wp_authenticate_username_password( null, $username, $password );

				if ( is_wp_error( $user ) ) {
					throw new \Exception( esc_html__( 'Invalid username and password.', 'wc_pos' ) );
				}

				$user_data = isset( $user->data ) ? $user->data : (object) array();

				if ( empty( $user_data ) ) {
					throw new \Exception( esc_html__( 'Something went wrong.', 'wc_pos' ) );
				}

				if ( ! in_array( 'pos_user', $user->roles, true ) ) {
					throw new \Exception( esc_html__( 'Your are not allowed to access this resource.', 'wc_pos' ) );
				}

				$profile_pic = get_user_meta( $user_data->ID, 'shr_pic', true );

				if ( ! empty( $profile_pic ) ) {
					$dir = wp_upload_dir();
					$url = $dir['baseurl'];

					$profile_pic = $url . $profile_pic;
				} else {
					$profile_pic = get_avatar_url( $user_data->ID );
				}

				$data = array(
					'id'            => $user_data->ID,
					'display_name'  => $user_data->display_name,
					'email'         => $user_data->user_email,
					'nicename'      => $user_data->user_nicename,
					'firstname'     => $user->first_name,
					'lastname'      => $user->last_name,
					'mobile_number' => get_user_meta( $user_data->ID, 'mobile_number', true ),
					'roles'         => $user->roles,
					'profile_pic'   => $profile_pic,
				);

				$socket_details = isset( $request['socket_details'] ) ? $request['socket_details'] : '';

				if ( 'yes' === $socket_details ) {
					$server_creds   = $this->node_server_helper->get_server_configuration( false, false );
					$protocol       = isset( $server_creds['server_https_status'] ) && 'enable' === $server_creds['server_https_status'] ? 'https' : 'http';
					$server_address = isset( $server_creds['server_address'] ) ? $server_creds['server_address'] : '';
					$port           = isset( $server_creds['server_port'] ) ? $server_creds['server_port'] : '';

					$socket_url = $protocol . '://' . $server_address . ':' . $port;

					$server_creds['socket_url'] = $socket_url;
					$data['socket_details']     = $server_creds;
				}

				$theme_colors = array(
					'primary'       => get_option( '_pos_primary_color', '#FC8019' ),
					'secondary'     => get_option( '_pos_secondary_color', '#09AA29' ),
					'primary_light' => get_option( '_pos_primary_light_color', '#f7e1c9' ),
					'theme_mode'    => get_option( '_pos_theme_mode', 'default' ),
				);

				$data['theme_colors'] = $theme_colors;
				$data                 = apply_filters( 'wkwcpos_modify_user_login_details', $data );
				$token_response       = $this->jwt_auth->create_token( $data );
				$response['token']    = isset( $token_response['token'] ) ? $token_response['token'] : false;
				$response['message']  = esc_html__( 'Authentication successful.', 'wc_pos' );
				$response['error']    = false;
			} catch ( \Exception $ex ) {
				$response['message'] = $ex->getMessage();
			}

			return $response;
		}
	}
}
