<?php
/**
 * Close drawer plain template.
 *
 * @package WooCommerce Point of Sale
 * @version 6.0.0
 */

defined( 'ABSPATH' ) || exit();

if ( ! function_exists( 'get_close_drawer_plain_details' ) ) {
	/**
	 * Generate the plain text content for the drawer closing details.
	 *
	 * This function creates a plain text format of the drawer details, which includes
	 * information such as order details, transaction amounts, and closing remarks.
	 * This plain text content can be used in email notifications or logs.
	 *
	 * @param array $data Array of data related to the closed drawer.
	 *                    Expected keys: 'sender_email', 'order_id', 'order_name',
	 *                    'card_amount', 'cash_amount', 'opening_amount',
	 *                    'closing_amount', 'date', 'remark'.
	 *
	 * @return string Filtered plain text content displaying the drawer details.
	 */
	function get_close_drawer_plain_details( $data ) {
		// Retrieve the user information based on the sender's email.
		$user = get_user_by( 'email', $data['sender_email'] );

		// Initialize the body content for the plain text email.
		$body_content  = '';
		$body_content .= "\n\n";

		// Add Outlet ID to the content.
		$body_content .= esc_html__( 'Outlet ID', 'wc_pos' ) . ' : ' . ( ! empty( $data['outlet_id'] ) ? $data['outlet_id'] : '' );
		$body_content .= "\n\n";

		// Add Outlet Name to the content.
		$body_content .= esc_html__( 'Outlet Name', 'wc_pos' ) . ' : ' . ( ! empty( $data['outlet_name'] ) ? $data['outlet_name'] : '' );
		$body_content .= "\n\n";

		// Add Drawer Closed via (User Email) to the content.
		$body_content .= esc_html__( 'Drawer Closed via', 'wc_pos' ) . ' : ' . ( ! empty( $user->data->user_email ) ? $user->data->user_email : '' );
		$body_content .= "\n\n";

		// Add Card Amount to the content.
		$body_content .= esc_html__( 'Card Amount', 'wc_pos' ) . ' : ' . ( ! empty( $data['card_amount'] ) ? $data['card_amount'] : 0 );
		$body_content .= "\n\n";

		// Add Cash Amount to the content.
		$body_content .= esc_html__( 'Cash Amount', 'wc_pos' ) . ' : ' . ( ! empty( $data['cash_amount'] ) ? $data['cash_amount'] : 0 );
		$body_content .= "\n\n";

		// Add Opening Amount to the content.
		$body_content .= esc_html__( 'Opening Amount', 'wc_pos' ) . ' : ' . ( ! empty( $data['opening_amount'] ) ? $data['opening_amount'] : 0 );
		$body_content .= "\n\n";

		// Add Closing Amount to the content.
		$body_content .= esc_html__( 'Closing Amount', 'wc_pos' ) . ' : ' . ( ! empty( $data['closing_amount'] ) ? $data['closing_amount'] : 0 );
		$body_content .= "\n\n";

		// Add Close Date to the content.
		$body_content .= esc_html__( 'Close Date', 'wc_pos' ) . ' : ' . ( ! empty( $data['date'] ) ? $data['date'] : '' );
		$body_content .= "\n\n";

		// Add Remark to the content.
		$body_content .= esc_html__( 'Remark', 'wc_pos' ) . ' : ' . ( ! empty( $data['remark'] ) ? $data['remark'] : '-' );
		$body_content .= "\n\n";

		return apply_filters( 'wkwcpos_modify_drawer_plain_details', $body_content, $data );
	}
}


$main_content = $email->get_option( 'content' );

$admin = get_user_by( 'email', $data['admin_email'] );

$main_content = apply_filters( 'wkwcpos_modify_main_content', str_replace( array( '{admin_username}', '{outlet_name}', '{date}', '{drawer_details}', '{site_name}' ), array( $admin->data->user_nicename, $data['outlet_name'], $data['date'], get_close_drawer_plain_details( $data ), get_bloginfo( 'name' ) ), $main_content ), $data );

$additional_content = str_replace( array( '{date}', '{additional_content}' ), array( esc_html( '16-08-2024' ), 'addi' ), $additional_content );

echo '= ' . esc_html( wp_strip_all_tags( $email_heading ) ) . " =\n\n";

echo esc_html( wordwrap( wp_strip_all_tags( $main_content ) ) ) . "\n\n";

echo esc_html( wordwrap( wp_strip_all_tags( $additional_content ) ) ) . "\n\n";

echo esc_html( wp_strip_all_tags( apply_filters( 'wkwcpos_email_footer_text', get_option( 'woocommerce_email_footer_text' ) ) ) );
