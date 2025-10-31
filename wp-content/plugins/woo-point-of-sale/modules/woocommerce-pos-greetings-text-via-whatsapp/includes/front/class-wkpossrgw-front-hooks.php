<?php
/**
 * Front hooks.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

namespace POSADDONSRGW\Includes\Front;

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'WKPOSSRGW_Front_Hooks' ) ) {
	/**
	 * Front hooks class.
	 */
	class WKPOSSRGW_Front_Hooks {
		/**
		 * Front hooks.
		 */
		public function __construct() {
			$function_handler = new Wkpossrgw_Front_Functions();

			add_action( 'wkwcpos_enqueue_pos_scripts', array( $function_handler, 'wkpossrgw_enqueue_front_scripts' ), 10 );
			add_filter( 'wkwcpos_add_custom_css', array( $function_handler, 'wkpossrgw_add_custom_handle' ) );
			add_action( 'rest_api_init', array( $function_handler, 'wkpossrgw_register_api_routes' ) );
			add_action( 'wkwcpos_after_creating_order', array( $function_handler, 'wkpossrgw_create_order_notification' ), 10, 3 );
		}
	}
}
