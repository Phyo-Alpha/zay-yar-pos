<?php
/**
 * POS report stock list class file.
 *
 * @package WooCommerce Point of Sale
 * @version 2.1.0
 */

namespace WKWC_POS\Templates\Admin\Reports;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WP_List_table;

if ( ! class_exists( 'WP_List_Table' ) ) {
	require_once ABSPATH . 'wp-admin/includes/class-wp-list-table.php';
}

/**
 * WC_Report_Stock.
 */
class WC_Report_Stock extends WP_List_Table {
	/**
	 * Wpdb Object.
	 *
	 * @var object $db contains $wpdb object.
	 */
	protected $db;

	/**
	 * Max items.
	 *
	 * @var int $max_items Max items.
	 */
	protected $max_items;

	/**
	 * Outlet id.
	 *
	 * @var int $outlet Outlet id.
	 */
	public $outlet;

	/**
	 * Constructor.
	 *
	 * @return void
	 */
	public function __construct() {
		parent::__construct(
			array(
				'singular' => 'stock',
				'plural'   => 'stock',
				'ajax'     => false,
			)
		);
		$outlet_id = filter_input( INPUT_GET, 'outlet_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );

		if ( ! empty( $outlet_id ) && $outlet_id > 0 ) {
			global $wpdb;
			$this->db     = $wpdb;
			$outlet_map   = $wpdb->prefix . 'woocommerce_pos_outlet_map';
			$this->outlet = sanitize_text_field( $outlet_id );
		} else {
			$this->outlet = 0;
		}
	}

	/**
	 * No items found text.
	 *
	 * @return void
	 */
	public function no_items() {
		esc_html_e( 'No products found.', 'wc_pos' );
	}

	/**
	 * Don't need this.
	 *
	 * @param string $position Position.
	 *
	 * @return void
	 */
	public function display_tablenav( $position ) {
		if ( 'top' !== $position ) {
			parent::display_tablenav( $position );
		}
	}

	/**
	 * Output the report.
	 *
	 * @return void
	 */
	public function output_report() {
		$this->prepare_items();

		$this->display();
	}

	/**
	 * Get column value.
	 *
	 * @param mixed  $item Item.
	 * @param string $column_name Column name.
	 *
	 * @return void
	 */
	public function column_default( $item, $column_name ) {
		global $product;

		$product = wc_get_product( $item->id );

		$product_map = $this->db->prefix . 'woocommerce_pos_outlet_product_map';

		$centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );
		if ( $this->outlet > 0 ) {
			if ( ! $centralized_inventory_enabled ) {
				$pos_stock = $this->db->get_var( $this->db->prepare( "SELECT pos_stock FROM $product_map WHERE `outlet_id` = %s AND `product_id` = %s ", $this->outlet, $item->id ) );
				$pos_stock = $pos_stock && ! empty( $pos_stock ) ? $pos_stock : 0;
			}

			if ( $item->parent ) {
				if ( ! $centralized_inventory_enabled ) {
					$stock = get_post_meta( $item->id, '_pos_variation_master_stock', true );
				} else {
					$stock = 'yes' === $item->manage_stock ? (int) $item->stock : $item->stock_status;
				}
			} elseif ( ! $centralized_inventory_enabled ) {
					$stock = get_post_meta( $item->id, '_pos_master_stock', true );
			} else {
				$stock = 'yes' === $item->manage_stock ? (int) $item->stock : $item->stock_status;
			}
		} else {
			if ( ! $centralized_inventory_enabled ) {
				$pos_stock = $this->db->get_var( "SELECT pos_stock FROM $product_map WHERE `product_id` = $item->id " );

				$pos_stock = $pos_stock && ! empty( $pos_stock ) ? $pos_stock : 0;
			}

			if ( $item->parent ) {
				if ( ! $centralized_inventory_enabled ) {
					$stock = get_post_meta( $item->id, '_pos_variation_master_stock', true );
				} else {
					$stock = get_post_meta( $item->id, '_stock', true );
					$stock = 'yes' === $item->manage_stock ? (int) $item->stock : $item->stock_status;
				}
			} elseif ( ! $centralized_inventory_enabled ) {
				$stock = get_post_meta( $item->id, '_pos_master_stock', true );
			} else {
				$stock = 'yes' === $item->manage_stock ? (int) $item->stock : $item->stock_status;
			}
		}

		if ( empty( $product ) ) {
			$product = wc_get_product( $item->id );
			if ( 'variable' === $product->get_type() && 0 === (int) $item->parent && ! $centralized_inventory_enabled ) {
				return;
			}
		}
		if ( ! $product ) {
			return;
		}

		switch ( $column_name ) {
			case 'product':
				$sku = $product->get_sku();

				echo esc_html( $sku ) . ' - ';
				echo esc_html( $product->get_name() );
				// Get variation data.
				if ( $product->is_type( 'variation' ) ) {
					echo '<div class="description">' . wp_kses_post( wc_get_formatted_variation( $product, true ) ) . '</div>';
				}
				break;

			case 'parent':
				if ( $item->parent ) {
					echo esc_html( get_the_title( $item->parent ) );
				} else {
					echo '-';
				}
				break;

			case 'stock_status':
				if ( $this->outlet > 0 ) {
					if ( ! $centralized_inventory_enabled ) {
						if ( $pos_stock > 0 ) {
							$stock_html = '<mark class="instock">' . esc_html__( 'In stock', 'wc_pos' ) . '</mark>';
						} else {
							$stock_html = '<mark class="outofstock">' . esc_html__( 'Out of stock', 'wc_pos' ) . '</mark>';
						}
					} elseif ( $stock > 0 || 'instock' === $stock ) {
							$stock_html = '<mark class="instock">' . esc_html__( 'In stock', 'wc_pos' ) . '</mark>';
					} else {
						$stock_html = '<mark class="outofstock">' . esc_html__( 'Out of stock', 'wc_pos' ) . '</mark>';
					}
				} elseif ( ! $centralized_inventory_enabled ) {
					if ( $pos_stock > 0 ) {
						$stock_html = '<mark class="instock">' . esc_html__( 'In stock', 'wc_pos' ) . '</mark>';
					} else {
						$stock_html = '<mark class="outofstock">' . esc_html__( 'Out of stock', 'wc_pos' ) . '</mark>';
					}
				} elseif ( $stock > 0 || 'instock' === $stock ) {
						$stock_html = '<mark class="instock">' . esc_html__( 'In stock', 'wc_pos' ) . '</mark>';
				} else {
					$stock_html = '<mark class="outofstock">' . esc_html__( 'Out of stock', 'wc_pos' ) . '</mark>';
				}
				echo wp_kses( apply_filters( 'woocommerce_admin_stock_html', $stock_html, $product ), array( 'mark' => array( 'class' => array() ) ) );
				break;

			case 'master_stock':
				$product = wc_get_product( $item->id );
				if ( 'variable' === $product->get_type() && 0 === (int) $item->parent && ! $centralized_inventory_enabled ) {
					echo '-';
				} else {
					echo esc_html( $stock );
				}
				break;

			case 'assign_stock':
				$product = wc_get_product( $item->id );
				if ( 'variable' === $product->get_type() && 0 === (int) $item->parent && ! $centralized_inventory_enabled ) {
					echo '-';
				} else {
					echo isset( $pos_stock ) ? esc_html( $pos_stock ) : '-';
				}
				break;

			case 'total_stock':
				echo esc_html( $stock );
				break;

			case 'wc_actions':
				?><p>
					<?php
					$actions   = array();
					$action_id = $product->is_type( 'variation' ) ? $item->parent : $item->id;

					$actions['edit'] = array(
						'url'    => esc_url( admin_url( 'post.php?post=' . $action_id . '&action=edit' ) ),
						'name'   => esc_html__( 'Edit', 'wc_pos' ),
						'action' => 'edit',
					);

					if ( $product->is_visible() ) {
						$actions['view'] = array(
							'url'    => get_permalink( $action_id ),
							'name'   => esc_html__( 'View', 'wc_pos' ),
							'action' => 'view',
						);
					}

					$actions = apply_filters( 'woocommerce_admin_stock_report_product_actions', $actions, $product );

					foreach ( $actions as $action ) {
						printf(
							'<a class="button tips %1$s" href="%2$s" data-tip="%3$s">%4$s</a>',
							esc_attr( $action['action'] ),
							esc_url( $action['url'] ),
							esc_html( $action['name'] ) . ' ' . esc_attr__( 'product', 'wc_pos' ),
							esc_html( $action['name'] )
						);
					}
					?>
				</p>
				<?php
				break;
		}
	}

