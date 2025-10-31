<?php
/**
 * Front functions class file.
 *
 * @package Woo POS Addon - Customization
 * @version 1.0.0
 */

namespace WKPOSAUTOPRINT\Includes\Front;

defined( 'ABSPATH' ) || exit();

if ( ! class_exists( 'WKPOSADN_Front_Functions' ) ) {
	/**
	 * Front functions class.
	 */
	class WKPOSADN_Front_Functions {

		/**
		 * POS scripts enqueue function
		 *
		 * @return void
		 */
		public function wkposadn_auto_print_enqueue_pos_scripts() {

			wp_enqueue_script( 'wkposadn-auto-print-pos-script', WKPOSADN_AUTO_PRINT_PLUGIN_URL . 'assets/js/app.js', array( 'wp-components', 'wp-hooks', 'wp-i18n' ), WKPOSADN_SCRIPT_AUTO_PRINT_VERSION );
		}
	}

}
