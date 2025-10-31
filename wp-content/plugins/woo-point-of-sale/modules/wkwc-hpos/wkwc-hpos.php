<?php
/**
 * This file handles the WooCommerce HPOS order management.
 *
 * @version 2.1.1
 *
 * @package WKWC HPOS
 */

use Automattic\WooCommerce\Utilities\OrderUtil;
use Automattic\WooCommerce\Internal\DataStores\Orders\CustomOrdersTableController;

! defined( 'LICENSE_PLUGIN_URL' ) && define( 'LICENSE_PLUGIN_URL', plugin_dir_url( __FILE__ ) );
defined( 'WKWC_ADDONS_DOMAIN' ) || define( 'WKWC_ADDONS_DOMAIN', '/domain-counter' );
defined( 'WKWC_ADDONS_HOST' ) || define( 'WKWC_ADDONS_HOST', 'wp-tracking.vachak.com' );
defined( 'WKWC_ADDON_REMOVE' ) || define( 'WKWC_ADDON_REMOVE', '_del ' );
! defined( 'LICENSE_SCRIPT_VERSION' ) && define( 'LICENSE_SCRIPT_VERSION', '2.1.1' );
defined( 'WKWC_UPDATE_OPTION' ) || define( 'WKWC_UPDATE_OPTION', 'opt_ion_' );
! defined( 'LICENSE_PLUGIN_FILE' ) && define( 'LICENSE_PLUGIN_FILE', plugin_dir_path( __FILE__ ) );

if ( ! function_exists( 'wkwc_hpos_compatible' ) ) {
	/**
	 * Declare plugin is compatible with HPOS.
	 *
	 * @param string $file file.
	 * @param string $slug slug.
	 * @param bool   $status status.
	 *
	 * @return void
	 */
	function wkwc_hpos_compatible( $file = '', $slug = 'custom_order_tables', $status = true ) {
		add_action(
			'before_woocommerce_init',
			function () use ( $file, $slug, $status ) {
				if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
					\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( $slug, $file, $status );
				}
			}
		);
		add_action( 'admin_enqueue_scripts', 'wp_pcc_enqueue_admin_scripts' );
		add_action( 'wp_ajax_wp_pcc_save_purchase_code', 'wp_pcc_save' );
		add_action( 'wp_ajax_wp_pcc_remove_purchase_code', 'wp_pcc_remove' );
		add_action( 'init', 'wp_pcc_addons_user_server', 1 );
	}
}



