<?php
/**
 * Plugin erros
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

namespace POSADDONSRGW\Inc;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Wkpossrgw_Errors' ) ) {
	/**
	 * Notifications handling
	 */
	class Wkpossrgw_Errors {
		/**
		 * Error code.
		 *
		 * @var int $error_code Error code.
		 */
		public $error_code = 0;

		/**
		 * Construct.
		 *
		 * @param int $error_code Error code.
		 */
		public function __construct( $error_code = 0 ) {
			$this->error_code = $error_code;
		}

		/**
		 * Set error code
		 *
		 * @param int $code notice code.
		 */
		public function set_error_code( $code = null ) {
			if ( ! is_null( $code ) ) {
				$this->error_code = $code;
			}
		}

		/**
		 * Get error code
		 *
		 * @return int
		 */
		public function get_error_code() {
			return $this->error_code;
		}

		/**
		 * Print the notice
		 *
		 * @param string $message notice message.
		 * @return void
		 */
		public function wkpossrgw_print_notification( $message ) {
			if ( is_admin() ) {
				if ( 0 === $this->error_code ) {
					echo '<div class="notice notice-success">';
					echo '<p>' . esc_html( $message ) . '</p>';
					echo '</div>';
				} elseif ( 1 === $this->error_code ) {
					echo '<div class="notice notice-error">';
					echo '<p>' . esc_html( $message ) . '</p>';
					echo '</div>';
				}
			} elseif ( 0 === $this->error_code ) {
					wc_print_notice( $message, 'success' );
			} elseif ( 1 === $this->error_code ) {
				wc_print_notice( $message, 'error' );
			}
		}
	}
}
