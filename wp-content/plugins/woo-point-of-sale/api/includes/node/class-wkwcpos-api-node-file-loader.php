<?php
/**
 * POS API Node File Loader.
 *
 * @since 5.3.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Api\Includes\Node;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WKWCPOS_API_Node_File_Loader' ) ) {
	/**
	 * Node file loader api class.
	 */
	class WKWCPOS_API_Node_File_Loader {
		/**
		 * Base Name
		 *
		 * @var string $base the route base
		 */
		public $base = 'get-node-files';

		/**
		 * Namespace Name
		 *
		 * @var string $namespace the route namespace
		 */
		public $namespace = 'pos/v1';

		/**
		 * Get node files to load.
		 */
		public function get_node_file_to_load() {

			$file_info = get_option( '_wkwcpos_node_executable_files_info', array() );
			$file_info = maybe_unserialize( $file_info );
			return array(
				'error' => false,
				'files' => $file_info,
			);
		}
	}
}