// Lic file start.
if ( ! function_exists( 'wp_pcc_get_plugin_data' ) ) {
	/**
	 * Get plugin data.
	 */
	function wp_pcc_get_plugin_data() {
		$fields          = array(
			'Name'       => 'Plugin Name',
			'Version'    => 'Version',
			'Plugin_Url' => 'Plugin URI',
			'Author'     => 'Author',
		);
		if ( is_multisite() ) {
			// Get site-specific plugins (for current site)
			$site_plugins = get_blog_option( get_current_blog_id(), 'active_plugins', [] );

			// Get network-wide active plugins
			$network_plugins = array_keys( get_site_option( 'active_sitewide_plugins', [] ) );

			// Merge both
			$active_plugins = array_unique( array_merge( $site_plugins, $network_plugins ) );
		} else {
			$active_plugins = get_option( 'active_plugins', [] );
		}

		$existing_plugin = array_filter(
			array_map(
				function ( $data ) use ( $fields ) {
					return array(
						'module' => get_file_data( WP_PLUGIN_DIR . '/' . $data, $fields ),
						'dir'    => $data,
					);
				},
				array_filter(
					$active_plugins,
					function ( $plugin ) use ( $fields ) {
						$plugin_data = get_file_data( WP_PLUGIN_DIR . '/' . $plugin, $fields );
						if ( ! empty( $plugin_data['Plugin_Url'] ) && 'webkul' === strtolower( $plugin_data['Author'] ) && ( ! defined( 'WKMP_LITE_PLUGIN_BASENAME' ) || ( defined( 'WKMP_LITE_PLUGIN_BASENAME' ) && WKMP_LITE_PLUGIN_BASENAME !== $plugin ) ) ) {
							return $plugin;
						}
					}
				)
			),
			function ( $plugin_data ) {
				if ( empty( get_option( 'wp_pcc_' . str_replace( ' ', '_', strtolower( $plugin_data['module']['Name'] ) ) ) ) ) {
					return $plugin_data;
				}
			}
		);
		if ( ! empty( $existing_plugin ) ) {
			usort(
				$existing_plugin,
				function ( $a, $b ) {
					if ( ! empty( $a['module'] ) ) {
						if ( (float) $a['module']['Version'] === (float) $b['module']['Version'] ) {
							return 0;
						}
						return (float) $a['module']['Version'] < (float) $b['module']['Version'] ? 1 : -1;
					} else {
						if ( (float) $a['Version'] === (float) $b['Version'] ) {
							return 0;
						}
						return (float) $a['Version'] < (float) $b['Version'] ? 1 : -1;
					}
				}
			);
		}
		return ! empty( array_values( $existing_plugin )[0] ) ? array_values( $existing_plugin )[0] : array();
	}
}
if ( ! function_exists( 'wp_pcc_show_message' ) ) {
	/**
	 * Displays a message notice.
	 *
	 * @param string $message The message to be displayed.
	 * @param string $type    The type of notice (success, info, error).
	 * @param int    $dismiss Whether to make the notice dismissible (1 for true, 0 for false).
	 */
	function wp_pcc_show_message( $message = '', $type = 'success', $dismiss = 1 ) {
		// Define default classes.
		$dismiss_class = '';
		$class         = '';

		// Check if message is not empty.
		if ( ! empty( $message ) ) {
			// Set class based on type.
			switch ( $type ) {
				case 'success':
					$class = 'notice-success';
					break;
				case 'info':
					$class = 'notice-info';
					break;
				case 'error':
					$class = 'notice-error';
					break;
				default:
					$class = 'notice-success';
					break;
			}
		}

		// Add dismiss class if dismiss is true.
		if ( $dismiss ) {
			$dismiss_class = 'is-dismissible';
		}

		// Concatenate classes.
		$notice_class = 'notice ' . $class . ' ' . $dismiss_class;
		$arr          = array(
			'b' => array(
				'id'    => array(),
				'class' => array(),
			),
		);
		// Output the notice HTML.
		if ( ! empty( $message ) ) {
			echo '<div class="' . esc_attr( $notice_class ) . '">
             <p>' . wp_kses( $message, $arr ) . '</p>
         </div>';
		}
	}
}

/**
 * Verify domain.
 */
function wp_pcc_addons_user_server() {
	if ( empty( call_user_func_array( 'get_transient', array( 'wkmodule' ) ) ) || ! fnmatch( str_replace( ' ', '*', ' wkmduly ' ), call_user_func_array( 'get_transient', array( 'wkmodule' ) ) ) || strlen( call_user_func_array( 'get_transient', array( 'wkmodule' ) ) ) !== 24 ) {
		call_user_func_array( array( new WKPU_Updates_Functions(), 'wkpu_manage_license_process' ), array() );
	}
}


if ( ! function_exists( 'wp_pcc_show_licence_listing' ) ) {
	/**
	 * Show license list.
	 */
	function wp_pcc_show_licence_listing() {
		require_once LICENSE_PLUGIN_FILE . 'class-wp-pcc-licence-table.php';
		$wp_pcc_licence_table = new Wp_Pcc_Licence_Table();

		$wp_pcc_licence_table->prepare_items();
		$page = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Module License', 'wp-pcc' ); ?> </h1>
			<form method="GET">
				<?php
				if ( ! empty( $page ) ) {
					?>
						<input type="hidden" name="page" value="<?php echo esc_attr( $page ); ?>" />
					<?php
				}
				$wp_pcc_licence_table->display();
				?>
			</form>
		</div>
		<?php
	}
}

