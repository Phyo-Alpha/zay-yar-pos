<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Login;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Helper\Auth;

/**
 * Pos user login api.
 */
class WKWCPOS_API_Login_User {
	/**
	 * Base name.
	 *
	 * @var string $base The route base.
	 */
	public $base = 'login';

	/**
	 * Logout base name.
	 *
	 * @var string $logout_base Logout base name.
	 */
	public $logout_base = 'logout';

	/**
	 * Namespace name.
	 *
	 * @var string $namespace The route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Authentication class object.
	 *
	 * @var object $authentication Authentication class object.
	 */
	public $authentication;

	/**
	 * Jwt auth class instance.
	 *
	 * @var object $jwt_auth_instance Jwt auth class instance.
	 */
	protected $jwt_auth_instance = null;


	/**
	 * Constructor of the class.
	 */
	public function __construct() {
		$this->authentication    = new WKWCPOS_API_Authentication();
		$this->jwt_auth_instance = Auth\WKWCPOS_Jwt_Auth::get_instance();
	}

	/**
	 * User login api callback.
	 *
	 * @param array $request Request array.
	 *
	 * @throws \Exception Exception errors.
	 *
	 * @return array $response Response.
	 */
	public function user_login( $request ) {
		$response = array(
			'success' => false,
			'message' => '',
		);

		try {
			if ( ! isset( $request['username'] ) || ! isset( $request['password'] ) ) {
				throw new \Exception( esc_html__( 'Please provide all parameters.', 'wc_pos' ) );
			}

			$username = sanitize_text_field( $request['username'] );
			$password = sanitize_text_field( $request['password'] );

			if ( empty( $username ) || empty( $password ) ) {
				throw new \Exception( esc_html__( 'Invalid username or password.', 'wc_pos' ) );
			}

			$remember = ! empty( $request['remember'] ) && 'yes' === $request['remember'] ? true : false;

			$creds = array(
				'user_login'    => $username,
				'user_password' => $password,
				'remember'      => $remember,
			);

			$user = wp_signon( $creds, is_ssl() );

			if ( is_wp_error( $user ) ) {
				throw new \Exception( esc_html__( 'Invalid username or password.', 'wc_pos' ) );
			}

			$allowed_roles = array( 'pos_user' );

			if ( ! array_intersect( $allowed_roles, (array) $user->roles ) ) {
				throw new \Exception( esc_html__( 'You are not authorized to login.', 'wc_pos' ) );
			}

			$user_id = $user->ID;

			$user_data = get_userdata( $user_id );
			$payload   = array(
				'id'          => $user_id,
				'username'    => $user_data->user_login,
				'email'       => $user_data->user_email,
				'displayname' => $user_data->display_name,
				'first_name'  => get_user_meta( $user_id, 'first_name', true ),
				'last_name'   => get_user_meta( $user_id, 'last_name', true ),
				'full_name'   => trim( get_user_meta( $user_id, 'first_name', true ) . ' ' . get_user_meta( $user_id, 'last_name', true ) ),
				'phone'       => get_user_meta( $user_id, 'billing_phone', true ),
				'roles'       => $user_data->roles,
			);

			$token = $this->jwt_auth_instance->create_token( $payload );

			if ( empty( $token ) || $token['error'] || empty( $token['token'] ) ) {
				throw new \Exception( esc_html__( 'Something went wrong please try again later.', 'wc_pos' ) );
			}

			$response = array(
				'success' => true,
				'message' => esc_html__( 'User login sucessfully.', 'wc_pos' ),
				'authkey' => $token['token'],
			);

			wp_set_current_user( $user_id );
			wp_set_auth_cookie( $user_id, true );
		} catch ( \Exception $e ) {
			$response['message'] = $e->getMessage();
		}

		return $response;
	}

	/**
	 * User logout api callback.
	 *
	 * @param array $request Request array.
	 *
	 * @throws \Exception Exception errors.
	 *
	 * @return array $response Response.
	 */
	public function user_logout( $request ) {
		$response = array(
			'success' => false,
			'message' => '',
		);

		try {
			$user_id = isset( $request['logged_in_user_id'] ) ? intval( $request['logged_in_user_id'] ) : 0;

			if ( empty( $user_id ) ) {
				throw new \Exception( esc_html__( 'Invalid logged user id.', 'wc_pos' ) );
			}

			$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );

			if ( 'ok' !== $validate_auth_key ) {
				throw new \Exception( esc_html__( 'Invalid request.', 'wc_pos' ) );
			}

			wp_logout();

			$response = array(
				'success' => true,
				'message' => esc_html__( 'User logged out sucessfully.', 'wc_pos' ),
			);
		} catch ( \Exception $e ) {
			$response['message'] = $e->getMessage();
		}

		return $response;
	}

	/**
	 * Check user exist.
	 *
	 * @param string $email User email.
	 * @param string $pass User password.
	 *
	 * @return bool $user_exist Whether user exist or not.
	 */
	public function check_user_exist( $email, $pass ) {

		$user_exist = wp_authenticate( $email, $pass );

		if ( array_key_exists( 'errors', (array) $user_exist ) ) {
			$user_exist = false;
		}
		return $user_exist;
	}
}
