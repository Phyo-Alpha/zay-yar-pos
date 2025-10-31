<?php

/**
 * Plugin Name: POS Default Date Range
 * Description: Sets the default date range to today for POS reports in WordPress admin
 * Version: 1.0.0
 * Author: Custom
 */

if (! defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

/**
 * Set default date range to today for POS admin reports
 *
 * @param array $data The localized data array.
 * @return array Modified data array with default date range.
 */
function pos_set_default_date_range_today($data)
{
    // Get today's date
    $today = date('Y-m-d');

    // Set default date range to today only
    $data['default_date_range'] = array(
        'start_date' => $today,
        'end_date'   => $today,
    );

    return $data;
}

/**
 * Enqueue custom JavaScript for admin reports page
 */
function pos_enqueue_admin_date_script()
{
    // Check if we're on the POS reports admin page
    $screen = get_current_screen();

    // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Only checking page parameter for script loading
    $page = isset($_GET['page']) ? sanitize_text_field(wp_unslash($_GET['page'])) : '';

    if ('wc-pos-reports' === $page || ($screen && strpos($screen->id, 'wc-pos-reports') !== false)) {
        wp_enqueue_script(
            'pos-admin-date-script',
            plugin_dir_url(__FILE__) . 'pos-admin-date-script.js',
            array(),
            '1.0.0',
            true
        );
    }
}

// Hook into the filter that modifies admin report localized data
add_filter('wkwcpos_modify_admin_report_localized_data', 'pos_set_default_date_range_today', 10, 1);

// Enqueue the JavaScript file on admin pages
add_action('admin_enqueue_scripts', 'pos_enqueue_admin_date_script', 20);
