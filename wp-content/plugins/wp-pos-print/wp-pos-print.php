<?php

/*
 * Plugin Name:       Woo Commerce POS Print
 * Description:       Add print functionality to orders.
 * Version:           1.10.3
 * Requires at least: 5.2
 * Requires PHP:      7.2
 * Author:            Edward
 * Requires Plugins:  woocommerce, woo-point-of-sale
 */

if (!class_exists('WOPOS_PRINT')) {
    class WOPOS_PRINT
    {
        public static function init()
        {
            // Register settings
            register_setting(
                'wporg_settings',
                'wporg_option_foo'
            );

            // Add admin menu
            add_action('admin_menu', array(__CLASS__, 'add_admin_menu'));

            // Enqueue scripts for frontend and admin
            add_action('wp_enqueue_scripts', array(__CLASS__, 'enqueue_scripts'));
            add_action('admin_enqueue_scripts', array(__CLASS__, 'enqueue_scripts'));
        }

        public static function add_admin_menu()
        {
            add_options_page(
                'WOO COMMERCE POS PRINT',
                'WOO COMMERCE POS PRINT',
                'manage_options',
                'woocommerce-pos-print',
                array(__CLASS__, 'render_settings_page')
            );
        }

        public static function render_settings_page()
        {
            echo '<div class="wrap">';
            echo '<h1>WOO COMMERCE POS PRINT</h1>';
            echo '<div class="notice notice-success">';
            echo '<p><strong>✅ Plugin is active!</strong> Print buttons will automatically appear on hold orders in the POS interface.</p>';
            echo '</div>';
            echo '<form method="post" action="options.php">';
            settings_fields('wporg_settings');
            do_settings_sections('wporg_settings');
            submit_button();
            echo '</form>';
            echo '</div>';
        }

        public static function enqueue_scripts()
        {
            // Only load on POS pages (check if URL contains /pos or if it's the POS route)
            $current_url = $_SERVER['REQUEST_URI'] ?? '';

            // Check if we're on a POS page
            if (strpos($current_url, '/pos') !== false || strpos($current_url, 'wc-pos') !== false) {
                wp_enqueue_script(
                    'wopos-hold-order-print',
                    plugin_dir_url(__FILE__) . 'assets/js/hold-order-print.js',
                    array(), // No dependencies
                    '1.0.0',
                    true // Load in footer
                );
            }
        }

        public static function get_foo()
        {
            return get_option('wporg_option_foo');
        }
    }
}

// Initialize the plugin on every page load
WOPOS_PRINT::init();

function wp_pos_print_activate()
{
    // Run any one-time activation tasks here if needed
}
register_activation_hook(__FILE__, 'wp_pos_print_activate');

function wp_pos_print_deactivate()
{
    delete_option('wporg_option_foo');
}
register_deactivation_hook(__FILE__, 'wp_pos_print_deactivate');
