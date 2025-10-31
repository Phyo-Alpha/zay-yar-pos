<?php
/**
 * WooCommerce POS API Setup.
 *
 * @since 3.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Products;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Api\Inc\WKWCPOS_API_Error_Handler;
use WKWC_POS\Api\Includes\WKWCPOS_API_Authentication;
use WKWC_POS\Api\Helper\WKWCPOS_API_User_Outlet_Helper;

/**
 * Get product categories api class.
 */
class WKWCPOS_API_Product_Categories {
	/**
	 * Base Name.
	 *
	 * @var string the route base
	 */
	public $base = 'get-all-categories';

	/**
	 * Namespace Name.
	 *
	 * @var string the route namespace
	 */
	public $namespace = 'pos/v1';

	/**
	 * Database object.
	 *
	 * @var object $db Database object.
	 */
	public $db = '';

	/**
	 * Error class object.
	 *
	 * @var object $error Error class object.
	 */
	public $error;

	/**
	 * User outlet helper class object.
	 *
	 * @var object $helper User outlet helper class object.
	 */
	public $helper;

	/**
	 * Authentication class object.
	 *
	 * @var object $authentication Authentication class object.
	 */
	public $authentication;

	/**
	 * Constructor.
	 */
	public function __construct() {
		global $wpdb;

		$this->db             = $wpdb;
		$this->error          = new WKWCPOS_API_Error_Handler();
		$this->authentication = new WKWCPOS_API_Authentication();
		$this->helper         = new WKWCPOS_API_User_Outlet_Helper();
	}

	/**
	 * Get all categories API Callback.
	 *
	 * @param array $request Request array.
	 */
	public function get_all_categories( $request ) {
		try {
			$user_id           = $request['logged_in_user_id'];
			$validate_auth_key = $this->authentication->wkwcpos_authenticate_request( $user_id );
			if ( 'ok' !== $validate_auth_key ) {
				return array(
					'session_id'             => $validate_auth_key,
					'status'                 => 401,
					'invalid_auth_key_error' => esc_html__( 'Please provide valid Auth Key.', 'wc_pos' ),
					'success'                => false,
				);
			}
			if ( ! isset( $request['logged_in_user_id'] ) || empty( $request['logged_in_user_id'] ) ) {
				return $this->error->set( 'user_id_required' );
			}
			$pos_user       = $request['logged_in_user_id'];
			$categories     = array();
			$taxonomy       = 'product_cat';
			$orderby        = 'name';
			$show_count     = 1;
			$title          = '';
			$empty          = false;
			$args           = array(
				'taxonomy'   => $taxonomy,
				'orderby'    => $orderby,
				'show_count' => $show_count,
				'title_li'   => $title,
				'hide_empty' => $empty,
			);
			$all_categories = get_categories( $args );

			foreach ( $all_categories as $key => $cat ) {
				$category_level = apply_filters( 'wkwcpos_modify_categories_level', 5, $request );
				if ( 0 === $cat->parent ) {
					unset( $all_categories[ $key ] );
					$child_categories = $this->get_child_categories( $cat->term_id, $all_categories, $category_level, true );
					$thumbnail_id     = get_term_meta( $cat->term_id, 'thumbnail_id', true );
					$image_url        = wp_get_attachment_thumb_url( $thumbnail_id );
					$categories[]     = array(
						'name'      => $cat->name,
						'cat_id'    => $cat->term_id,
						'child'     => $child_categories,
						'thumbnail' => $image_url,
					);
				}
			}

			return apply_filters( 'wkwcpos_modify_categories_response_at_pos', $categories, $pos_user );
		} catch ( \Exception $e ) {
			return $this->error->set( 'exception', $e );
		}
	}

	/**
	 * Get child categories.
	 *
	 * @param integer $category_id Category id.
	 * @param array   $categories Categories.
	 * @param integer $category_level Category level.
	 * @param boolean $f_child True|false.
	 *
	 * @return array $sub_categories Sub categories.
	 */
	public function get_child_categories( $category_id = 0, $categories = array(), &$category_level = 0, $f_child = false ) {
		$sub_categories  = array();
		$category_level2 = 0;

		if ( ! empty( $categories ) && $category_level > 0 ) {
			--$category_level;
			foreach ( $categories as $key => $cat ) {
				if ( $category_id === $cat->parent ) {
					if ( $f_child ) {
						$category_level2 = apply_filters( 'wkwcpos_modify_child_categories_level', 5 );
					}
					if ( isset( $categories[ $key ] ) ) {
						unset( $categories[ $key ] );
					}
					$category_level3  = $category_level2 ? $category_level2 : $category_level;
					$sub_categories2  = $this->get_child_categories( $cat->term_id, $categories, $category_level3, false );
					$thumbnail_id     = get_term_meta( $cat->term_id, 'thumbnail_id', true );
					$image_url        = wp_get_attachment_url( $thumbnail_id );
					$sub_categories[] = array(
						'name'      => html_entity_decode( $cat->name, ENT_QUOTES | ENT_HTML5, 'UTF-8' ),
						'cat_id'    => $cat->term_id,
						'child'     => $sub_categories2,
						'thumbnail' => $image_url,
					);
				}
			}
		}
		return $sub_categories;
	}
}
