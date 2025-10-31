<?php
/**
 * This file handles helper config class.
 *
 * @version 4.1.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Product;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Products_Helper' ) ) {

	/**
	 * Class for includin core Products data.
	 */
	class WC_Pos_Products_Helper implements Util\Product_Interface {
		/**
		 * Posts table name.
		 *
		 * @var string $table_name Posts table name.
		 */
		public $table_name = '';

		/**
		 * Pos outlet product map table name.
		 *
		 * @var string $table_product_map  Pos outlet product map table name.
		 */
		public $table_product_map;

		/**
		 * Pos outlet map table name.
		 *
		 * @var string $table_outlet_map  Pos outlet map table name.
		 */
		public $table_outlet_map;


		/**
		 * Database object.
		 *
		 * @var object $db Database object.
		 */
		public $db = '';

		/**
		 * Class constructor.
		 */
		public function __construct() {

			global $wpdb;

			$this->db = $wpdb;

			$this->table_name = $wpdb->prefix . 'posts';

			$this->table_product_map = $this->db->prefix . 'woocommerce_pos_outlet_product_map';
			$this->table_outlet_map  = $this->db->prefix . 'woocommerce_pos_outlet_map';
		}

		/**
		 * Get all products count.
		 *
		 * @param string $search_query Search string for query.
		 * @param string $filtered_outlet Filterred outlet.
		 *
		 * @return array $items Product count.
		 */
		public function pos_get_all_product_by_count( $search_query = '', $filtered_outlet = '' ) {

			$filtered_outlet_query = '';

			if ( ! empty( $filtered_outlet ) ) {
				$filtered_outlet_query = $this->db->prepare( 'AND product_map.outlet_id=%d', $filtered_outlet );
			}

			if ( ! empty( $search_query ) ) {
				$items = $this->db->get_row( "SELECT count(*) FROM $this->table_product_map as product_map LEFT JOIN $this->table_name as posts ON posts.ID=product_map.product_id where posts.post_type='product' AND posts.post_status='publish' AND  product_map.pos_status = 'enabled' $filtered_outlet_query AND posts.post_title like '%{$search_query}%'", ARRAY_A );
			} else {
				$items = $this->db->get_row( "SELECT count(*) FROM $this->table_product_map as product_map LEFT JOIN $this->table_name as posts ON posts.ID=product_map.product_id where posts.post_type='product' AND posts.post_status='publish' AND  product_map.pos_status = 'enabled' $filtered_outlet_query", ARRAY_A );
			}
			$args = array(
				'search_query'          => $search_query,
				'filtered_outlet_query' => $filtered_outlet_query,
			);

			return apply_filters( 'wk_pos_wpml_pos_get_all_product_by_count', $items, $args );
		}

		/**
		 * Get all pos products.
		 *
		 * @param string $search_query Search string for query.
		 * @param int    $off Offset for limit.
		 * @param int    $perpage Pos products perpage.
		 * @param string $filtered_outlet Filtered outlet.
		 *
		 * @return array $items Pos product lists.
		 */
		public function get_all_pos_products( $search_query = '', $off = 0, $perpage = 20, $filtered_outlet = '' ) {

			$filtered_outlet_query = '';

			if ( ! empty( $filtered_outlet ) && empty( $search_query ) ) {
				$filtered_outlet_query = $this->db->prepare( 'AND product_map.outlet_id=%d', $filtered_outlet );
			}

			if ( ! empty( $search_query ) && empty( $filtered_outlet ) ) {
				$items = $this->db->get_results( $this->db->prepare( "SELECT product_map.outlet_id, product_map.product_id FROM $this->table_product_map as product_map LEFT JOIN $this->table_name as posts ON posts.ID=product_map.product_id where posts.post_type='product' AND product_map.pos_status = 'enabled' AND posts.post_status='publish' AND posts.post_title $filtered_outlet_query like %s LIMIT %d OFFSET %d ", "%{$search_query}%", $perpage, $off ), ARRAY_A );
			} elseif ( ! empty( $search_query ) && ! empty( $filtered_outlet ) ) {
				$items = $this->db->get_results( $this->db->prepare( "SELECT product_map.outlet_id, product_map.product_id FROM $this->table_product_map as product_map LEFT JOIN $this->table_name as posts ON posts.ID=product_map.product_id where posts.post_type='product' AND product_map.pos_status = 'enabled' AND posts.post_status='publish' AND posts.post_title $filtered_outlet_query like %s AND product_map.outlet_id=%d LIMIT %d OFFSET %d ", "%{$search_query}%", $filtered_outlet, $perpage, $off ), ARRAY_A );
			} else {
				$items = $this->db->get_results( $this->db->prepare( "SELECT product_map.outlet_id, product_map.product_id FROM $this->table_product_map as product_map LEFT JOIN $this->table_name as posts ON posts.ID=product_map.product_id where posts.post_type='product' AND posts.post_status='publish' AND product_map.pos_status = 'enabled' $filtered_outlet_query LIMIT %d OFFSET %d", $perpage, $off ), ARRAY_A );
			}
			$args = array(
				'search_query'          => $search_query,
				'off'                   => $off,
				'perpage'               => $perpage,
				'filtered_outlet_query' => $filtered_outlet_query,
			);

			return apply_filters( 'wk_pos_wpml_get_all_pos_products', $items, $args );
		}

		/**
		 * Generate variations for any type variations.
		 *
		 * @param array  $variations_data Variation data.
		 * @param object $variation_product Variable product object.
		 *
		 * @return array $variations_data | $vartual_variations_data Modified variation data.
		 */
		public function filter_variations( $variations_data, $variation_product ) {
			$vartual_variations_data = array();
			$attributes              = $variation_product->get_variation_attributes();
			$attributes              = array_change_key_case( $attributes, CASE_LOWER );
			$virtual_variations      = array();

			$product_id = $variation_product->get_id();
			$vst        = array();

			if(! empty( $attributes ) ) {
				foreach ( $attributes as $attribute_name => $options ) {
					$er = array();

					$option_names = wc_get_product_terms( $product_id, $attribute_name, array( 'fields' => 'all' ) );

					foreach ( $option_names as $value ) {
						$er[$value->slug] = $value->name;
					}

					$vst[ $attribute_name ] = $er;
				}
			}

			if ( ! empty( $variations_data ) ) {
				foreach ( $variations_data as $key => $variation_data ) {
					$attrs_keys = array_keys( $variation_data['var_attr'] );
					foreach ( $attrs_keys as $attr_key ) {
						$attribute_slug = str_replace( 'attribute_', '', $attr_key );
						if ( ! empty( $variation_data['var_attr'][ $attr_key ] ) ) {
							$attr_val = ! empty( $vst[$attribute_slug][$variation_data['var_attr'][ $attr_key ]] ) ? $vst[$attribute_slug][$variation_data['var_attr'][ $attr_key ]] : '';

							$attr_val = ! empty( $attr_val ) ? $attr_val : $variation_data['var_attr'][$attr_key];

							$this->recursive_attributes( array( $attr_key => $attr_val ), $attribute_slug, $virtual_variations );
						} else {
							$attr_val = array_values( $vst[$attribute_slug] );
							$attr_val = ! empty( $attr_val ) ? $attr_val : $attributes[ $attribute_slug ];

							$this->recursive_attributes( $attr_val, $attribute_slug, $virtual_variations );
						}
					}

					if ( ! empty( $virtual_variations ) ) {
						foreach ( $virtual_variations as $vkey => $variation ) {
							$data                      = $variations_data[ $key ];
							$data['var_attr']          = $variation;
							$data['var_id']            = count( $virtual_variations ) > 1 ? $data['var_id'] . '-' . $vkey : strval( $data['var_id'] );
							$vartual_variations_data[] = $data;
						}
						unset( $variations_data[ $key ] );
						$virtual_variations = array();
					}
				}
			}

			return ! empty( $vartual_variations_data ) ? array_merge( $vartual_variations_data, $variations_data ) : $variations_data;
		}

		/**
		 * Generate recursive attributes.
		 *
		 * @param array  $current_attributes Current attributes.
		 * @param string $key Attribute key.
		 * @param array  $variations Variations container.
		 *
		 * @return void
		 */
		public function recursive_attributes( $current_attributes, $key, &$variations ) {
			$new_attributes = array();
			foreach ( $current_attributes as $value ) {
				if ( ! empty( $variations ) ) {
					$temp_attributes = $variations;
					foreach ( $temp_attributes as $attribute_value ) {
						$new_attributes[] = array_merge(
							$attribute_value,
							array( $key => $value )
						);
					}
				} else {
					$new_attributes[] = array( $key => $value );
				}
			}
			$variations = $new_attributes;
		}
	}

}
