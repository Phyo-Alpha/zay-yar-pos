<?php
/**
 * Api configuration template.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */
namespace POSADDONSRGW\Templates\Admin\Settings;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Wkpossrgw_Api_Config_Layout' ) ) {
	/**
	 * Api configuration template class.
	 */
	class Wkpossrgw_Api_Config_Layout {
		/**
		 * Constructor
		 */
		public function __construct() {
			$this->wkpossrgw_get_api_config_template();
		}

		/**
		 * Api configuration template
		 *
		 * @return void
		 */
		public function wkpossrgw_get_api_config_template() {
			$twilio_no          = get_option( 'wkpossrgw_twilio_whatsapp_number' );
			$twilio_account_sid = get_option( 'wkpossrgw_twilio_account_sid' );
			$twilio_auth_token  = get_option( 'wkpossrgw_twilio_auth_token' );
			?>
			<div class="wrap">
				<?php settings_errors(); ?>
				<form action="options.php" method="POST">
					<?php settings_fields( 'wkpossrgw-twillio-api-config-group' ); ?>
					<table class="form-table">
						<tr>
							<th>
								<label for="wcgw-twilio-whatsapp-no"><?php esc_html_e( 'Twilio WhatsApp Number', 'wk-pos-srgw' ); ?></label>
							</th>
							<td>
								<input type="text" name="wkpossrgw_twilio_whatsapp_number" id="wcgw-twilio-whatsapp-no" value="<?php echo esc_attr( $twilio_no ); ?>" class="regular-text" />
								<p class="description">
								<?php
								/* translators: %1$s twilio link open, %2$s link close */
								printf( esc_html__( 'You can get your Twilio account number from your %1$stwilio console%2$s.', 'wk-pos-srgw' ), '<a href="' . esc_url( 'https://www.twilio.com/console' ) . '">', '</a>' );
								?>
								</p>
							</td>
						</tr>
						<tr>
							<th>
								<label for="wcgw-twilio-account-sid"><?php esc_html_e( 'Twilio Account SID', 'wk-pos-srgw' ); ?></label>
							</th>
							<td>
								<input type="password" name="wkpossrgw_twilio_account_sid" id="wcgw-twilio-account-sid" class="regular-text" value="<?php echo esc_attr( $twilio_account_sid ); ?>" />
								<p class="description">
								<?php
								/* translators: %1$s twilio link open, %2$s link close */
								printf( esc_html__( 'You can get your Twilio account SID from your %1$stwilio console%2$s.', 'wk-pos-srgw' ), '<a href="' . esc_url( 'https://www.twilio.com/console' ) . '">', '</a>' );
								?>
								</p>
							</td>
						</tr>
						<tr>
							<th>
								<label for="wcgw-twilio-auth-token"><?php esc_html_e( 'Twilio Auth Token', 'wk-pos-srgw' ); ?></label>
							</th>
							<td>
								<input type="password" name="wkpossrgw_twilio_auth_token" id="wcgw-twilio-auth-token" class="regular-text" value="<?php echo esc_attr( $twilio_auth_token ); ?>" />
								<p class="description">
								<?php
								/* translators: %1$s twilio link open, %2$s link close */
								printf( esc_html__( 'You can get your Twilio Auth Token from your %1$stwilio console%2$s.', 'wk-pos-srgw' ), '<a href="' . esc_url( 'https://www.twilio.com/console' ) . '">', '</a>' );
								?>
								</p>
							</td>
						</tr>
					</table>
					<?php submit_button( esc_html__( 'Save Changes', 'wk-pos-srgw' ) ); ?>
				</form>
			</div>
			<?php
		}
	}
}
