<?php
/**
 * This file handles POS User data saving.
 *
 * @version 4.1.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Includes\Admin\User;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes\WC_Pos_Errors;
use WP_User;

if ( ! class_exists( 'WC_Pos_Manage_User' ) ) {
	/**
	 * This class handles POS User data saving.
	 *
	 * @package WooCommerce POS System
	 */
	class WC_Pos_Manage_User extends WC_Pos_Errors {
		/**
		 * Pos user/manager data.
		 *
		 * @var array $user_data POS user data.
		 */
		protected $user_data = '';

		/**
		 * POS outlet table name.
		 *
		 * @var string $table_name POS outlet table name.
		 */
		protected $table_name = '';

		/**
		 * POS outlet map table name.
		 *
		 * @var string $table_name2 POS outlet map table name.
		 */
		protected $table_name2 = '';

		/**
		 * Current logged in user id.
		 *
		 * @var int $current_user Current logged in user id.
		 */
		protected $current_user = '';

		/**
		 * WordPress database object.
		 *
		 * @var object $db WordPress database object.
		 */
		protected $db = '';

		/**
		 * Constructor of the class.
		 *
		 * @param array|string $data User data ( Default is empty ).
		 */
		public function __construct( $data = '' ) {
			global $wpdb;

			$this->db = $wpdb;

			$this->current_user = get_current_user_id();

			$this->table_name  = $this->db->prefix . 'woocommerce_pos_outlets';
			$this->table_name2 = $this->db->prefix . 'woocommerce_pos_outlet_map';

			$this->user_data = $data;

			$this->wk_wc_manage_pos_user_data();
		}

		/**
		 * Manage pos user data.
		 *
		 * @return void
		 */
		public function wk_wc_manage_pos_user_data() {
			$pos_user = filter_input( INPUT_GET, 'pos_user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $this->user_data ) && check_admin_referer( 'pos_action', 'pos_nonce_field' ) ) {
				$this->user_data = apply_filters( 'change_pos_user_data_before_add', $this->user_data );

				$user     = isset( $pos_user ) ? get_user_by( 'ID', intval( $pos_user ) ) : '';
				$email    = isset( $this->user_data['_pos_user_email'] ) ? sanitize_email( $this->user_data['_pos_user_email'] ) : '';
				$tel_no   = isset( $this->user_data['_pos_user_tel_no'] ) ? absint( wc_sanitize_phone_number( $this->user_data['_pos_user_tel_no'] ) ) : '';
				$password = isset( $this->user_data['_pos_user_password'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_user_password'] ) ) : '';
				$fname    = isset( $this->user_data['_pos_user_fname'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_user_fname'] ) ) : '';
				$lname    = isset( $this->user_data['_pos_user_lname'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_user_lname'] ) ) : '';
				$outlet   = isset( $this->user_data['_pos_outlet'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_outlet'] ) ) : '';
				$username = isset( $this->user_data['_pos_username'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_username'] ) ) : '';
				$pic      = isset( $this->user_data['_pos_user_pic_val'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_user_pic_val'] ) ) : '';
				$status   = isset( $this->user_data['_pos_status'] ) ? sanitize_text_field( wp_unslash( $this->user_data['_pos_status'] ) ) : '';

				if ( ! empty( $user ) ) {
					if ( empty( $email ) ) {
						$message = esc_html__( 'Pos manager email is empty ', 'wc_pos' );
						parent::set_error_code( 1 );
						parent::wk_wc_pos_print_notification( $message );
					}
				} else {
					if ( empty( $email ) ) {
						$message = esc_html__( 'Pos manager email is mandatory ', 'wc_pos' );
						parent::set_error_code( 1 );
						parent::wk_wc_pos_print_notification( $message );
					}

					if ( ! filter_var( $email, FILTER_VALIDATE_EMAIL ) ) {
						$message = esc_html__( 'Pos manager email is not valid ', 'wc_pos' );
						parent::set_error_code( 1 );
						parent::wk_wc_pos_print_notification( $message );
					}

					if ( email_exists( $email ) ) {
						$message = esc_html__( 'Pos manager email is already in use.', 'wc_pos' );
						parent::set_error_code( 1 );
						parent::wk_wc_pos_print_notification( $message );
					}
				}

				if ( ! empty( $tel_no ) ) {
					if ( strlen( $tel_no ) > 0 && strlen( $tel_no ) < 8 ) {
						$message = esc_html__( 'Pos manager telephone number is not valid.', 'wc_pos' );
						parent::set_error_code( 1 );
						parent::wk_wc_pos_print_notification( $message );
					}
				} else {
					$message = esc_html__( 'Pos manager telephone number is mandatory ', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( empty( $password ) && empty( $user ) ) {
					$message = esc_html__( 'Pos manager password is mandatory.', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}
				if ( empty( $fname ) ) {
					$message = esc_html__( 'Pos manager first name is mandatory.', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( empty( $lname ) ) {
					$message = esc_html__( 'Pos manager last Name is mandatory.', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( $status < 0 && $status > 1 ) {
					$message = esc_html__( 'Pos manager status is mandatory ', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( ! empty( $username ) && username_exists( $username ) ) {
					$message = esc_html__( 'Username is already in use, Please try different USERNAME.', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( empty( $user ) && preg_match( '/([%$#\*]+)/', $username ) ) {
					$message = esc_html__( 'Username does not allow Special Characters.', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( empty( $user ) && ( strlen( $username ) < 5 || strlen( $username ) > 20 ) ) {
					$message = esc_html__( 'Username length should be Greater then 5 and Less then 20.', 'wc_pos' );
					parent::set_error_code( 1 );
					parent::wk_wc_pos_print_notification( $message );
				}

				if ( 0 === parent::get_error_code() ) {
					if ( empty( $user ) ) {
						// Create new user.
						$user_id = wp_create_user( $username, $password, $email );

						// Set the nickname.
						wp_update_user(
							array(
								'ID'         => $user_id,
								'nickname'   => $username,
								'first_name' => $fname,
								'last_name'  => $lname,
							)
						);

						if ( $tel_no ) {
							update_user_meta( $user_id, 'billing_phone', $tel_no );
						}

						if ( $pic ) {
							update_user_meta( $user_id, 'shr_pic', $pic );
						}
						update_user_meta( $user_id, 'wp_login_pass', $this->wkwcpos_encrypt_string( $password ) );

						// Set the role.
						$user = new WP_User( $user_id );
						$user->set_role( 'pos_user' );

						if ( '1' === (string) $status ) {
							$data = array( 'user_status' => 1 ); // NULL value.
						} else {
							$data = array( 'user_status' => 0 ); // NULL value.
						}
						$format       = array( '%d' );  // Ignored when corresponding data is NULL, set to NULL for readability.
						$where        = array( 'id' => $user_id ); // NULL value in WHERE clause.
						$where_format = array( '%d' );  // Ignored when corresponding WHERE data is NULL, set to NULL for readability.
						$this->db->update( $this->db->prefix . 'users', $data, $where, $format, $where_format );

						do_action( 'wkwc_after_create_pos_user', $this->user_data, $user_id );

						if ( ! empty( $outlet ) || '' !== $outlet ) {
							$this->db->delete(
								$this->table_name2,
								array(
									'user_id' => $user_id,
								),
								array( '%d' )
							);

							$this->db->insert(
								$this->table_name2,
								array(
									'user_id'   => $user_id,
									'outlet_id' => $outlet,
								),
								array(
									'%d',
									'%d',
								)
							);
						}

						// Email the user.
						$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';

						$link = home_url( '/' . $pos_endpoint );

						$msg = sprintf( esc_html__( "Welcome! you are now new pos user.\n\n Your username: %1\$s \n\n Your Password: %2\$s \n\n Login Link: %3\$s", 'wc_pos' ), $username, $password, $link );
						if ( 'enabled' === get_option( '_pos_mails_at_pos_end', 'enabled' ) ) {
							wp_mail( $email, $msg, esc_html__( 'User Created Successfully', 'wc_pos' ) );
						}
						$message = esc_html__( 'Pos manager created successfully', 'wc_pos' );
						parent::wk_wc_pos_print_notification( $message );
					} else {
						// Update user.
						$pos_user = intval( $pos_user );
						// Set the nickname.
						wp_update_user(
							array(
								'ID'          => $pos_user,
								'nickname'    => $username,
								'first_name'  => $fname,
								'last_name'   => $lname,
								'user_status' => $status,
								'user_email'  => $email,
							)
						);
						update_user_meta( $pos_user, 'billing_phone', $tel_no );
						update_user_meta( $pos_user, 'shr_pic', $pic );
						// Set the role.
						$user = new WP_User( $pos_user );

						if ( '1' === (string) $status ) {
							$data = array( 'user_status' => 1 ); // NULL value.
						} else {
							$data = array( 'user_status' => 0 ); // NULL value.
						}
						$format       = array( '%d' );  // Ignored when corresponding data is NULL, set to NULL for readability.
						$where        = array( 'id' => $pos_user );
						$where_format = array( '%d' );  // Ignored when corresponding WHERE data is NULL, set to NULL for readability.
						$this->db->update( $this->db->prefix . 'users', $data, $where, $format, $where_format );
						do_action( 'wkwc_after_create_pos_user', $this->user_data, $pos_user );
						if ( ! empty( $outlet ) || '-1' !== $outlet ) {
							$this->db->delete(
								$this->table_name2,
								array(
									'user_id' => $pos_user,
								),
								array( '%d' )
							);

							$this->db->insert(
								$this->table_name2,
								array(
									'user_id'   => $pos_user,
									'outlet_id' => $outlet,
								),
								array(
									'%d',
									'%d',
								)
							);
						}
						$message = esc_html__( 'Profile Updated Successfully.', 'wc_pos' );
						parent::wk_wc_pos_print_notification( $message );
					}
				} else {
					$message = esc_html__( 'Please fill up all the required fields ', 'wc_pos' );
					parent::wk_wc_pos_print_notification( $message );
				}
			}
		}

		/**
		 * Encrypts a string using OpenSSL encryption with a specified method and key.
		 *
		 * This function uses the AES-256-CBC encryption method (or any other method you specify)
		 * and generates a random initialization vector (IV) for each encryption.
		 * The encrypted data is then returned as a base64-encoded string, which includes
		 * both the encrypted data and the IV, separated by '::' for easy transmission or storage.
		 *
		 * @param string $data The data to be encrypted.
		 * @param string $key The encryption key (defaults to 'wp_password').
		 * @param string $method The encryption method (defaults to 'AES-256-CBC').
		 *
		 * @return string The base64-encoded encrypted data and IV.
		 */
		public function wkwcpos_encrypt_string( $data, $key = 'wp_password', $method = 'AES-256-CBC' ): string {
			$iv = openssl_random_pseudo_bytes( openssl_cipher_iv_length( $method ) ); // Initialization vector.
			// Encrypt the data.
			$encryptedData = openssl_encrypt( $data, $method, $key, 0, $iv );
			// Base64 encode the encrypted data and IV to store or transmit.
			return base64_encode( $encryptedData . '::' . $iv );
		}

		/**
		 * Decrypts an encrypted string using OpenSSL decryption with a specified method and key.
		 *
		 * This function decodes the base64-encoded encrypted data and IV, then uses the
		 * AES-256-CBC (or other specified) decryption method to return the original plaintext data.
		 *
		 * @param string $encrypt_data The base64-encoded encrypted data and IV.
		 * @param string $key The encryption key (defaults to 'wp_password').
		 * @param string $method The encryption method (defaults to 'AES-256-CBC').
		 *
		 * @return string The decrypted data.
		 */
		public function wkwcpos_decrypt_string( $encrypt_data, $key = 'wp_password', $method = 'AES-256-CBC' ): string {
			list($encryptedData, $iv) = explode( '::', base64_decode( $encrypt_data ), 2 );
			return openssl_decrypt( $encryptedData, $method, $key, 0, $iv );
		}
	}
}
