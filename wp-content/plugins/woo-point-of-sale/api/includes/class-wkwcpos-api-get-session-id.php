<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Helper\Auth;
use WKWC_POS\Helper\Server;
use WKWC_POS\Helper\Outlet;

/**
 * Get session id.
 */
class WKWCPOS_API_Get_Session_ID {
	/**
	 * Base Name.
	 *
	 * @var string the route base
	 */
	public $base = 'get-session-id';

	/**
	 * Base Name.
	 *
	 * @var string the route base
	 */
	public $jwt_base = 'get-jwt-token';

	/**
	 * Namespace Name.
	 *
	 * @var string the route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Error class object.
	 *
	 * @var object $error Error class object.
	 */
	public $error;

	/**
	 * Authentication class object.
	 *
	 * @var object $authentication Authentication class object.
	 */
	public $authentication;

	/**
	 * Contains Helper WC_Pos_Outlet_Helper object.
	 *
	 * @var object $outlet_helper contains WC_Pos_Outlet_Helper object.
	 */
	protected $outlet_helper;

	/**
	 * Jwt auth class instance.
	 *
	 * @var object $jwt_auth_instance Jwt auth class instance.
	 */
	protected $jwt_auth_instance = null;

	/**
	 * Parent Constructor.
	 */
	public function __construct() {
		$this->error             = new WKWCPOS_API_Error_Handler();
		$this->authentication    = new WKWCPOS_API_Authentication();
		$this->outlet_helper     = new Outlet\WC_Pos_Outlet_Helper();
		$this->jwt_auth_instance = Auth\WKWCPOS_Jwt_Auth::get_instance();
	}

	/**
	 * Get session id API Callback.
	 *
	 * @param array $request Request array.
	 */
	public function get_session_id( $request ) {
		try {
			$user_id = $request['logged_in_user_id'];

			$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );

			if ( 'ok' !== $validate_auth_key ) {
				$session_id = false;
				$response   = $this->jwt_auth_instance->create_token(
					array(
						'token' => md5( 'posuser' . $user_id ),
						'uid'   => $user_id,
					)
				);

				if ( ! ( isset( $response['error'] ) && $response['error'] ) ) {
					$session_id = isset( $response['token'] ) ? $response['token'] : false;
				}

				return array(
					'session_id'             => $session_id,
					'status'                 => 401,
					'invalid_auth_key_error' => esc_html__( 'Please provide valid Auth Key.', 'wc_pos' ),
					'success'                => false,
				);
			}

			return array(
				'status'  => 200,
				'success' => true,
			);
		} catch ( \Exception $e ) {
			$this->error->set( 'exception', $e );
		}
	}

	/**
	 * Generates a JWT token for a logged-in POS user.
	 *
	 * This function validates the user's authentication key, checks if the user is authorized to access the POS system,
	 * and generates a JWT token if the user is valid. The token is stored in a cookie and returned in the response.
	 *
	 * @param array $request An associative array containing the request data, including the logged-in user's ID.
	 *                       Expected key: 'logged_in_user_id' (int).
	 *
	 * @return array Returns an associative array with the following structure:
	 *              - 'error' (bool): Indicates if an error occurred.
	 *              - 'message' (string): A message describing the result or error.
	 *              - 'token' (string|null): The generated JWT token, or null if an error occurred.
	 *              If the authentication key is invalid, it returns a specific error response with:
	 *              - 'session_id' (string): The invalid session ID.
	 *              - 'status' (int): HTTP status code (401 for unauthorized).
	 *              - 'invalid_auth_key_error' (string): Error message for invalid authentication key.
	 *              - 'success' (bool): Indicates if the operation was successful.
	 *
	 * @throws \Exception Throws an exception if the user is not allowed to access the resource or if an error occurs
	 *                    during token generation.
	 */
	public function get_jwt_token( $request ) {
		$response = array(
			'error'   => true,
			'message' => '',
		);

		try {
			$user_id = $request['logged_in_user_id'];

			$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );

			if ( 'ok' !== $validate_auth_key ) {
				return array(
					'session_id'             => $validate_auth_key,
					'status'                 => 401,
					'invalid_auth_key_error' => esc_html__( 'Please provide valid Auth Key.', 'wc_pos' ),
					'success'                => false,
				);
			}

			$user = get_user_by( 'ID', $user_id );

			if ( empty( $user ) || ( ! in_array( 'pos_user', $user->roles, true ) && apply_filters( 'wkwcpos_remove_access', false ) ) ) {
				throw new \Exception( esc_html__( 'Your are not allowed to access this resource.', 'wc_pos' ) );
			}

			$node_server_helper = Server\WC_Pos_Server_Helper::get_instance();

			$token = ! empty( $_COOKIE[ 'wkwcpos_jwt_auth_token_' . $user->ID ] ) ? sanitize_text_field( $_COOKIE[ 'wkwcpos_jwt_auth_token_' . $user->ID ] ) : false;
			$token = false;

			if ( ! ( $token && $this->jwt_auth_instance->verify_token( $token )['is_valid'] ) ) {
				$data = array(
					'id'            => $user->ID,
					'display_name'  => $user->display_name,
					'email'         => $user->user_email,
					'nicename'      => $user->user_nicename,
					'firstname'     => $user->first_name,
					'lastname'      => $user->last_name,
					'mobile_number' => get_user_meta( $user->ID, 'mobile_number', true ),
					'roles'         => $user->roles,
					'outlet_id'     => $this->outlet_helper->wcpos_cc_get_current_user_outlet_id( $user_id ),
				);

				$server_creds = $node_server_helper->get_server_configuration( false, false );

				$protocol       = isset( $server_creds['server_https_status'] ) && 'enable' === $server_creds['server_https_status'] ? 'https' : 'http';
				$server_address = isset( $server_creds['server_address'] ) ? $server_creds['server_address'] : '';
				$port           = isset( $server_creds['server_port'] ) ? $server_creds['server_port'] : '';
				$socket_url     = $protocol . '://' . $server_address . ':' . $port;

				$server_creds['socket_url'] = $socket_url;
				$data['socket_details']     = $server_creds;
				$data                       = apply_filters( 'wkwcpos_modify_jwt_token_data', $data );
				$token_response             = $this->jwt_auth_instance->create_token( $data );
				$token                      = isset( $token_response['token'] ) ? $token_response['token'] : false;

				setcookie( 'wkwcpos_jwt_auth_token_' . $user->ID, $token, time() + 43200 );
			}

			$response['token']   = $token;
			$response['message'] = esc_html__( 'Token created successfully!', 'wc_pos' );
			$response['error']   = false;
		} catch ( \Exception $ex ) {
			$response['message'] = $ex->getMessage();
		}
		return $response;
	}
}
