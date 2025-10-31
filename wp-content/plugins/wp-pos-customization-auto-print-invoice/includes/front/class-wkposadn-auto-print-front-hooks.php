<?php
/**
 * Front hooks handler class file.
 *
 * @package Woo POS Addon - Customization
 * @version 1.0.0
 */

namespace WKPOSAUTOPRINT\Includes\Front;

defined( 'ABSPATH' ) || exit();

if ( ! class_exists( 'WKPOSADN_Auto_Print_Front_Hooks' ) ) {
	/**
	 * Front hooks handler class.
	 */
	class WKPOSADN_Auto_Print_Front_Hooks {

		/**
		 * Constructor of the class.
		 */
		public function __construct() {

			$function_handler = new WKPOSADN_Front_Functions();

			add_action( 'wkwcpos_enqueue_pos_scripts', array( $function_handler, 'wkposadn_auto_print_enqueue_pos_scripts' ) );

		}

	}

}
