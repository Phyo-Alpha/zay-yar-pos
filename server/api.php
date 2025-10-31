<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../wp-load.php';

global $wpdb;

if (isset($_GET['action'])) {
    $action = $_GET['action'];

    if ($action == 'get_me') {
        // Get current logged-in user directly (no HTTP request needed!)
        $current_user = wp_get_current_user();

        if ($current_user->ID !== 0) {
            // User is logged in
            echo json_encode([
                'success' => true,
                'name' => $current_user->display_name,
                'user_login' => $current_user->user_login,
                'user_email' => $current_user->user_email,
                'user_id' => $current_user->ID,
                'roles' => $current_user->roles,
                'first_name' => $current_user->first_name,
                'last_name' => $current_user->last_name
            ]);
        } else {
            // User not logged in
            echo json_encode([
                'success' => false,
                'error' => 'User not logged in',
                'name' => 'N/A'
            ]);
        }
        exit;
    }

    if ($action == 'get_hold_cart') {
        $current_user = wp_get_current_user();

        // Use prepare() to safely insert the user ID
        $query = $wpdb->prepare(
            "SELECT * FROM {$wpdb->prefix}woocommerce_pos_hold_carts WHERE cashier_id = %d",
            $current_user->ID
        );

        $hold_cart = $wpdb->get_results($query);

        echo json_encode(['success' => true, 'hold_cart' => $hold_cart]);
        exit;
    }
}
