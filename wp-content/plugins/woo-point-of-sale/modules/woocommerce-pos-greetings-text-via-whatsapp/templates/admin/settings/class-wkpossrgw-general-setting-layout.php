<?php
/**
 * General settings template.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */
namespace POSADDONSRGW\Templates\Admin\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Wkpossrgw_General_Setting_Layout' ) ) {
	/**
	 * General settings template class.
	 */
	class Wkpossrgw_General_Setting_Layout {
		/**
		 * Constructor
		 */
		public function __construct() {
			$this->wkpossrgw_get_general_settings_template();
		}

		/**
		 * General settings template
		 *
		 * @return void
		 */
		public function wkpossrgw_get_general_settings_template() {
			$order_receipt_to_client      = get_option( 'wkpossrgw_order_receipt_to_client' );
			$whatsapp_message_to_client   = get_option( 'wkpossrgw_whatsapp_message_to_client' );
			$auto_order_receipt_to_client = get_option( 'wkpossrgw_auto_order_receipt_to_client' );
			$message_to_multiple_client   = get_option( 'wkpossrgw_message_to_multiple_client' );
			?>
			<div class="wc-pos-form-block">
				<div class="wc-pos-form-block-header">
					<span><?php esc_html_e( 'WhatsApp Greetings', 'wk-pos-srgw' ); ?></span>
				</div>
				<div class="wc-pos-form-block-body">
					<div class="options_group">
						<?php
							wkwcpos_select(
								array(
									'id'          => 'wkpossrgw_whatsapp_message_to_client',
									'value'       => $whatsapp_message_to_client,
									'label'       => esc_html__( 'Send Whatsapp message to client', 'wk-pos-srgw' ),
									'options'     => array(
										'disable' => esc_html__( 'Disable', 'wk-pos-srgw' ),
										'enable'  => esc_html__( 'Enable', 'wk-pos-srgw' ),
									),
									'desc_tip'    => true,
									'description' => esc_html__( 'If you enable this feature, then send order receipt button will appear on each order in POS.', 'wk-pos-srgw' ),
								)
							);
						?>
					</div>
					<div class="options_group">
						<?php
							wkwcpos_select(
								array(
									'id'          => 'wkpossrgw_order_receipt_to_client',
									'value'       => $order_receipt_to_client,
									'label'       => esc_html__( 'Send Order receipt to client', 'wk-pos-srgw' ),
									'options'     => array(
										'disable' => esc_html__( 'Disable', 'wk-pos-srgw' ),
										'enable'  => esc_html__( 'Enable', 'wk-pos-srgw' ),
									),
									'desc_tip'    => true,
									'description' => esc_html__( 'If you enable this feature, then you can send message to client in POS customers section.', 'wk-pos-srgw' ),
								)
							);
						?>
					</div>
					<div class="options_group">
						<?php
							wkwcpos_select(
								array(
									'id'          => 'wkpossrgw_auto_order_receipt_to_client',
									'value'       => $auto_order_receipt_to_client,
									'label'       => esc_html__( 'Send Automatic Order receipt to client', 'wk-pos-srgw' ),
									'options'     => array(
										'disable' => esc_html__( 'Disable', 'wk-pos-srgw' ),
										'enable'  => esc_html__( 'Enable', 'wk-pos-srgw' ),
									),
									'desc_tip'    => true,
									'description' => esc_html__( 'If you enable this feature, then order receipt will automatically send to client.', 'wk-pos-srgw' ),
								)
							);
						?>
					</div>
					<div class="options_group">
						<?php
							wkwcpos_select(
								array(
									'id'          => 'wkpossrgw_message_to_multiple_client',
									'value'       => $message_to_multiple_client,
									'label'       => esc_html__( 'Send message to multiple clients', 'wk-pos-srgw' ),
									'options'     => array(
										'disable' => esc_html__( 'Disable', 'wk-pos-srgw' ),
										'enable'  => esc_html__( 'Enable', 'wk-pos-srgw' ),
									),
									'desc_tip'    => true,
									'description' => esc_html__( 'If you enable this feature, then you can send message to multiple clients.', 'wk-pos-srgw' ),
								)
							);
						?>
					</div>
				</div>
			</div>
			<?php
		}
	}
}
