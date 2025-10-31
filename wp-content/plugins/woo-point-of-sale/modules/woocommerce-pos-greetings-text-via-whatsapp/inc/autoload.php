<?php
/**
 * Dynamically loads classes.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

defined( 'ABSPATH' ) || exit;

spl_autoload_register( 'wkpossrgw_namespace_class_autoload' );

/**
 * Autoload callback.
 *
 * @param string $class_name The name of the class to load.
 * @return void
 */
function wkpossrgw_namespace_class_autoload( $class_name ) {
	if ( strpos( $class_name, 'POSADDONSRGW' ) === false ) {
		return;
	}

	$file_parts = explode( '\\', $class_name );
	$namespace  = '';
	$file_name  = '';
	$base_dir   = dirname( __DIR__ );

	for ( $i = count( $file_parts ) - 1; $i > 0; $i-- ) {
		$current = str_ireplace( '_', '-', strtolower( $file_parts[ $i ] ) );
		$current = sanitize_file_name( $current );

		if ( $i === count( $file_parts ) - 1 ) {
			if ( stripos( $file_parts[ $i ], 'interface' ) !== false ) {
				$interface_parts = explode( '_', $file_parts[ $i ] );
				array_pop( $interface_parts );
				$interface_name = sanitize_file_name( strtolower( implode( '-', $interface_parts ) ) );
				$file_name      = "interface-{$interface_name}.php";
			} else {
				$file_name = "class-{$current}.php";
			}
		} else {
			$namespace = '/' . $current . $namespace;
		}
	}

	$full_path = $base_dir . $namespace . '/' . $file_name;
	$real_path = realpath( $full_path );

	// Prevent directory traversal or loading unintended files.
	if ( $real_path && strpos( $real_path, $base_dir ) === 0 && is_file( $real_path ) ) {
		require_once $real_path;
	} else {
		wp_die(
			sprintf(
				esc_html__( 'The file attempting to be loaded at %s does not exist or is not secure.', 'wk-pos-srgw' ),
				esc_html( $full_path )
			)
		);
	}
}
