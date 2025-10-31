<?php
/**
 * Point of Sale Email Handler Class.
 *
 * @package WooCommerce Point of Sale
 * @version 6.0.0
 */

namespace WKWC_POS\Includes\Emails;

defined( 'ABSPATH' ) || exit();

use WKWC_POS\Includes\Emails\Actions;

if ( ! class_exists( 'Wkwcpos_Email_Handler' ) ) {

	/**
	 * Email loader class.
	 */
	class Wkwcpos_Email_Handler {
		/**
		 * Instance of this class.
		 *
		 * @var Object $instance Instance of this class.
		 */
		private static $instance = null;

		/**
		 * A private constructor of this class.
		 */
		private function __construct() {
			add_filter( 'woocommerce_email_classes', array( $this, 'add_email_classes' ), 10, 1 );
			add_filter( 'woocommerce_email_actions', array( $this, 'add_email_actions' ), 10, 1 );
		}

		/**
		 * Get instance method.
		 */
		public static function get_instance() {
			self::$instance = empty( self::$instance ) ? new self() : self::$instance;
			return self::$instance;
		}

		/**
		 * Add email classes.
		 *
		 * @param array $email_classes Email classes.
		 *
		 * @return array $email_classes Email classes.
		 */
		public function add_email_classes( $email_classes ) {
			$email_classes['wkwcpos_drawer_email'] = new Actions\Wkwcpos_Drawer_Mail();
			return apply_filters( 'wkwcpos_modify_email_classes', $email_classes );
		}

		/**
		 * Add email actions.
		 *
		 * @param array $email_actions Email actions.
		 *
		 * @return array $email_actions Email actions.
		 */
		public function add_email_actions( $email_actions ) {
			$email_actions[] = 'wkwcpos_drawer_email';
			return apply_filters( 'wkwcpos_modify_email_actions', $email_actions );
		}
	}


}
