<?php
/**
 * Dynamically loads classes.
 *
 * @package WKWC_POS\Inc
 */

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

spl_autoload_register( 'wk_wc_pos_namespace_class_autoload' );

/**
 * Autoload class function.
 *
 * @param string $class_name The name of the class to load.
 */
function wk_wc_pos_namespace_class_autoload( $class_name ) {
	if ( false === strpos( $class_name, 'WKWC_POS' ) ) {
		return;
	}

	$file_parts = explode( '\\', $class_name );
	$namespace  = '';
	$file_name  = '';
	$base_dir   = dirname( __DIR__ );

	for ( $i = count( $file_parts ) - 1; $i > 0; $i-- ) {
		$current = strtolower( $file_parts[ $i ] );
		$current = str_ireplace( '_', '-', $current );

		if ( count( $file_parts ) - 1 === $i ) {
			if ( stripos( $file_parts[ $i ], 'interface' ) !== false ) {
				$interface_name = explode( '_', $file_parts[ $i ] );
				array_pop( $interface_name );
				$interface_name = strtolower( implode( '-', $interface_name ) );
				$file_name      = "interface-{$interface_name}.php";
			} else {
				$file_name = "class-{$current}.php";
			}
		} else {
			$namespace = '/' . $current . $namespace;
		}
	}

	$filepath   = $base_dir . $namespace . '/' . $file_name;
	$real_path  = realpath( $filepath );
	$plugin_dir = defined( 'WKWC_POS_PLUGIN_FILE' ) ? realpath( dirname( WKWC_POS_PLUGIN_FILE ) ) : $base_dir;

	// Secure inclusion: only include if inside plugin directory and it's a file.
	if ( $real_path && strpos( $real_path, $plugin_dir ) === 0 && is_file( $real_path ) ) {
		require_once $real_path;
	} else {
		wp_die(
			esc_html__( 'The file attempting to be loaded does not exist or is outside of the plugin directory.', 'wc_pos' )
		);
	}
}
