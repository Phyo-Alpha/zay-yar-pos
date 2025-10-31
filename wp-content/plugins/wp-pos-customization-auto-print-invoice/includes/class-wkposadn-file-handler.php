<?php
/**
 * File handler class file.
 *
 * @package Woo POS Addon - Customization
 * @version 1.0.0
 */

namespace WKPOSAUTOPRINT\Includes;

use WKPOSAUTOPRINT\Includes\Front;

defined( 'ABSPATH' ) || exit();

if ( ! class_exists( 'WKPOSADN_File_Handler' ) ) {

	/**
	 * File handler class.
	 */
	class WKPOSADN_File_Handler {

		/**
		 * Constructor of the file.
		 */
		public function __construct() {
			new Front\WKPOSADN_Auto_Print_Front_Hooks();

		}

	}

}
