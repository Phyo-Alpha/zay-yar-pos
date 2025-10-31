<?php
/**
 * Generic mappings
 *
 * @package WooCommerce\Admin\Importers
 */

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

/**
 * Add generic mappings.
 *
 * @since 3.1.0
 * @param array $mappings Importer columns mappings.
 * @return array
 */
function wkwcpos_importer_generic_mappings( $mappings ) {
	$generic_mappings = array(
		esc_html__( 'Title', 'wc_pos' )         => 'name',
		esc_html__( 'Product Title', 'wc_pos' ) => 'name',
		esc_html__( 'Price', 'wc_pos' )         => 'regular_price',
		esc_html__( 'Parent SKU', 'wc_pos' )    => 'parent_id',
		esc_html__( 'Quantity', 'wc_pos' )      => 'stock_quantity',
		esc_html__( 'Menu order', 'wc_pos' )    => 'menu_order',
	);

	return array_merge( $mappings, $generic_mappings );
}
add_filter( 'woocommerce_csv_product_import_mapping_default_columns', 'wkwcpos_importer_generic_mappings' );
