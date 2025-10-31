<?php
/**
 * Drawer HTML template..
 *
 * @package WooCommerce Point of Sale
 * @version 6.0.0
 */

defined( 'ABSPATH' ) || exit();

if ( ! function_exists( 'get_close_drawer_html_details' ) ) {
	/**
	 * Generate the HTML content for the drawer closing details.
	 *
	 * This function generates an HTML table that includes the details of a closed drawer,
	 * such as outlet information, transaction amounts, and closing remarks. The HTML content
	 * can be used in emails or other notifications.
	 *
	 * @param array $data Array of data related to the closed drawer.
	 *                    Expected keys: 'sender_email', 'outlet_id', 'outlet_name',
	 *                    'card_amount', 'cash_amount', 'opening_amount', 'closing_amount',
	 *                    'date', 'remark'.
	 *
	 * @return string Filtered HTML content displaying the drawer details.
	 */
	function get_close_drawer_html_details( $data ) {
		// Retrieve the user information based on the sender's email.
		$user         = get_user_by( 'email', $data['sender_email'] );
		$currency_arg = apply_filters(
			'wkwcpos_update_currency_format',
			array(
				'currency' => get_option( 'woocommerce_currency' ),
			),
			(int) $data['outlet_id']
		);
		// Start generating the HTML content for the drawer details.
		$body_content = '<div>
			<table class="td" cellspacing="0" cellpadding="6" style="width: 100%; font-family:`Helvetica Neue`, Helvetica, Roboto, Arial, sans-serif;" border="1">
				<tbody>
					<tr>
						<!-- Outlet ID -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Outlet ID', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['outlet_id'] ) ? $data['outlet_id'] : '' ) . '</td>
					</tr>
					<tr>
						<!-- Outlet Name -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Outlet Name', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['outlet_name'] ) ? $data['outlet_name'] : '' ) . '</td>
					</tr>
					<tr>
						<!-- Drawer Closed via (Email) -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Drawer Closed via', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $user->data->user_email ) ? $user->data->user_email : '' ) . '</td>
					</tr>
					<tr>
						<!-- Card Amount -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Card Amount', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['card_amount'] ) ? wc_price( $data['card_amount'], $currency_arg ) : wc_price( 0, $currency_arg ) ) . '</td>
					</tr>
					<tr>
						<!-- Cash Amount -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Cash Amount', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['cash_amount'] ) ? wc_price( $data['cash_amount'], $currency_arg ) : wc_price( 0, $currency_arg ) ) . '</td>
					</tr>
					<tr>
						<!-- Opening Amount -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Opening Amount', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['opening_amount'] ) ? wc_price( $data['opening_amount'], $currency_arg ) : wc_price( 0, $currency_arg ) ) . '</td>
					</tr>
					<tr>
						<!-- Closing Amount -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Closing Amount', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['closing_amount'] ) ? wc_price( $data['closing_amount'], $currency_arg ) : wc_price( 0, $currency_arg ) ) . '</td>
					</tr>
					<tr>
						<!-- Close Date -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Close Date', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['date'] ) ? $data['date'] : '' ) . '</td>
					</tr>
					<tr>
						<!-- Remark -->
						<th class="td" scope="col" style="text-align:center;">' . esc_html__( 'Remark', 'wc_pos' ) . '</th>
						<td class="td" scope="col" style="text-align:center;">' . ( ! empty( $data['remark'] ) ? $data['remark'] : '-' ) . '</td>
					</tr>
				</tbody>
			</table>
		</div>';

		return apply_filters( 'wkwcpos_modify_drawer_details', $body_content, $data );
	}
}

do_action( 'woocommerce_email_header', $email_heading, $email );

$main_content = $email->get_option( 'content' );

$admin = get_user_by( 'email', $data['admin_email'] );

$main_content = apply_filters( 'wkwcpos_modify_main_content', str_replace( array( '{admin_username}', '{outlet_name}', '{date}', '{drawer_details}', '{site_name}' ), array( $admin->data->user_nicename, $data['outlet_name'], $data['date'], get_close_drawer_html_details( $data ), get_bloginfo( 'name' ) ), $main_content ), $data );

$additional_content = str_replace( array( '{date}' ), array( esc_html( $data['date'] ) ), $additional_content );

?>
	<div style="margin-bottom: 40px;">
		<p>
			<pre>
				<?php
					echo wp_kses_post( wordwrap( $main_content ) );
				?>
			</pre>
		</p>
		<p>
			<pre>
				<?php
					echo wp_kses_post( wordwrap( $additional_content ) );
				?>
			</pre>
		</p>
	</div>
<?php

do_action( 'woocommerce_email_footer', $email );
