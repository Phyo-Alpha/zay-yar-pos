<?php
/**
 * Dotenv function class file.
 *
 * @version 5.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Env;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes;

if ( ! class_exists( 'WC_Pos_Env_Helper' ) ) {
	/**
	 * DotEnv class for env variables handling.
	 */
	class WC_Pos_Env_Helper {
		/**
		 * The directory where the .env file can be located.
		 *
		 * @var string
		 */
		protected $path;

		/**
		 * Error object.
		 *
		 * @var object $error_obj Error object.
		 */
		protected $error_obj;
		/**
		 * Is writable.
		 *
		 * @var boolean $is_writable Is writable.
		 */
		private $is_writable = false;
		/**
		 * Class instance.
		 *
		 * @var object $instance Instance of this class.
		 */
		private static $instance;

		/**
		 * Constructor of the class.
		 *
		 * @throws \Exception Exception.
		 */
		public function __construct() {

			$this->error_obj = new Includes\WC_Pos_Errors();

			$this->path = ABSPATH . '.env';

			if ( is_writable( dirname( $this->path ) ) ) {
				$this->is_writable = true;
				$this->create_env_file();
				$this->load();
			}
		}

		/**
		 * Singleton instance.
		 *
		 * @return Wpsr_Sdk_DotEnv $instance Instance of this class.
		 */
		public static function get_instance() {
			if ( null === self::$instance ) {
				self::$instance = new self();
			}

			return self::$instance;
		}

		/**
		 * Create env file if not exists.
		 *
		 * @throws \Exception Exception.
		 */
		private function create_env_file() {
			try {
				if ( ! file_exists( $this->path ) ) {
					file_put_contents( $this->path, '' );
				}
			} catch ( \Exception $e ) {
				$this->error_obj->set_error_code( 1 );
				$this->error_obj->wk_wc_pos_print_notification( $e->getMessage() );
			}
		}

		/**
		 * Loaded the env file to env globle.
		 *
		 * @throws \Exception Exception.
		 * @return void
		 */
		private function load() {
			try {
				$fun_exist = $this->check_function_exist( 'putenv' );

				if ( ! $fun_exist['status'] && is_admin() ) {
					throw new \Exception( $fun_exist['message'] );
				}

				$lines = file( $this->path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES );
				if ( ! empty( $lines ) ) {
					foreach ( $lines as $line ) {
						if ( 0 === strpos( trim( $line ), '#' ) ) {
							continue;
						}

						list($name, $value) = explode( '=', $line, 2 );
						$name               = trim( $name );
						$value              = trim( $value );

						if ( ! array_key_exists( $name, $_ENV ) ) {
							if ( function_exists( 'putenv' ) ) {
								putenv( sprintf( '%s=%s', $name, $value ) ); //phpcs:ignore
							}
							$_ENV[ $name ] = $value;
						}
					}
				}
			} catch ( \Exception $e ) {
				$this->error_obj->set_error_code( 1 );
				$this->error_obj->wk_wc_pos_print_notification( $e->getMessage() );
			}
		}

		/**
		 * Get env data by key.
		 *
		 * @param string $key Env key.
		 * @throws \Exception Exception.
		 * @return string
		 */
		public function get( $key = '' ) {
			try {
				$resp = '';
				if ( $this->is_writable ) {
					$fun_exist = $this->check_function_exist( 'getenv' );
					if ( ! $fun_exist['status'] && is_admin() ) {
						throw new \Exception( $fun_exist['message'] );
					}

					if ( function_exists( 'getenv' ) ) {
						$resp = ! empty( getenv( $key ) ) ? getenv( $key ) : '';
					}
				} else {
					$resp = $this->get_db_env( $key );
				}
				return $resp;
			} catch ( \Exception $e ) {
				$this->error_obj->set_error_code( 1 );
				$this->error_obj->wk_wc_pos_print_notification( $e->getMessage() );
			}
		}

		/**
		 * Put data to env.
		 *
		 * @param string $key Env key.
		 * @param string $value Env value.
		 * @throws \Exception Exception.
		 */
		public function put( $key, $value ) {
			try {
				if ( $this->is_writable ) {
					$fun_exist = $this->check_function_exist( 'putenv' );
					if ( ! $fun_exist['status'] && is_admin() ) {
						throw new \Exception( $fun_exist['message'] );
					}

					// Clean up the value to remove newlines.
					$value = is_array( $value ) ? implode( ',', $value ) : str_replace( "\n", '', $value );

					if ( function_exists( 'putenv' ) ) {
						putenv( sprintf( '%s=%s', $key, $value ) ); //phpcs:ignore
					}

					$_ENV[ $key ] = $value;

					// Build .env formatted content.
					$formatted_data = array();
					foreach ( $_ENV as $env_key => $env_value ) {
						if ( is_scalar( $env_value ) ) {
							$formatted_data[] = sprintf( '%s=%s', $env_key, $env_value );
						}
					}

				$fp = fopen( $this->path, 'w' ); //phpcs:ignore
					if ( $fp ) {
						fwrite( $fp, implode( "\n", $formatted_data ) ); //phpcs:ignore
						fclose( $fp );
					} else {
						throw new \Exception( 'Failed to open .env file for writing.' );
					}
				} else {
					$this->set_db_env( $key, $value );
				}
			} catch ( \Exception $e ) {
				$this->error_obj->set_error_code( 0 );
				$this->error_obj->wk_wc_pos_print_notification( $e->getMessage() );
			}
		}

		/**
		 * Get env data by key.
		 *
		 * @param string $key Env key.
		 * @throws \Exception Exception.
		 * @return array.
		 */
		public function get_db_env( $key ) {
			$data = get_option( 'wkwcpos_env_data', array() );
			return isset( $data[ $key ] ) ? $data[ $key ] : '';
		}


		/**
		 * Put data to env.
		 *
		 * @param string $key Env key.
		 * @param string $value Env value.
		 * @throws \Exception Exception.
		 */
		public function set_db_env( $key, $value ) {
			$data = get_option( 'wkwcpos_env_data', array() );

			if ( ! empty( $key ) ) {
				$data[ $key ] = $value;
				update_option( 'wkwcpos_env_data', $data );
			}
		}
		/**
		 * Checks if a given function is disabled in the PHP environment.
		 *
		 * This method retrieves the list of disabled functions from the PHP configuration
		 * and checks if the specified function is among them.
		 *
		 * @param string $function_name The name of the function to check.
		 * @return array.
		 */
		public function check_function_exist( $function_name ): array {
			// Get the list of disabled functions.
			$disabled_functions = ini_get( 'disable_functions' );

			// Convert the string of disabled functions into an array.
			$disabled_functions_array = explode( ',', $disabled_functions );

			// Trim any whitespace from the function names.
			$disabled_functions_array = array_map( 'trim', $disabled_functions_array );

			$status = true;
			$msg    = '';
			// Check if the specified function is in the list of disabled functions.
			if ( in_array( $function_name, $disabled_functions_array, true ) ) {
				$status = false;
				$msg    = sprintf( '%s ' . esc_html__( 'Function is disabled in php.ini file, Kindly enable the function first in php.ini to use the Node server functionality in Point of sale.', 'wc_pos' ), esc_html( $function_name ) );
			}

			// Return true if the function is disabled, false otherwise.
			return array(
				'status'  => $status,
				'message' => $msg,
			);
		}
	}
}
