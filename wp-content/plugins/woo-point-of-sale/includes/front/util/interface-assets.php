<?php
/**
 * This file handles assets interface.
 *
 * @version 4.1.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Includes\Front\Util;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

/**
 * Assets interface.
 */
interface Assets_Interface {
	/**
	 * Pos init function.
	 *
	 * @return void
	 */
	public function wk_wc_pos_init();

	/**
	 * Enqueue scripts admin.
	 *
	 * @return void
	 */
	public function wk_wc_pos_enqueue_admin_scripts();

	/**
	 * Enqueue scripts front.
	 *
	 * @return void
	 */
	public function wk_wc_pos_enqueue_front_scripts();
}
