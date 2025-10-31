<?php
/**
 * Products List Template.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_List_Table;
use WKWC_POS\Helper\Product\WC_Pos_Products_Helper;
use WKWC_POS\Includes\WC_Pos_Errors;
use WKWC_POS\Helper\Outlet\Product\Outlet_Product_Helper;
use WKWC_POS\Helper\Outlet\WC_Pos_Outlet_Helper;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

if ( ! class_exists( 'WC_Pos_Products_List' ) ) {
	/**
	 * Products list class.
	 */
	class WC_Pos_Products_List extends WP_List_Table {
		/**
		 * Product object.
		 *
		 * @var object $product_obj Product helper object.
		 */
		protected $product_obj;

		/**
		 * Error object.
		 *
		 * @var object $error_obj Error object.
		 */
		protected $error_obj;

		/**
		 * Outlet product helper object.
		 *
		 * @var object $pproduct_obj Outlet product helper object.
		 */
		protected $pproduct_obj;

		/**
		 * Outlet helper.
		 *
		 * @var object $outlet_helper Outlet helper.
		 */
		protected $outlet_helper;

		/**
		 * Whether centralized inventory is enabled or not.
		 *
		 * @var boolean $centralized_inventory_enabled Whether centralized inventory is enabled or not.
		 */
		protected $centralized_inventory_enabled = false;

		/**
		 * Per page variable.
		 *
		 * @var integer $perpage Per page.
		 */
		protected $perpage = 20;

		/**
		 * Constructor of the class.
		 *
		 * @return void
		 */
		public function __construct() {

			parent::__construct(
				array(
					'singular' => esc_html__( 'POS Product List', 'wc_pos' ),
					'plural'   => esc_html__( 'POS Product List', 'wc_pos' ),
					'ajax'     => false,
				)
			);
		}

		/**
		 * Initialize the class.
		 */
		public function initialize() {
			$search                              = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_nonce                           = filter_input( INPUT_GET, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$this->centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );

			if ( ! empty( $search ) && ! wp_verify_nonce( isset( $pos_nonce ) ? sanitize_text_field( $pos_nonce ) : '', '_pos_nonce_action' ) ) {
				wp_safe_redirect( wp_get_referer() );
				exit;
			}
		}

		/**
		 * Prepare item.
		 *
		 * @return void
		 */
		public function prepare_items() {
			$this->product_obj  = new WC_Pos_Products_Helper();
			$this->error_obj    = new WC_Pos_Errors();
			$this->pproduct_obj = new Outlet_Product_Helper();
			$columns            = $this->get_columns();
			$sortable           = $this->get_sortable_columns();
			$hidden             = $this->get_hidden_columns();
			$screen             = get_current_screen();
			$this->perpage      = $this->get_items_per_page( 'pos_products_per_page', 20 );
			$this->process_bulk_action();
			$search_query    = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet          = filter_input( INPUT_GET, 'outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search_query    = ! empty( $search_query ) ? sanitize_text_field( $search_query ) : '';
			$filtered_outlet = ! empty( $outlet ) ? sanitize_text_field( $outlet ) : '';
			$items           = $this->product_obj->pos_get_all_product_by_count( $search_query, $filtered_outlet );
			if ( empty( $this->perpage ) || $this->perpage < 1 ) {
				$this->perpage = $screen->get_option( 'per_page', 'default' );
			}
			$total_items           = array_values( $items )[0];
			$data                  = $this->table_data();
			$this->_column_headers = array( $columns, $hidden, $sortable );
			usort( $data, array( $this, 'usort_reorder' ) );
			$total_pages = ceil( $total_items / $this->perpage );
			$this->set_pagination_args(
				array(
					'total_items' => $total_items,
					'total_pages' => $total_pages,
					'per_page'    => $this->perpage,
				)
			);
			$this->items = $data;
		}

		/**
		 * Usort function.
		 *
		 * @param string $a First argument.
		 * @param string $b Second argument.
		 *
		 * @return int $result Result.
		 */
		public function usort_reorder( $a, $b ) {
			$orderby = filter_input( INPUT_GET, 'orderby', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$order   = filter_input( INPUT_GET, 'order', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$orderby = ( ! empty( $orderby ) ) ? sanitize_text_field( $orderby ) : 'product_name';
			$order   = ( ! empty( $order ) ) ? sanitize_text_field( $order ) : 'asc';
			$result  = strcmp( $a[ $orderby ], $b[ $orderby ] );
			return ( 'asc' === $order ) ? $result : -$result;
		}

		/**
		 * Define the columns that are going to be used in the table.
		 *
		 * @return array $columns, the array of columns to use with the table
		 */
		public function get_columns() {
			$columns = array(
				'cb'             => '<input type="checkbox" />',
				'product_name'   => esc_html__( 'Product Name', 'wc_pos' ),
				'image'          => esc_html__( 'Image', 'wc_pos' ),
				'outlet'         => esc_html__( 'Outlet', 'wc_pos' ),
				'price'          => esc_html__( 'Price', 'wc_pos' ),
				'total_quantity' => esc_html__( 'Total Quantity', 'wc_pos' ),
				'status'         => esc_html__( 'Status', 'wc_pos' ),
				'barcode'        => esc_html__( 'Barcode', 'wc_pos' ),
			);
			if ( ! $this->centralized_inventory_enabled ) {
				$columns['assign_pos'] = esc_html__( 'Assigned POS Quantity', 'wc_pos' );
			}
			return apply_filters( 'wkwcpos_modify_product_list_column', $columns );
		}

		/**
		 * Column default function.
		 *
		 * @param array  $item Item.
		 * @param string $column_name Column name.
		 *
		 * @return string
		 */
		public function column_default( $item, $column_name ) {
			switch ( $column_name ) {
				case 'product_name':
				case 'image':
				case 'outlet':
				case 'price':
				case 'total_quantity':
				case 'status':
				case 'barcode':
				case 'assign_pos':
					return $item[ $column_name ];

				default:
					return $item[ $column_name ];
			}
		}

		/**
		 * Decide which columns to activate the sorting functionality on.
		 *
		 * @return array $sortable, the array of columns that can be sorted by the user
		 */
		public function get_sortable_columns() {
			return array(
				'product_name' => array( 'product_name', true ),
				'status'       => array( 'status', true ),
			);
		}

		/**
		 * Get hidden columns.
		 *
		 * @return array
		 */
		public function get_hidden_columns() {
			$columns = $this->get_column_info();
			return ! empty( $columns[1] ) ? $columns[1] : array();
		}

		/**
		 * Column cb.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_cb( $item ) {
			return sprintf( '<input type="checkbox" id="pos_product_%s" name="pos_product[]" value="%s" />', $item['id'], $item['id'] );
		}

		/**
		 * Table data.
		 *
		 * @return array $data Table data.
		 */
		private function table_data() {
			$paged  = filter_input( INPUT_GET, 'paged', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet = filter_input( INPUT_GET, 'outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $paged ) ) {
				$page = intval( sanitize_text_field( $paged ) );
			} else {
				$page = 1;
			}
			$off             = absint( ( $page - 1 ) * $this->perpage );
			$search_query    = ! empty( $search ) ? sanitize_text_field( $search ) : '';
			$filtered_outlet = ! empty( $outlet ) ? sanitize_text_field( $outlet ) : '';
			$products        = $this->product_obj->get_all_pos_products( $search_query, $off, $this->perpage, $filtered_outlet );
			$data            = array();
			add_thickbox();
			if ( ! empty( $products ) ) {
				foreach ( $products as $product ) {
					$product_id    = $product['product_id'];
					$outlet_id     = $product['outlet_id'];
					$p_value       = wc_get_product( $product_id );
					$barcode_image = '';
					if ( $p_value && 'product' === $p_value->post_type ) {
						$image        = $p_value->get_image( 'thumbnail', 'pos-product-icon=true' );
						$name         = $p_value->get_title();
						$currency_arg = apply_filters(
							'wkwcpos_update_currency_format',
							array(
								'currency' => get_option( 'woocommerce_currency' ),
							),
							(int) $outlet_id
						);
						$price        = wc_price( $p_value->get_price(), $currency_arg );
						$manage_stock = $p_value->get_manage_stock() ? $p_value->get_manage_stock() : '';
						if ( ! $this->centralized_inventory_enabled ) {
							$stock = $this->pproduct_obj->get_pos_product_master_stock( $product_id );
							$stock = empty( $stock ) ? 0 : $stock;
						} else {
							$stock = $p_value->get_stock_status() ? $p_value->get_stock_status() : '';
							if ( $manage_stock ) {
								$stock = $p_value->get_stock_quantity() ? $p_value->get_stock_quantity() : '';
								$stock = (int) $stock;
							}
						}
						$status      = $p_value->get_status();
						$barcode_id  = get_post_meta( $product_id, '_pos_barcode_id', true );
						$barcode_sku = get_post_meta( $product_id, '_pos_barcode_sku', true );
						if ( $p_value->is_type( 'variable' ) ) {
							$var               = $p_value->get_available_variations();
							$filter_variations = $this->wkwcpos_get_filter_variations( $product_id, $var );
							?>
							<div id="pos-variable-product-barcode-thickbox-<?php echo esc_attr( $product_id ); ?>" style="display:none;">
								<table class="wp-list-table widefat striped table-view-list">
									<thead>
										<tr>
											<th><?php echo esc_html__( 'Product', 'wc_pos' ); ?></th>
											<th><?php echo esc_html__( 'Barcode(By ID & SKU)', 'wc_pos' ); ?></th>
											<th><?php echo esc_html__( 'Action', 'wc_pos' ); ?></th>
										</tr>
									</thead>
									<tbody>
									<?php

									if ( ! empty( $filter_variations ) ) {
										foreach ( $filter_variations as $value ) {
											$var_id         = $value['var_id'];
											$variation_id   = ! empty( strpos( $var_id, '-' ) ) ? substr( $var_id, 0, strpos( $var_id, '-' ) ) : $var_id;
											$title          = get_the_title( $variation_id );
											$variation_data = wc_get_product( $variation_id );
											$barcode_sku    = get_post_meta( $variation_id, '_pos_barcode_sku', true );
											$barcode_id     = get_post_meta( $variation_id, '_pos_barcode_id', true );
											$barcode_id     = ! empty( $barcode_id[ $var_id ] ) ? $barcode_id[ $var_id ] : '';
											$var_title      = $variation_data->get_formatted_name();
											if ( in_array( '', array_values( $variation_data->get_attributes() ), true ) ) {
												$variation_id = ! empty( strpos( $var_id, '-' ) ) ? substr( strrchr( $var_id, '-' ), 1 ) : $var_id;
												$var_title    = $variation_data->get_formatted_name() . '-' . ( $variation_id + 1 );
											}
											?>
										<tr>
											<td>
											<?php
											echo wp_kses(
												$var_title,
												array(
													'span' => array(
														'class' => '',
														'id' => '',
													),
													'p'    => array(
														'class' => '',
														'id' => '',
													),
												)
											);
											?>
												</td>
											<td>
												<?php if ( ! empty( $barcode_id ) ) { ?>
													<span class="wkwc-pos-barcode" data-barcode-text="<?php echo esc_attr( esc_html__( 'By ID', 'wc_pos' ) ); ?>" data-barcode-value="<?php echo esc_attr( $barcode_id ); ?>"><svg></svg></span>
												<?php } else { ?>
													<h4><?php echo esc_html__( 'No Barcode Image By ID', 'wc_pos' ); ?></h4>
													<?php
												}
												if ( ! empty( $barcode_sku ) ) {
													?>
													<span class="wkwc-pos-barcode" data-barcode-text="<?php echo esc_attr( esc_html__( 'By SKU', 'wc_pos' ) ); ?>" data-barcode-value="<?php echo esc_attr( 'by-sku' ); ?>"><svg></svg></span>
												<?php } else { ?>
													<h4><?php echo esc_html__( 'No Barcode Image By SKU', 'wc_pos' ); ?></h4>
													<?php
												}
													do_action( 'WKWCPOS_add_custom_barcode_for_variation', $var_id );
												?>
											</td>
											<td>
													<?php
													$custom_data_value = apply_filters( 'WKWCPOS_add_custom_data_option', '', esc_attr( $var_id ) );
													$print_barcode     = '<a href="' . esc_url( admin_url( 'admin.php?page=pos-products' ) ) . '" class="print-barcode button-primary" data-sku="' . esc_attr( $variation_data->get_sku() ) . '" data-title="' . esc_attr( $title ) . '" data-image-id="' . esc_attr( $barcode_id ) . '" data-image-sku="' . esc_attr( $barcode_sku ) . '" alt="barcode" ' . esc_attr( $custom_data_value ) . ' style=""/>Print Barcode </a>';

													// Apply the filter, ensuring the custom data value is safely escaped before being output.
													$print_barcode = wp_kses(
														$print_barcode,
														array(
															'a' => array(
																'href' => array(),
																'class' => array(),
																'data-sku' => array(),
																'data-title' => array(),
																'data-image-id' => array(),
																'data-image-sku' => array(),
																'alt'  => array(),
																'style' => array(),
															),
														)
													);
													echo wp_kses(
														apply_filters(
															'wkwcpos_add_print_variation_coloum_',
															$print_barcode,
															$var_id,
															$custom_data_value
														),
														array(
															'a' => array(
																'href' => array(),
																'class' => array(),
																'data-sku' => array(),
																'data-title' => array(),
																'data-image-id' => array(),
																'data-image-sku' => array(),
																'alt'  => array(),
																'style' => array(),
															),
														)
													);
													?>
											</td>
										</tr>
										<?php } ?>
									<?php } ?>
									</tbody>
								</table>

							</div>

							<?php
							$barcode_image = '<a href="#TB_inline?width=600&height=auto&inlineId=pos-variable-product-barcode-thickbox-' . esc_html( $product_id ) . '" title="' . esc_attr__( 'Variations', 'wc_pos' ) . '" class="thickbox button-primary">' . esc_html__( 'barcode', 'wc_pos' ) . '</a>';
						} else {
							$barcode_image = '';
							if ( ! empty( $barcode_id ) ) {
								$barcode_image .= '<span class="wkwc-pos-barcode" data-barcode-text="' . esc_attr__( 'By ID', 'wc_pos' ) . '" data-barcode-value="' . $barcode_id . '"><svg></svg></span>';
							}
							if ( ! empty( $barcode_sku ) ) {
								$barcode_image .= '<span class="wkwc-pos-barcode" data-barcode-text="' . esc_attr__( 'By SKU', 'wc_pos' ) . '" data-barcode-value="by-sku"><svg></svg></span>';
							}
						}
						$barcode_image = apply_filters( 'WKWCPOS_show_custom_barcode', $barcode_image, $product_id );
						$outlet        = $this->pproduct_obj->get_pos_outlet_name( $outlet_id );
						$pstock        = $this->pproduct_obj->get_total_stock( $product_id, $outlet_id );
						$pstock        = ! empty( $pstock ) ? array_column( $pstock, 'stock' )[0] : '';

						if ( $p_value->is_type( 'variable' ) ) {
							?>
							<div id="pos-variable-product-thickbox-<?php echo esc_attr( $product_id ); ?>" style="display:none;">
								<strong style="width:350px;display:inline-block;"><?php esc_html_e( 'Product', 'wc_pos' ); ?>
									</strong><strong><?php esc_html_e( 'Assigned POS Quantity', 'wc_pos' ); ?></strong>
								<hr>
								<?php

								if ( $p_value->get_available_variations() ) {
									foreach ( $p_value->get_available_variations() as $value ) {
										$variation_data = wc_get_product( $value['variation_id'] );
										$pstock         = $this->pproduct_obj->get_pos_product_stock( $value['variation_id'], $outlet_id );

										?>
										<p>
											<strong style="width:350px;display:inline-block;">
												<?php
												echo ! empty( $variation_data->get_formatted_name() ) ? wp_kses(
													$variation_data->get_formatted_name(),
													array(
														'span' => array(
															'class' => '',
															'id' => '',
														),
														'p'    => array(
															'class' => '',
															'id' => '',
														),
													)
												) : '';
												?>
											</strong>
											<?php
												echo ! empty( $pstock ) ? wp_kses(
													$pstock,
													array(
														'span' => array(
															'class' => '',
															'id' => '',
														),
														'p'    => array(
															'class' => '',
															'id' => '',
														),
													)
												) : '';
											?>
										</p>
										<?php
									}
								}
								?>
								<hr>
							</div>

							<?php
							$pstock_data = '<a href="#TB_inline?width=200&height=auto&inlineId=pos-variable-product-thickbox-' . esc_attr( $product_id ) . '" title="' . esc_attr__( 'Variations', 'wc_pos' ) . '" class="thickbox button-primary">' . esc_html__( 'Variation stock', 'wc_pos' ) . '</a>';
						} else {
							$pstock_data = $pstock;
						}
						$pos_products_data = array(
							'id'             => $product_id,
							'outlet'         => $outlet,
							'image'          => $image,
							'product_name'   => $name,
							'price'          => $price,
							'total_quantity' => $stock,
							'status'         => $status,
							'barcode'        => $barcode_image,
						);
						if ( ! $this->centralized_inventory_enabled ) {
							$pos_products_data['assign_pos'] = $pstock_data;
						}
						$data[] = $pos_products_data;
					}
				}
			}
			return apply_filters( 'wkwcpos_modify_product_list_data', $data );
		}

		/**
		 * Bulk actions on list.
		 *
		 * @return array
		 */
		public function get_bulk_actions() {
			return apply_filters(
				'wkwcpos_add_bulk_action_in_product_page',
				array(
					'generate_barcode'     => esc_html__( 'Generate Barcode by ID', 'wc_pos' ),
					'generate_barcode_sku' => esc_html__( 'Generate Barcode by SKU', 'wc_pos' ),
				)
			);
		}

		/**
		 * Create barcode by id.
		 *
		 * @param array $ids Ids of products.
		 */
		public function create_barocode_by_id( $ids ) {
			$generated_count = 0;
			foreach ( $ids as $id ) {
				$product = wc_get_product( $id );
				if ( ! empty( $product ) && $product->is_type( 'variable' ) ) {
					$var               = $product->get_available_variations();
					$filter_variations = $this->wkwcpos_get_filter_variations( $id, $var );
					$variation_ids     = array_map(
						function ( $value ) {
							return $value['variation_id'];
						},
						$var
					);
					$code              = array();
					foreach ( $filter_variations as $value ) {
						$var_id       = $value['var_id'];
						$variation_id = intval( ! empty( strpos( $value['var_id'], '-' ) ) ? substr( $value['var_id'], 0, strpos( $value['var_id'], '-' ) ) : $value['var_id'] );
						if ( in_array( $variation_id, $variation_ids, true ) ) {
							$code[ $variation_id ][ $var_id ] = 'id' . $id . '&' . $var_id;
						}
					}
					foreach ( $var as $value ) {
						$variation_id = $value['variation_id'];
						update_post_meta( $variation_id, '_pos_barcode_id', $code[ $variation_id ] );
						++$generated_count;
					}
				} else {
					$code = 'id' . $id;
					update_post_meta( $id, '_pos_barcode_id', $code );
					++$generated_count;
				}
			}
			if ( ! empty( $generated_count ) ) {
				update_option( '_wkwcpos_barcode_created_notice', esc_html__( 'Barcode generated by ID successfully.', 'wc_pos' ) );
			}
		}

		/**
		 * Create barcode by sku.
		 *
		 * @param array $ids Ids of products.
		 */
		public function create_barcode_by_sku( $ids ) {
			$generated = false;
			foreach ( $ids as $id ) {
				$product = wc_get_product( $id );
				if ( ! empty( $product ) && $product->is_type( 'variable' ) ) {
					$var = $product->get_available_variations();
					foreach ( $var as $key => $value ) {
						$var_id      = $value['variation_id'];
						$var_product = wc_get_product( $var_id );
						if ( ! empty( $var_product->get_sku() ) ) {
							$code = 'sku' . $id . '&' . $var_product->get_sku();
							update_post_meta( $var_id, '_pos_barcode_sku', $code );
							$generated = true;
						}
					}
				} elseif ( ! $product->is_type( 'variable' ) && ! empty( $product->get_sku() ) ) {
						$code = 'sku' . $product->get_sku();
						update_post_meta( $id, '_pos_barcode_sku', $code );
						$generated = true;
				} else {
					update_option( '_wkwcpos_barcode_created_notice', $product->get_title() . ' ' . esc_html__( 'product do not contain SKU.', 'wc_pos' ) );
				}
			}
			if ( ! empty( $generated ) ) {
				update_option( '_wkwcpos_barcode_created_notice', esc_html__( 'Barcode generated by SKU successfully.', 'wc_pos' ) );
			}
		}

		/**
		 * Process bulk actions.
		 *
		 * @return void
		 */
		public function process_bulk_action() {
			$msg = get_option( '_wkwcpos_barcode_created_notice', '' );

			if ( ! empty( $msg ) ) {
				$this->error_obj->wk_wc_pos_print_notification( $msg );
				update_option( '_wkwcpos_barcode_created_notice', '' );
			}

			$_pos_nonce = filter_input( INPUT_GET, '_pos_nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $_pos_nonce ) && $this->current_action() && wp_verify_nonce( $_pos_nonce, '_pos_nonce_action' ) ) {
				$product_ids = ! empty( filter_input( INPUT_GET, 'pos_product', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY ) ) ? filter_input( INPUT_GET, 'pos_product', FILTER_SANITIZE_FULL_SPECIAL_CHARS, FILTER_REQUIRE_ARRAY ) : filter_input( INPUT_GET, 'pos_product', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

				if ( ! empty( $product_ids ) ) {
					if ( 'generate_barcode' === $this->current_action() ) {
						$this->create_barocode_by_id( is_array( $product_ids ) ? $product_ids : array( $product_ids ) );
						wp_safe_redirect( admin_url( 'admin.php?page=pos-products' ) );
						exit;
					}

					if ( 'generate_barcode_sku' === $this->current_action() ) {
						$this->create_barcode_by_sku( is_array( $product_ids ) ? $product_ids : array( $product_ids ) );
						wp_safe_redirect( admin_url( 'admin.php?page=pos-products' ) );
						exit;
					}
				}
				do_action( 'wkwcpos_custom_bulk_action_in_product_page', $_GET );
			}
		}

		/**
		 * Column product name function.
		 *
		 * @param array $item Item.
		 *
		 * @return string
		 */
		public function column_product_name( $item ) {
			$product         = wc_get_product( $item['id'] );
			$sku             = $product->get_sku();
			$barcode_id      = get_post_meta( $item['id'], '_pos_barcode_id', true );
			$barcode_sku     = get_post_meta( $item['id'], '_pos_barcode_sku', true );
			$paged           = filter_input( INPUT_GET, 'paged', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$search          = filter_input( INPUT_GET, 's', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$outlet          = filter_input( INPUT_GET, 'outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$paged           = ! empty( $paged ) ? $paged : 1;
			$search_query    = ! empty( $search ) ? sanitize_text_field( $search ) : '';
			$filtered_outlet = ! empty( $outlet ) ? sanitize_text_field( $outlet ) : '';

			$pos_nonce = wp_create_nonce( '_pos_nonce_action' );

			$actions = apply_filters(
				'wkwcpos_add_coloum_action',
				array(
					'print_barcode'        => sprintf(
						'<a href="%s" class="print-barcode" data-sku="%s" data-image-id="%s" data-image-sku="%s" data-title="%s">%s</a>',
						esc_url( add_query_arg( '_pos_nonce', $pos_nonce, admin_url( 'admin.php?page=pos-products' ) ) ),
						esc_attr( $sku ),
						esc_attr( $barcode_id ),
						esc_attr( $barcode_sku ),
						esc_attr( get_the_title( $item['id'] ) ),
						esc_html__( 'Print Barcode', 'wc_pos' )
					),
					'generate_barcode'     => sprintf(
						'<a href="%s">%s</a>',
						esc_url(
							add_query_arg(
								array(
									'action'      => 'generate_barcode',
									'pos_product' => $item['id'],
									'paged'       => $paged,
									's'           => $search_query,
									'outlet'      => $filtered_outlet,
									'_pos_nonce'  => $pos_nonce,
								),
								admin_url( 'admin.php?page=pos-products' )
							)
						),
						esc_html__( 'Generate Barcode by ID', 'wc_pos' )
					),
					'generate_barcode_sku' => sprintf(
						'<a href="%s">%s</a>',
						esc_url(
							add_query_arg(
								array(
									'action'      => 'generate_barcode_sku',
									'pos_product' => $item['id'],
									'paged'       => $paged,
									's'           => $search_query,
									'outlet'      => $filtered_outlet,
									'_pos_nonce'  => $pos_nonce,
								),
								admin_url( 'admin.php?page=pos-products' )
							)
						),
						esc_html__( 'Generate Barcode by SKU', 'wc_pos' )
					),
				),
				$item
			);
			$product = wc_get_product( $item['id'] );
			if ( ! empty( $product ) && is_object( $product ) && 'variable' === $product->get_type() ) {
				unset( $actions['print_barcode'] );
			}
			return sprintf( '%1$s %2$s', $item['product_name'], $this->row_actions( $actions ) );
		}

		/**
		 * List filters.
		 *
		 * @param string $which Position of filter.
		 *
		 * @return void
		 */
		public function extra_tablenav( $which ) {
			$this->outlet_helper = new WC_Pos_Outlet_Helper();
			$all_outlets         = $this->outlet_helper->pos_get_all_outlets();
			$outlet              = filter_input( INPUT_GET, 'outlet', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

			$selected_outlet = '';
			if ( 'top' === $which ) {
				if ( isset( $outlet ) ) {
					$selected_outlet = $outlet;
				}
				?>
				<div class="alignleft actions bulkactions">
					<select name="outlet" class="pos_input_css">
						<option value=""><?php esc_html_e( 'Select Outlet', 'wc_pos' ); ?></option>
						<?php
						foreach ( $all_outlets as $outlet ) {
							?>
							<option value="<?php echo esc_attr( $outlet->id ); ?>"
							<?php
							if ( (int) $outlet->id === (int) $selected_outlet ) {
								echo esc_attr( 'selected="selected"' );
							}
							?>
							><?php echo esc_html( $outlet->outlet_name ); ?></option>
							<?php
						}
						?>
					</select>
					<input type="submit" class="button" value="<?php esc_attr_e( 'Filter', 'wc_pos' ); ?>" />
				</div>
				<?php
			}
		}

		/**
		 * Retrieve and filter variations for a given product.
		 *
		 * @param int   $product_id The ID of the product.
		 * @param array $var_data Array of variations to filter.
		 *
		 * @return array Filtered variations.
		 */
		public function wkwcpos_get_filter_variations( $product_id, $var_data ) {
			$variation_arr = array();
			if ( ! empty( $var_data ) ) {
				foreach ( $var_data as $variation ) {
					$attributes = array();
					foreach ( $variation['attributes'] as $key => $value ) {
						$attributes[ rawurldecode( $key ) ] = rawurldecode( $value );
					}
					array_push(
						$variation_arr,
						array(
							'var_id'   => $variation['variation_id'],
							'var_attr' => $attributes,
						)
					);
				}
				$variable_product = new \WC_Product_Variable( $product_id );
				$var_data         = $this->product_obj->filter_variations( $variation_arr, $variable_product );
			}
			return $var_data;
		}
	}
}
?>
	<div id="printBarcode" style="display:none;">
		<div class="wc-pos-barcode-print-wrapper">
			<div class="header">
				<button type="button" class="close" data-dismiss="modal"><span class="dashicons dashicons-dismiss"></span></button>
				<h3><?php esc_html_e( 'Enter the number of barcode slips', 'wc_pos' ); ?></h3>
			</div>
			<div>
				<?php $form_class = apply_filters( 'WKWCPOS_custom_barcode_genrate', 'wc-pos-barcode-generate' ); ?>
				<form class="<?php echo esc_attr( $form_class ); ?>" action="" method="post">
						<div class="wc-pos-form-wrapper">
						<?php
						if ( apply_filters( 'WKWCPOS_custom_barcode_genrate_option', true ) ) {
							?>
							<label class="wc-pos-form-input-label" for="barcode-quantity"><?php esc_html_e( 'Barcode By', 'wc_pos' ); ?></label>
							<select name="type" id="barcode-type" class="wc-pos-form-input" style="width:100%">
								<option value='sku'><?php esc_html_e( 'SKU', 'wc_pos' ); ?></option>
								<option value='id'><?php esc_html_e( 'ID', 'wc_pos' ); ?></option>
								<?php
								echo wp_kses(
									apply_filters( 'WKWCPOS_add_custom_option', '' ),
									array(
										'select' => array(
											'value' => array(),
											'id'    => array(),
											'class' => array(),
										),
									)
								);
								?>
							</select>
						<?php } ?>
						</div>
						<div class="wc-pos-form-wrapper">
							<label class="wc-pos-form-input-label" for="barcode-quantity"><?php esc_html_e( 'Quantity', 'wc_pos' ); ?></label>
							<input type="number" min="1" name="quantity" id="barcode-quantity" class="wc-pos-form-input">
						</div>
						<?php
							do_action( 'wkwcpos_add_extra_content_after_quantity' );
						?>
					</div>
					<div class="col-sm-12 text-center">
						<?php
							wp_nonce_field( '_pos_nonce_action', '_pos_nonce' );
						?>
						<input type="submit" class="barcode-print" value="<?php esc_attr_e( 'Print', 'wc_pos' ); ?>">
					</div>
				</form>
			</div>
		</div>
	</div>
