<?php
/**
 * This file handles all front end actions.
 *
 * @version 4.1.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Includes\Front;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Store' ) ) {

	/**
	 * Pos store class.
	 */
	class WC_Pos_Store {
		/**
		 * Pos global store method.
		 */
		public function wc_pos_global_store() {

			$defaultstate = array(

				'cashier'         => array(
					'first_name'  => '',
					'last_name'   => '',
					'email'       => '',
					'isLoggedIn'  => false,
					'isFetching'  => 0,
					'cashier_id'  => '',
					'profile_pic' => '',
					'logout_url'  => '',
				),
				'categories'      => array(
					'list'       => '',
					'isFetching' => 0,
				),
				'currency'        => array(
					'list'       => '',
					'isFetching' => 0,
					'default'    => '',
				),
				'countries'       => array(
					'list'       => '',
					'isFetching' => 0,
				),
				'tax'             => array(
					'list'       => '',
					'isFetching' => 0,
				),
				'invoice'         => '',
				'products'        => array(
					'list'       => '',
					'isFetching' => 0,
					's'          => '',
					'sproducts'  => '',
					'category'   => '',
					'cproducts'  => '',
				),

				'printers'        => array(
					'list'       => array(
						array( 'a4' => 'A4 Page' ),
						array( 'a3' => 'A3 Page' ),
						array( 'T88V' => 'Epson TM-T88V Thermal Page' ),
						array( 'a5' => 'A5 Page' ),
						array( 'a6' => 'A6 Page' ),
					),
					'isFetching' => 1,
					'default'    => ! empty( get_option( '_pos_printer_type' ) ) ? get_option( '_pos_printer_type' ) : 'a4',
				),
				'customers'       => array(
					'list'       => '',
					'isFetching' => 0,
					'default'    => 0,
					's'          => '',
					'scustomer'  => '',
				),
				'orders'          => array(
					'list'          => '',
					'isFetching'    => 0,
					's'             => '',
					'sorder'        => '',
					'orders'        => '',
					'offlineOrders' => '',
				),
				'cart'            => array(
					'list'       => '',
					'isFetching' => 0,
					'total'      => '',
				),
				'discount'        => array(
					'list'       => '',
					'isFetching' => 0,
				),
				'coupon'          => array(
					'list'       => '',
					'isFetching' => 0,
				),
				'hold'            => array(
					'list'       => '',
					'isFetching' => 1,
				),
				'sale'            => array(
					'list'       => '',
					'isFetching' => 1,
				),
				'configs'         => '',
				'loader'          => array(
					'status'     => false,
					'text'       => '',
					'fullscreen' => false,
				),
				'sideMenuVisible' => false,
				'current_cart'    => 0,

			);

			$defaultstate = apply_filters( 'wc_pos_global_store', $defaultstate );

			return $defaultstate;
		}


		/**
		 * Pos reducers.
		 */
		public function wc_pos_reducers() {

			$reducers = array(
				'sideMenuVisible',
				'current_cart',
				'currency',
				'customers',
				'categories',
				'tax',
				'invoice',
				'countries',
				'cashier',
				'products',
				'orders',
				'configs',
				'printers',
				'discount',
				'coupon',
				'loader',
				'cart',
				'hold',
				'sale',
			);

			$reducers = apply_filters( 'wc_pos_reducers', $reducers );

			return $reducers;
		}
	}

}
