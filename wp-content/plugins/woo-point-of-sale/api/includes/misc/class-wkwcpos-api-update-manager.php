<?php
/**
 * WooCommerce POS API Setup.
 *
 * @package WooCommerce Point of Sale
 * @version    1.0.0
 */

namespace WKWC_POS\Api\Includes\Misc;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;

/**
 * Update manager api class.
 */
class WKWCPOS_API_Update_Manager {
	/**
	 * Base Name.
	 *
	 * @var string the route base
	 */
	public $base = 'update-manager';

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
	 * Constructor.
	 */
	public function __construct() {
		$this->error          = new WKWCPOS_API_Error_Handler();
		$this->authentication = new WKWCPOS_API_Authentication();
	}

	/**
	 * Update pos manager API Callback.
	 *
	 * @param array $request Request arrray.
	 *
	 * @return bool $response|$exception.
	 */
	public function update_pos_manager( $request ) {

		try {
			$error    = '';
			$response = array();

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

			$user_arr = '';

			$user_first_name = isset( $request['pos-user-fname'] ) ? sanitize_text_field( $request['pos-user-fname'] ) : '';
			$user_last_name  = isset( $request['pos-user-lname'] ) ? sanitize_text_field( $request['pos-user-lname'] ) : '';

			$oldpwd = isset( $request['pos-user-ppwd'] ) ? sanitize_text_field( $request['pos-user-ppwd'] ) : '';

			$npwd = isset( $request['pos-user-npwd'] ) ? sanitize_text_field( $request['pos-user-npwd'] ) : '';

			$cpwd = isset( $request['pos-user-cpwd'] ) ? sanitize_text_field( $request['pos-user-cpwd'] ) : '';

			if ( ! empty( $npwd ) && ! empty( $cpwd ) && $npwd === $cpwd ) {
					$user_arr = $npwd;
			}

			if ( ! empty( $user_id ) ) {
				$pos_user = $user_id;
			}

			if ( ! empty( $user_first_name ) ) {
				update_user_meta( $pos_user, 'first_name', $user_first_name );
			}

			if ( ! empty( $user_last_name ) ) {
				update_user_meta( $pos_user, 'last_name', $user_last_name );
			}

			if ( ! empty( $user_arr ) ) {
				$user_data = get_userdata( $pos_user );

				if ( wp_check_password( $oldpwd, $user_data->user_pass, $pos_user ) && ! empty( $user_arr ) ) {
					$user = new \WP_User( $pos_user );
					wp_set_password( $user_arr, $pos_user );
					$creds = array(
						'user_login'    => ! empty( $user->data->user_email ) ? $user->data->user_email : '',
						'user_password' => $user_arr,
						'remember'      => false,
					);
					wp_signon( $creds, false );
				} else {
					$error = esc_html__( 'Old Password is wrong.', 'wc_pos' );
				}
			}
			$url  = '';
			$file = ! empty( $_FILES['pos-user-profile-image'] ) ? wc_clean( $_FILES['pos-user-profile-image'] ) : '';
			if ( ! empty( $file ) && empty( $error ) ) {
				// Ensure file exists and has necessary properties.
				if ( isset( $file['name'], $file['tmp_name'], $file['type'] ) && ! empty( $file['tmp_name'] ) ) {
					// Sanitize the file name to remove any unsafe characters.
					$file_name = sanitize_file_name( $file['name'] );

					// Sanitize the file type (mime type).
					$file_type = sanitize_mime_type( $file['type'] );

					// Ensure the file is of an allowed type (e.g., PNG, JPG, JPEG).
					$allowed_types = array( 'image/png', 'image/jpeg', 'image/jpg' );

					if ( in_array( $file_type, $allowed_types, true ) ) {

						// Sanitize the temporary file path.
						$file_tmp = sanitize_text_field( $file['tmp_name'] );

						// Determine the file extension based on MIME type.
						$ext = explode( '/', $file_type );
						$ext = isset( $ext[1] ) ? $ext[1] : 'png';

						// Create a unique file name.
						$file_name = 'profile_image_' . $pos_user . '.' . $ext;

						// Proceed with the file upload.
						$uploaded = wp_upload_bits( $file_name, null, file_get_contents( $file_tmp ) ); // phpcs:ignore.

						// Check if file was uploaded successfully.
						if ( ! empty( $uploaded ) && isset( $uploaded['url'] ) ) {
							$url = $uploaded['url'];

							// Get the upload directory.
							$dir = wp_upload_dir();

							// Split the URL to get the relative path.
							$folder_url = explode( $dir['baseurl'], $url );

							// Save the uploaded file's URL relative path.
							if ( isset( $folder_url[1] ) ) {
								update_user_meta(
									$user_id,
									'shr_pic',
									$folder_url[1]
								);
							}
						} else {
							$error = esc_html__( 'File not uploaded!', 'wc_pos' );
						}
					} else {
						$error = esc_html__( 'File type not supported!', 'wc_pos' );
					}
				} else {
					$error = esc_html__( 'Invalid file data!', 'wc_pos' );
				}
			}

			if ( ! empty( $error ) ) {
				$response = array(
					'response' => false,
					'error'    => $error,
					'data'     => array(),
				);
			} else {
				$response = array(
					'response' => true,
					'error'    => '',
					'data'     => array(
						'first_name' => $user_first_name,
						'last_name'  => $user_last_name,
						'url'        => $url,
					),
				);
			}

			return apply_filters( 'wkwcpos_modify_update_manager_response_at_pos', $response, $request );
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}
}
