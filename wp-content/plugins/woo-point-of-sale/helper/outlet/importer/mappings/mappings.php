<?php
/**
 * Load up extra automatic mappings for the CSV importer.
 *
 * @package WooCommerce\Admin\Importers
 */

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

require __DIR__ . '/default.php';
require __DIR__ . '/generic.php';
require __DIR__ . '/shopify.php';
require __DIR__ . '/wordpress.php';
