<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\Auth\WKWCPOS_Jwt_Auth;

/**
 * Register POS API Permission Check.
 *
 * @class WKWCPOS_API_Authentication
 */
class WKWCPOS_API_Authentication {
	/**
	 * Error.
	 *
	 * @var string $error Error.
	 */
	public $error = '';

	/**
	 * Jwt auth class instance.
	 *
	 * @var object $jwt_auth_instance Jwt auth class instance.
	 */
	public $jwt_auth_instance = null;

	/**
	 * Constructor of the class.
	 */
	public function __construct() {
		$this->jwt_auth_instance = WKWCPOS_Jwt_Auth::get_instance();
	}

	/**
	 * Request authenticate function.
	 *
	 * @param int $user_id User id.
	 *
	 * @throws \Exception Exception errors.
	 *
	 * @return string|bool If valid then it will return 'ok' otherwise it will return false.
	 */
	public function wkwcpos_authenticate_request( $user_id = '' ) {
		$is_valid = false;
		try {
			$auth_key = '';

			if ( function_exists( 'apache_request_headers' ) ) {
				$auth = apache_request_headers();

				if ( isset( $auth['authkey'] ) && ! empty( $auth['authkey'] ) ) {
					$auth_key = $auth['authkey'];
				} elseif ( isset( $auth['Authkey'] ) && ! empty( $auth['Authkey'] ) ) {
					$auth_key = $auth['Authkey'];
				} elseif ( isset( $auth['AUTHKEY'] ) && ! empty( $auth['AUTHKEY'] ) ) {
					$auth_key = $auth['AUTHKEY'];
				}
			} else {
				$auth_key = ! empty( $_SERVER['HTTP_AUTHKEY'] ) ? sanitize_text_field( $_SERVER['HTTP_AUTHKEY'] ) : '';
			}

			if ( ! empty( $auth_key ) ) {
				$response = $this->jwt_auth_instance->verify_token( $auth_key );

				if ( ! ( isset( $response['is_valid'] ) && $response['is_valid'] ) ) {
					throw new \Exception( false );
				}
			}

			$key = $this->jwt_auth_instance->get_existed_key_from_cookie();

			$cookie_token = $this->jwt_auth_instance->get_cookie_value( $key );
			$user_token   = $this->jwt_auth_instance->get_logged_in_user_token( $user_id, $key );

			if ( md5( $user_token ) !== $cookie_token ) {
				throw new \Exception( false );
			}

			$response = $this->jwt_auth_instance->verify_token( $user_token );

			if ( ! ( isset( $response['is_valid'] ) && $response['is_valid'] ) ) {
				throw new \Exception( false );
			}

			// Allowed roles to access the api.
			$allowed_roles = array( 'administrator', 'pos_user', 'kitchen_user', 'customer_qr', 'wk_marketplace_seller', 'wkpos_outlet_manager' );

			$allowed_roles = apply_filters( 'wkwcpos_allow_user_roles_to_acess_pos_api', $allowed_roles, $user_id );

			$user = get_userdata( $user_id );

			if ( ! empty( $user ) && isset( $user->roles ) ) {
				$roles = $user->roles;

				$intersection = array_intersect( $roles, $allowed_roles );

				if ( 0 < count( $intersection ) ) {
					$is_valid = 'ok';
				}
			}
		} catch ( \Exception $e ) {
			$is_valid = false;
		}

		return $is_valid;
	}
}
