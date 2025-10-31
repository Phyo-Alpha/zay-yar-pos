<?php
/**
 * File Handler.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

namespace POSADDONSRGW\Includes;

defined( 'ABSPATH' ) || exit;

/**
 * File handler class.
 */
class Wkpossrgw_File_Handler {
	/**
	 * File handler construct.
	 */
	public function __construct() {
		if ( ! is_admin() ) {
			new Front\Wkpossrgw_Front_Hooks();
		} else {
			new Admin\Wkpossrgw_Admin_Hooks();
		}
	}
}
