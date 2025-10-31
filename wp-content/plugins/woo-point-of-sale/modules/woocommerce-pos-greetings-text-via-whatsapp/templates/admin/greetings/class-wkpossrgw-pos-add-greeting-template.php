<?php
/**
 * Greeting add template.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

namespace POSADDONSRGW\Templates\Admin\Greetings;

use POSADDONSRGW\Helper\Greeting;


/**
*
* This file handles addition of new pos user.
*/

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'Wkpossrgw_Pos_Add_Greeting_Template' ) ) {

	/**
	 * Greeting Add template.
	 */
	class Wkpossrgw_Pos_Add_Greeting_Template {
		/**
		 * Constructor.
		 */
		public function __construct() {

			$this->verify_nonce();

			$this->wkpossrgw_get_add_greeting_template();
		}

		/**
		 * Add greeting template
		 *
		 * @return void
		 */
		public function wkpossrgw_get_add_greeting_template() {
			if ( isset( $_POST['wkpossrgw_greetings_nonce_field'] ) ) {
				if ( ! wp_verify_nonce( sanitize_text_field( $_POST['wkpossrgw_greetings_nonce_field'] ), 'wkpossrgw_greetings_action' ) ) {
					return;
				}
			}

			$status_list = array(

				'enable'  => esc_html__( 'Enable Greeting', 'wk-pos-srgw' ),
				'disable' => esc_html__( 'Disable Greeting', 'wk-pos-srgw' ),

			);

			$args = array(
				'tinymce'          => array(
					'toolbar1' => 'bold,italic,strikethrough,wk_monospace,undo,redo,linebreak',
				),
				'default_editor'   => 'TinyMCE',
				'drag_drop_upload' => false,
				'textarea_rows'    => 8,
				'media_buttons'    => false,
				'quicktags'        => array(
					'buttons' => 'wkpossrgw_bold,wkpossrgw_italicise,wkpossrgw_strikethrough,wkpossrgw_monospace,wkpossrgw_linebreak',
				),
			);

			$wkpossrgw_greeting_heading = '';
			$wkpossrgw_greeting_content = '';

			$wkpossrgw_greeting_status = 'disable';

			if ( ! empty( $_GET['greeting_id'] ) && isset( $_GET['action'] ) && 'edit' === $_GET['action'] ) {
				$wkpossrgw_query = new Greeting\Wkpossrgw_Pos_Greeting_Queries( sanitize_text_field( $_GET['greeting_id'] ) );

				$greeting = $wkpossrgw_query->wkpossrgw_get_greeting();

				$wkpossrgw_greeting_heading = $greeting->template_heading;

				$wkpossrgw_greeting_content = html_entity_decode(
					$greeting->template_content,
					ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML401,
					'UTF-8'
				);

				$wkpossrgw_greeting_status = $greeting->template_status;
			}

			?>

			<div class="wrap">

				<h2 class="hndle ui-sortable-handle">
					<span><?php esc_html_e( 'Add POS Greeting Template', 'wk-pos-srgw' ); ?></span>
					<a href="<?php echo esc_url( admin_url() . 'admin.php?page=wkpossrgw-greeting-templates' ); ?>" class="page-title-action"><?php esc_html_e( 'Back', 'wk-pos-srgw' ); ?>
					</a>
				</h2>

				<div id="wrapper">

					<div id="dashboard_right_now" class="formcontainer pos pos-settings">

						<form action="" method="post">

							<?php wp_nonce_field( 'wkpossrgw_greetings_action', 'wkpossrgw_greetings_nonce_field' ); ?>
							<table class="form-table">
								<tr>
									<th>
										<label for="wkpossrgw_greeting_heading">
										<?php
										esc_html_e( 'WhatsApp Greeting Heading', 'wk-pos-srgw' );
										echo wc_help_tip( esc_html__( 'Kindly Provide heading for Greeting', 'wk-pos-srgw' ), true );
										?>
										</label>
									</th>
									<td>
										<input type="text" class="regular-text" name="wkpossrgw_greeting_heading" id="wkpossrgw_greeting_heading" value="<?php echo esc_attr( $wkpossrgw_greeting_heading ); ?>" placeholder="<?php echo esc_attr( esc_html__( 'WhatsApp Greeting Heading', 'wk-pos-srgw' ) ); ?>">
									</td>
								</tr>
								<tr>
									<th>
										<label for="wkpossrgw_greeting_content">
										<?php
										esc_html_e( 'WhatsApp Greeting Content', 'wk-pos-srgw' );
										echo wc_help_tip( esc_html__( 'Kindly Provide Content for Greeting', 'wk-pos-srgw' ), true );
										?>
										</label>
									</th>
									<td>
										<?php wp_editor( $wkpossrgw_greeting_content, 'wkpossrgw_greeting_content', $args ); ?>
									</td>
								</tr>
								<tr>
									<th>
										<label for="wkpossrgw_greeting_status"><?php esc_html_e( 'Greeting Status', 'wk-pos-srgw' ); ?></label>
									</th>
									<td>
										<select name="wkpossrgw_greeting_status" id="wkpossrgw_greeting_status" class="regular-text">

										<option value="disable" <?php selected( $wkpossrgw_greeting_status, 'disable' ); ?>>	<?php esc_html_e( 'Disable', 'wk-pos-srgw' ); ?></option>
										<option value="enable"  <?php selected( $wkpossrgw_greeting_status, 'enable' ); ?>>	<?php esc_html_e( 'Enable', 'wk-pos-srgw' ); ?></option>
										</select>
									</td>
								</tr>
							<?php do_action( 'wkpossrgw_after_greeting_form' ); ?>
							</table>

							<div class="submitter">

								<?php

								if ( isset( $_GET['greeting_id'] ) && ! empty( $_GET['greeting_id'] ) ) :
									?>

								<input type="hidden" name="_greeting_id" value="<?php echo esc_attr( sanitize_text_field( $_GET['greeting_id'] ) ); ?>">

								<button type="submit" name="update-greeting" class="button button-primary"><?php esc_html_e( 'Update Greetings Template', 'wk-pos-srgw' ); ?></button>

								<?php else : ?>
								<button type="submit" name="save-greeting" class="button button-primary"><?php esc_html_e( 'Save Greetings Template', 'wk-pos-srgw' ); ?></button>

								<?php endif; ?>

						</div>

					</form>

				</div>
				</div>

			</div>
			<?php
		}

		/**
		 * Verify nonce
		 *
		 * @return mixed
		 */
		public function verify_nonce() {

			if ( isset( $_POST['save-greeting'] ) || isset( $_POST['update-greeting'] ) ) {
				if ( ! isset( $_POST['wkpossrgw_greetings_nonce_field'] ) || ! wp_verify_nonce( sanitize_text_field( $_POST['wkpossrgw_greetings_nonce_field'] ), 'wkpossrgw_greetings_action' ) ) {
					print esc_html__( 'Sorry, your nonce did not verify.', 'wk-pos-srgw' );
					exit;
				} else {
					do_action( 'wkpossrgw_manage_greetings', $_POST );
				}
			}
		}
	}

}