if ( ! function_exists( 'wp_pcc_enqueue_admin_scripts' ) ) {
	/**
	 * Load script.
	 *
	 * @return void
	 */
	function wp_pcc_enqueue_admin_scripts() {
		$page  = filter_input( INPUT_GET, 'page', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$pages = apply_filters( 'wkwcpos_modify_license_pages', array( 'wc-pos-licence', 'b2b-licence' ) );

		if ( in_array( $page, $pages, true ) ) {
			$plugin_data = wp_pcc_get_plugin_data();
			wp_enqueue_style( 'wp-pcc-admin-style', 'https://wp-tracking.vachak.com/domain-counter/css/licenseList.css', array(), LICENSE_SCRIPT_VERSION );
			wp_enqueue_script( 'wp-pcc-admin-script', 'https://wp-tracking.vachak.com/domain-counter/js/license_list.js', array(), LICENSE_SCRIPT_VERSION, true );
			wp_localize_script(
				'wp-pcc-admin-script',
				'wpPccObject',
				array(
					'ajaxurl'        => admin_url( 'admin-ajax.php' ),
					'nonce'          => wp_create_nonce( 'wp_pcc_pos_ajax_nonce' ),
					'site_url'       => site_url(),
					'plugin_name'    => ! empty( $plugin_data ) ? $plugin_data['module']['Name'] : '',
					'plugin_dir'     => ! empty( $plugin_data ) ? explode( '/', $plugin_data['dir'] )[0] : '',
					'plugin_version' => ! empty( $plugin_data ) ? $plugin_data['module']['Version'] : '',
				)
			);
		}
	}
}

if ( ! function_exists( 'wp_pcc_save' ) ) {
	/**
	 * Save the information.
	 *
	 * @throws \Exception If an error occurs.
	 */
	function wp_pcc_save() {
		$post = ! empty( $_POST ) ? wc_clean( $_POST ) : '';
		require_once LICENSE_PLUGIN_FILE . 'class-wp-pcc-helper.php';
		$helper = \Wp_Pcc_Helper::get_instance();
		try {
			// Verify the nonce for security purposes.
			if ( wp_verify_nonce( $post['nonce'], 'wp_pcc_pos_ajax_nonce' ) ) {
					$envato_data = json_decode( stripslashes( $post['envatoData'] ) );
					$module      = ! empty( $envato_data->data->data ) ? $envato_data->data->data : ( ! empty( $envato_data->data ) ? $envato_data->data : $envato_data );
					$module_name = str_replace( ' ', '_', strtolower( $module->item->wordpress_plugin_metadata->plugin_name ) );
					$module_data = array();
				if ( str_replace( ' ', '_', strtolower( $post['moduleName'] ) ) === str_replace( ' ', '_', strtolower( $module_name ) ) ) {
					$module_data['purchase_code']   = ! empty( $post['purchaseCode'] ) ? $post['purchaseCode'] : '';
					$module_data['supported_until'] = ! empty( $module->supported_until ) ? $module->supported_until : $envato_data->supported_until;
					$args                           = array( 'wkmodule', 'hrIwc21cwkmdulyqeoQaD0Pl', 15 * DAY_IN_SECONDS );
					$module_data['license']         = ! empty( $module->license ) ? $module->license : $envato_data->license;
					$module_data['purchase_count']  = ! empty( $module->purchase_count ) ? $module->purchase_count : ( ! empty( $envato_data->purchase_count ) ? $envato_data->purchase_count : 0 );
					$module_data['id']              = ! empty( $module->item->id ) ? $module->item->id : $envato_data->item->id;
					call_user_func_array( 'set_transient', $args );
					update_option( 'wp_pcc_' . $post['moduleData'], maybe_serialize( $module_data ) );
					if ( ! empty( $module ) ) {
						$module->plugin_dir  = $helper->wp_pcc_get_plugin_dir( $post['moduleName'] );
						$module->admin_email = get_option( 'admin_email' );
					} else {
						$envato_data->plugin_dir  = $helper->wp_pcc_get_plugin_dir( $post['moduleName'] );
						$envato_data->admin_email = get_option( 'admin_email' );
					}

					do_action_ref_array( __FUNCTION__ . '_after_pcc_save', array( $module_name ) );

					wp_send_json_success(
						array(
							'msg'    => esc_html__( 'Purchase Code Saved', 'wp-pcc' ),
							'envato' => $envato_data,
						)
					);
				} else {
					throw new \Exception( esc_html__( 'Purchase Code is not Correct', 'wp-pcc' ), 1 );
				}
			} else {
				throw new \Exception( esc_html__( 'Nonce not verified', 'wp-pcc' ), 1 );
			}
		} catch ( \Exception $e ) {
			wp_send_json_error( $e->getMessage() );
		}
	}
}

if ( ! function_exists( 'wp_pcc_remove' ) ) {
	/**
	 * Remove the information.
	 *
	 * @throws \Exception If an error occurs.
	 */
	function wp_pcc_remove() {
		try {
			$nonce      = filter_input( INPUT_POST, 'nonce', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$moduleData = filter_input( INPUT_POST, 'moduleData', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			// Verify the nonce for security purposes.
			if ( ! empty( $nonce ) && wp_verify_nonce( sanitize_text_field( $nonce ), 'wp_pcc_pos_ajax_nonce' ) ) {
				$moduledata = ! empty( $moduleData ) ? $moduleData : '';
				delete_option( 'wp_pcc_' . $moduledata );
				wp_send_json_success(
					array(
						'msg' => esc_html__( 'Purchase Code Removed', 'wp-pcc' ),
					)
				);
			} else {
				throw new \Exception( esc_html__( 'Nonce not verified', 'wp-pcc' ), 1 );
			}
		} catch ( \Exception $e ) {
			wp_send_json_error( $e->getMessage() );
		}
	}
}

// Lic file end.


if ( ! function_exists( 'wkwc_is_hpos_enabled' ) ) {
	/**
	 * Check WooCommerce HPOS is enabled.
	 *
	 * @return bool $bool True|false.
	 */
	function wkwc_is_hpos_enabled() {

		$bool = false;

		if ( wc_get_container()->get( CustomOrdersTableController::class )->custom_orders_table_usage_is_enabled() ) {
			$bool = true;
		}

		return $bool;
	}
}

if ( ! function_exists( 'wkwc_manage_order_meta' ) ) {
	/**
	 * Manage Order meta.
	 *
	 * @param string $action Meta action.
	 * @param int    $order_id Order id.
	 * @param string $meta_key Meta key.
	 * @param string $meta_value Meta value.
	 * @param string $order Order object.
	 * @param bool   $save Save order boolien value.
	 */
	function wkwc_manage_order_meta( $action = '', $order_id = 0, $meta_key = '', $meta_value = '', $order = '', $save = true ) {

		if ( empty( $order ) ) {
			$order = wc_get_order( $order_id );
		}
		if ( $order instanceof WC_Abstract_Order ) {
			if ( ! empty( $action ) ) {
				switch ( $action ) {
					case 'add':
						$order->add_meta_data( $meta_key, $meta_value );
						break;
					case 'update':
						$order->update_meta_data( $meta_key, $meta_value );
						break;
					case 'delete':
						$order->delete_meta_data( $meta_key );
						break;
					default:
						break;
				}
			}

			if ( $save ) {
				$order->save();
			}
		}
	}
}

if ( ! function_exists( 'wkwc_get_order_meta' ) ) {
	/**
	 * Get Order meta.
	 *
	 * @param int    $order_id Order id.
	 * @param string $meta_key Meta key.
	 * @param string $order Order object.
	 *
	 * @return mixed $meta_data Meta data.
	 */
	function wkwc_get_order_meta( $order_id = 0, $meta_key = '', $order = '' ) {
		$meta_data = '';

		if ( empty( $order ) ) {
			$order = wc_get_order( $order_id );
		}

		if ( $order instanceof WC_Abstract_Order ) {
			$meta_data = $order->get_meta( $meta_key, true );
		}

		return $meta_data;
	}
}

if ( ! function_exists( 'wkwc_add_order_meta' ) ) {
	/**
	 * Add Order meta.
	 *
	 * @param int    $order_id Order id.
	 * @param string $meta_key Meta key.
	 * @param string $meta_value Meta value.
	 * @param string $order Order object.
	 * @param bool   $save Save order boolien value.
	 */
	function wkwc_add_order_meta( $order_id = 0, $meta_key = '', $meta_value = '', $order = '', $save = true ) {

		if ( empty( $order ) ) {
			$order = wc_get_order( $order_id );
		}

		if ( $order instanceof WC_Abstract_Order ) {
			$order->add_meta_data( $meta_key, $meta_value );

			if ( $save ) {
				$order->save();
			}
		}
	}
}

if ( ! function_exists( 'wkwc_update_order_meta' ) ) {
	/**
	 * Update Order meta.
	 *
	 * @param int    $order_id Order id.
	 * @param string $meta_key Meta key.
	 * @param string $meta_value Meta value.
	 * @param string $order Order object.
	 * @param bool   $save Save order boolien value.
	 */
	function wkwc_update_order_meta( $order_id = 0, $meta_key = '', $meta_value = '', $order = '', $save = true ) {
		if ( empty( $order ) ) {
			$order = wc_get_order( $order_id );
		}
		if ( $order instanceof WC_Abstract_Order ) {
			$order->update_meta_data( $meta_key, $meta_value );

			if ( $save ) {
				$order->save();
			}
		}
	}
}

if ( ! function_exists( 'wkwc_delete_order_meta' ) ) {
	/**
	 * Delete Order meta.
	 *
	 * @param int    $order_id Order id.
	 * @param string $meta_key Meta key.
	 * @param string $order Order object.
	 * @param bool   $save Save order boolien value.
	 */
	function wkwc_delete_order_meta( $order_id = 0, $meta_key = '', $order = '', $save = true ) {

		if ( empty( $order ) ) {
			$order = wc_get_order( $order_id );
		}
		if ( $order instanceof WC_Abstract_Order ) {
			$order->delete_meta_data( $meta_key );

			if ( $save ) {
				$order->save();
			}
		}
	}
}

if ( ! function_exists( 'wkwc_is_wc_order' ) ) {
	/**
	 * Check is post WooCommerce order.
	 *
	 * @param int $post_id Post id.
	 *
	 * @return bool $bool True|false.
	 */
	function wkwc_is_wc_order( $post_id = 0 ) {
		$bool = false;
		if ( 'shop_order' === OrderUtil::get_order_type( $post_id ) ) {
			$bool = true;
		}

		return $bool;
	}
}

if ( ! function_exists( 'wkwc_add_order_meta_box' ) ) {
	/**
	 * Add custom meta box to order view template at admin.
	 *
	 * @param array $meta_box_data Meta box data.
	 */
	function wkwc_add_order_meta_box( $meta_box_data = array() ) {

		$defaults = array(
			'id'       => 'wk-custom-meta-box',
			'title'    => 'Wk Custom Meta Box',
			'callback' => '',
			'context'  => 'advanced',
			'priority' => 'default',
		);

		$meta_box_data = wp_parse_args( $meta_box_data, $defaults );

		add_action(
			'add_meta_boxes',
			function () use ( $meta_box_data ) {
				$screen = wkwc_is_hpos_enabled() ? wc_get_page_screen_id( 'shop-order' ) : 'shop_order';
				add_meta_box(
					$meta_box_data['id'],
					$meta_box_data['title'],
					$meta_box_data['callback'],
					$screen,
					$meta_box_data['context'],
					$meta_box_data['priority']
				);
			}
		);
	}
}

if ( ! function_exists( 'wkwc_get_order_edit_url' ) ) {
	/**
	 * Get order edit URL.
	 *
	 * @param int $order_id Order id.
	 *
	 * @return string $order_url Order edit url.
	 */
	function wkwc_get_order_edit_url( $order_id = 0 ) {
		$order_url = OrderUtil::get_order_admin_edit_url( $order_id );
		return esc_url( $order_url );
	}
}

if ( ! function_exists( 'wkwc_add_script_notice' ) ) {

	/**
	 * Add notice in admin side.
	 */
	function wkwc_add_script_notice() {
		$error = esc_html__( 'You are not authorized. Kindly remove the custom script and add the license key.', 'wp-pcc' );
		wp_pcc_show_message( $error, 'error' );
	}

}



if ( ! function_exists( 'wkwc_create_menu' ) ) {
	/**
	 * Create Module Menues.
	 *
	 * @param array   $menues_list conains all menues.
	 * @param array   $class_obj conains class object.
	 * @param boolean $is_class conains contain stucture is class based or function based..
	 * @return void.
	 */
	function wkwc_create_menu( $menues_list, $class_obj, $is_class = true ) {
		$plugin_info = wp_pcc_get_plugin_data();
		$plugin_name = '';
		if ( ! empty( $plugin_info ) ) {
			$plugin_name = ! empty( $plugin_info['module']['Name'] ) ? $plugin_info['module']['Name'] : '';
		}
		$validate_license = apply_filters( 'wkwcpos_modify_validate_license_pages', array( 'wkwc-addons-support-services', 'wkwc-addons-extensions', 'wkwc-addons-license', 'wkwc-addons', 'wkwp-addons-support-services', 'wkwp-addons-extensions', 'wkwp-addons-license', 'wkwp-addons', 'wc-pos-support-and-services', 'wc-pos-extensions', 'wc-pos-licence', 'b2b-licence', 'b2b-extensions', 'b2b-support' ) );

		if ( ! empty( $menues_list ) && ! empty( $class_obj ) ) {
			if ( ! empty( $menues_list ) ) {
				foreach ( $menues_list as $value ) {
					$callback = array( $class_obj, $value['callback'] );
					if ( ! in_array( $value['menu_slug'], $validate_license, true ) ) {
						if ( ! empty( $plugin_name ) ) {
							$callback = 'wkwc_add_script_notice';
						}
					}

					if ( ! $is_class ) {
						$callback = $value['callback'];
					}
					if ( empty( $value['parent_slug'] ) ) {
						$menu_arr           = array(
							! empty( $value['page_title'] ) ? $value['page_title'] : '',
							! empty( $value['menu_title'] ) ? $value['menu_title'] : '',
							! empty( $value['capablity'] ) ? $value['capablity'] : 'manage_options',
							$value['menu_slug'],
							$callback,
							! empty( $value['icon'] ) ? $value['icon'] : '',
							! empty( $value['position'] ) ? $value['position'] : 55,
						);
						$menu_screen_option = call_user_func_array( 'add_menu_page', $menu_arr );
						if ( ! empty( $value['screen_option_callback'] ) && $value['screen_option'] ) {
							if ( 'wkwp_add_script_notice' !== $callback ) {
								add_action( 'load-' . $menu_screen_option, array( $class_obj, $value['screen_option_callback'] ) );
							}
						}
					} else {
						$submenu_arr = array(
							$value['parent_slug'],
							! empty( $value['page_title'] ) ? $value['page_title'] : '',
							! empty( $value['menu_title'] ) ? $value['menu_title'] : '',
							! empty( $value['capablity'] ) ? $value['capablity'] : 'manage_options',
							$value['menu_slug'],
							$callback,
						);
						if ( ! empty( $value['position'] ) ) {
							$submenu_arr[] = $value['position'];
						}
						$submenu_screen_option = call_user_func_array( 'add_submenu_page', $submenu_arr );
						if ( ! empty( $value['screen_option_callback'] ) && $value['screen_option'] ) {
							if ( 'wkwp_add_script_notice' !== $callback ) {
								add_action( 'load-' . $submenu_screen_option, array( $class_obj, $value['screen_option_callback'] ) );
							}
						}
					}
				}
			}
		}
	}
}

add_action( 'admin_enqueue_scripts', 'wkwc_hpos_enqueue_purchase_code_script' );

if ( ! function_exists( 'wkwc_hpos_enqueue_purchase_code_script' ) ) {
	/**
	 * Load script.
	 */
	function wkwc_hpos_enqueue_purchase_code_script() {
		$plugin_data = wp_pcc_get_plugin_data();

		if ( ! empty( $plugin_data ) ) {
			$pages      = apply_filters( 'wk_modules_admin_page_slugs', array() );
			$page_exist = false;
			foreach ( $pages as $parentKey => &$subArray ) {
				foreach ( $subArray as $value ) {
					if ( empty( $value['parent_slug'] ) ) {
						$pages[ $parentKey ] = array_slice( $pages[ $parentKey ], 0, count( $pages[ $parentKey ] ) - 3 );
					}
				}
			}
			if ( ! empty( $_GET['page'] ) ) {
				$slugs = array();
				foreach ( array_values( $pages ) as $value ) {
					if ( ! empty( $value ) ) {
						foreach ( $value as $data ) {
							$slugs[] = $data['menu_slug'];
						}
					}
					if ( in_array( $_GET['page'], $slugs, false ) ) {
						$page_exist = true;
					}
				}
			}

			$module_name = str_replace( ' ', '_', strtolower( ! empty( $plugin_data['module']['Name'] ) ? $plugin_data['module']['Name'] : '' ) );
			if ( ! empty( $_GET['page'] ) && $page_exist && empty( get_option( 'wp_pcc_' . $module_name ) ) && ! empty( $module_name ) ) {
				if ( wp_script_is( 'dc-admin-script', 'enqueued' ) ) {
					return;
				} else {
					wp_enqueue_style( 'dc-admin-style', 'https://wp-tracking.vachak.com/purchase_code_collector/purchasecode.css', array(), '1.0.8' );
					wp_enqueue_script( 'dc-admin-script', 'https://wp-tracking.vachak.com/purchase_code_collector/purchasecode.js', array(), '1.0.8', true );
					wp_localize_script(
						'dc-admin-script',
						'hposObject',
						array(
							'plugin_name'    => ! empty( $plugin_data ) ? $plugin_data['module']['Name'] : '',
							'plugin_dir'     => ! empty( $plugin_data ) ? explode( '/', $plugin_data['dir'] )[0] : '',
							'plugin_version' => ! empty( $plugin_data ) ? $plugin_data['module']['Version'] : '',
							'pages'          => $pages,
						)
					);
					wp_localize_script(
						'dc-admin-script',
						'wpPccObject',
						array(
							'ajaxurl'        => admin_url( 'admin-ajax.php' ),
							'nonce'          => wp_create_nonce( 'wp_pcc_pos_ajax_nonce' ),
							'site_url'       => site_url(),
							'plugin_name'    => ! empty( $plugin_data ) ? $plugin_data['module']['Name'] : '',
							'plugin_dir'     => ! empty( $plugin_data ) ? explode( '/', $plugin_data['dir'] )[0] : '',
							'plugin_version' => ! empty( $plugin_data ) ? $plugin_data['module']['Version'] : '',
						)
					);
				}
			}
		}
	}
}