	/**
	 * Get columns.
	 *
	 * @return array $columns Columns.
	 */
	public function get_columns() {
		$centralized_inventory_enabled = apply_filters( 'wk_wc_pos_enable_centralized_inventory', false );

		$columns = array();

		if ( $this->outlet > 0 ) {
			$columns['product'] = esc_html__( 'Product', 'wc_pos' );
			$columns['parent']  = esc_html__( 'Parent', 'wc_pos' );

			if ( ! $centralized_inventory_enabled ) {
				$columns['master_stock'] = esc_html__( 'Master Stock', 'wc_pos' );
				$columns['assign_stock'] = esc_html__( 'Assign POS Stock', 'wc_pos' );
			} else {
				$columns['total_stock'] = esc_html__( 'Total Stock', 'wc_pos' );
			}

			$columns['stock_status'] = esc_html__( 'Stock status', 'wc_pos' );
			$columns['wc_actions']   = esc_html__( 'Actions', 'wc_pos' );
		} else {
			$columns['product'] = esc_html__( 'Product', 'wc_pos' );
			$columns['parent']  = esc_html__( 'Parent', 'wc_pos' );

			if ( ! $centralized_inventory_enabled ) {
				$columns['master_stock'] = esc_html__( 'Master Stock', 'wc_pos' );
			} else {
				$columns['total_stock'] = esc_html__( 'Total Stock', 'wc_pos' );
			}

			$columns['stock_status'] = esc_html__( 'Stock status', 'wc_pos' );
			$columns['wc_actions']   = esc_html__( 'Actions', 'wc_pos' );
		}
		return $columns;
	}

	/**
	 * Prepare customer list items.
	 *
	 * @return void
	 */
	public function prepare_items() {
		$this->_column_headers = array( $this->get_columns(), array(), $this->get_sortable_columns() );
		$current_page          = absint( $this->get_pagenum() );
		$per_page              = apply_filters( 'woocommerce_admin_stock_report_products_per_page', 50 );
		$this->get_items( $current_page, $per_page, $this->outlet );
		$this->set_pagination_args(
			array(
				'total_items' => $this->max_items,
				'per_page'    => $per_page,
				'total_pages' => ceil( $this->max_items / $per_page ),
			)
		);
	}
}
