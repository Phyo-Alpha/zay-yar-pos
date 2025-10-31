<?php
/**
 * Jwt auth handler class file.
 *
 * @since 5.3.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Auth;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use WKWC_POS\Helper\Env;


if ( ! class_exists( 'WKWCPOS_Jwt_Auth' ) ) {
	/**
	 * Jwt auth handler class.
	 */
	class WKWCPOS_Jwt_Auth {
		/**
		 * Instance variable.
		 *
		 * @var object $instance Instance of this class.
		 */
		protected static $instance = null;

		/**
		 * Secret key for jwt authentication.
		 *
		 * @var string $secret_key Secret key for jwt authentication.
		 */
		private $secret_key = null;

		/**
		 * Dotenv class instance.
		 *
		 * @var object $dotenv Dotenv class instance.
		 */
		private $dotenv = null;

		/**
		 * Private constructor to prevent the creation of object using new keyword.
		 */
		private function __construct() {
			$this->dotenv = Env\WC_Pos_Env_Helper::get_instance();

			$secret_key = $this->dotenv->get( 'POS_JWT_SECRET_CODE' );

			if ( empty( $secret_key ) ) {
				$secret_key = md5( wp_generate_password( 30 ) );
				$this->dotenv->put( 'POS_JWT_SECRET_CODE', $secret_key );
			}

			$this->secret_key = $secret_key;
		}

		/**
		 * Ensures only one instance of this class is loaded or can be loaded.
		 *
		 * @return object $instance Instance of this class.
		 */
		public static function get_instance() {
			if ( ! static::$instance ) {
				static::$instance = new self();
			}
			return static::$instance;
		}

		/**
		 * Create authentication token.
		 *
		 * @param array $payload Data for jwt payload to create token.
		 *
		 * @return array $response Response of create auth token.
		 */
		public function create_token( $payload = array() ) {
			$response = array(
				'error'   => true,
				'message' => '',
			);
			try {
				if ( ! isset( $payload['exp'] ) ) {
					$payload['exp'] = ( time() + 60 * 60 * 24 ); // Default token expiry time 24hrs.
				}

				if ( ! isset( $payload['iss'] ) ) {
					$payload['iss'] = site_url(); // Default token expiry time.
				}

				$token             = JWT::encode( $payload, $this->secret_key, 'HS256' );
				$response['token'] = $token;
				$response['error'] = false;
			} catch ( \Exception $ex ) {
				$response['message'] = $ex->getMessage();
			}

			return $response;
		}

		/**
		 * Verify jwt authentication token.
		 *
		 * @param string $token JWT token to verify.
		 */
		public function verify_token( $token ) {
			$response = array(
				'is_valid' => false,
				'message'  => '',
			);
			try {
				$decoded = JWT::decode( $token, new Key( $this->secret_key, 'HS256' ) );

				$response['is_valid'] = true;
				$response['data']     = (array) $decoded;
				$response['message']  = esc_html__( 'Data verified successfully.', 'wc_pos' );
			} catch ( \Exception $ex ) {
				$response['message'] = $ex->getMessage();
			}

			return $response;
		}

		/**
		 * Get cookie key on which the cookie will save.
		 *
		 * @return string Cookie key.
		 */
		public function get_cookie_key() {
			return '_wkwcpos_aid_pos_key_' . wp_generate_password( 25, false, false );
		}

		/**
		 * Get existed key from cookie.
		 *
		 * @return string Existed cookie key.
		 */
		public function get_existed_key_from_cookie() {
			$existed_key = '';
			if ( is_array( $_COOKIE ) ) { //phpcs:ignore.
				$keys = array_keys( $_COOKIE ); //phpcs:ignore.

				$matched_key = array_filter(
					$keys,
					function ( $key ) {
						return strpos( $key, '_wkwcpos_aid_pos_key_' ) === 0;
					}
				);

				foreach ( $matched_key as $key ) {
					$existed_key = $key;
				}
			}

			return $existed_key;
		}

		/**
		 * Remove existing key from cookie.
		 *
		 * @param array $allowed_cookie Allowed cookie that will not remove from the cookie.
		 * @param int   $user_id User id.
		 */
		public function remove_existing_key_from_cookie( $allowed_cookie = array(), $user_id = 0 ) {
			$existing_key = $this->get_existed_key_from_cookie();

			if ( ! empty( $existing_key ) ) {
				if ( ! in_array( $existing_key, $allowed_cookie, true ) ) {
					setcookie( $existing_key, '', time() - 3600, '/' );
					unset( $_COOKIE[ $existing_key ] ); //phpcs:ignore.
					$this->delete_logged_in_user_token( $user_id, $existing_key );
					$this->remove_existing_key_from_cookie();
				}
			}
		}

		/**
		 * Get cookie data of the key.
		 *
		 * @param string $key Key to retrieve the cookie value.
		 *
		 * @return string Cookie value or empty string if not found.
		 */
		public function get_cookie_value( $key ) {
			$value = '';

			if ( is_array( $_COOKIE ) && isset( $_COOKIE[ $key ] ) ) { // phpcs:ignore.
				$value = $_COOKIE[ $key ]; // phpcs:ignore.
			}

			return $value;
		}


		/**
		 * Set logged in user token.
		 *
		 * @param int    $user_id Id of the logged in user.
		 * @param string $key Key on which token will save.
		 * @param string $token  Token value.
		 *
		 * @return bool $is_set True if set otherwise false.
		 */
		public function set_logged_in_user_token( $user_id, $key, $token ) {
			$is_set = false;

			if ( ! empty( $user_id ) && 0 < intval( $user_id ) && ! empty( $key ) ) {
				$user_tokens = get_user_meta( $user_id, '_wkwcpos_last_logged_in_token', true );
				$user_tokens = ! empty( $user_tokens ) && is_array( $user_tokens ) ? $user_tokens : array();

				$user_tokens[ $key ] = $token;
				update_user_meta( $user_id, '_wkwcpos_last_logged_in_token', $user_tokens );
				$is_set = true;
			}

			return $is_set;
		}


		/**
		 * Get logged in user token.
		 *
		 * @param int    $user_id Id of the logged in user.
		 * @param string $key Key to retrieve token.
		 *
		 * @return string $token Token value or empty string if not found.
		 */
		public function get_logged_in_user_token( $user_id, $key ) {
			$token = '';
			if ( ! empty( $user_id ) && 0 < intval( $user_id ) && ! empty( $key ) ) {
				$user_tokens = get_user_meta( $user_id, '_wkwcpos_last_logged_in_token', true );
				$user_tokens = ! empty( $user_tokens ) && is_array( $user_tokens ) ? $user_tokens : array();

				if ( isset( $user_tokens[ $key ] ) ) {
					$token = $user_tokens[ $key ];
				}
			}

			return $token;
		}

		/**
		 * Delete logged in user token.
		 *
		 * @param int    $user_id Id of the logged in / logged out user.
		 * @param string $key Key to retrieve the data.
		 *
		 * @return bool $is_deleted True if deleted otherwise false.
		 */
		public function delete_logged_in_user_token( $user_id, $key ) {
			$is_deleted = false;

			if ( ! empty( $key ) ) {
				$user_tokens = get_user_meta( $user_id, '_wkwcpos_last_logged_in_token', true );
				if ( ! empty( $user_tokens ) && is_array( $user_tokens ) && isset( $user_tokens[ $key ] ) ) {
					unset( $user_tokens[ $key ] );
					update_user_meta( $user_id, '_wkwcpos_last_logged_in_token', $user_tokens );
					$is_deleted = true;
				}
			}

			return $is_deleted;
		}
	}
}
