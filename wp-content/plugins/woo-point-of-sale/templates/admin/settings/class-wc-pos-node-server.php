<?php
/**
 * Manage node server template class file.
 *
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\Server;

if ( ! class_exists( 'WC_Pos_Node_Server' ) ) {
	/**
	 * Manage node server template class.
	 */
	class WC_Pos_Node_Server {
		/**
		 * Node server helper class instance.
		 *
		 * @var object $server_helper Server helper class.
		 */
		private $server_helper = null;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->server_helper = Server\WC_Pos_Server_Helper::get_instance();
			$this->get_node_server_template();
		}

		/**
		 * Get node server template.
		 */
		public function get_node_server_template() {
			$settings_data                            = $this->server_helper->get_server_configuration();
			$ENV                                      = getenv();
			$env_data                                 = array(
				'port'        => array(
					'key'   => esc_html__( 'Node Port', 'wc_pos' ) . " <span style='color:red'>*</span>",
					'value' => isset( $ENV['POS_NODE_SERVER_PORT'] ) ? true : false,
				),
				'http'        => array(
					'key'   => esc_html__( 'HTTPS', 'wc_pos' ) . " <span style='color:red'>*</span>",
					'value' => isset( $ENV['POS_NODE_SERVER_HTTPS'] ) ? true : false,
				),
				'cert_key'    => array(
					'key'   => esc_html__( 'Certificate Key', 'wc_pos' ) . " <small style='color:red'>( required if https )</small>",
					'value' => isset( $ENV['POS_NODE_SERVER_CERT_KEY_FILE'] ) ? true : false,
				),
				'private_key' => array(
					'key'   => esc_html__( 'Private Key', 'wc_pos' ) . " <small style='color:red'>( required if https )</small>",
					'value' => isset( $ENV['POS_NODE_SERVER_PRIVATE_KEY_FILE'] ) ? true : false,
				),
				'api_url'     => array(
					'key'   => esc_html__( 'API URL', 'wc_pos' ) . " <span style='color:red'>*</span>",
					'value' => isset( $ENV['POS_NODE_API_URL'] ) ? true : false,
				),
				'site_url'    => array(
					'key'   => esc_html__( 'Site URL', 'wc_pos' ) . " <span style='color:red'>*</span>",
					'value' => isset( $ENV['POS_NODE_SITE_URL'] ) ? true : false,
				),
			);
			$env_data['addon_file_included']['key']   = esc_html__( 'Addons Server Added', 'wc_pos' );
			$env_data['addon_file_included']['value'] = isset( $ENV['POS_NODE_FILE_PATH'] ) ? true : false;

			if ( empty( $ENV['POS_NODE_FILE_PATH'] ) ) {
				$this->server_helper->set_module_files_in_env();
			}

			if ( $env_data['addon_file_included']['value'] ) {
				$env_data['addon_file_path_included']['key']   = esc_html__( 'Addons Server Paths Including', 'wc_pos' );
				$env_data['addon_file_path_included']['value'] = isset( $ENV['POS_NODE_FILE_PATH'] ) ? $ENV['POS_NODE_FILE_PATH'] : false;
			}
			$env_data = apply_filters( 'wc_pos_modify_env_data', $env_data );
			?>
				<div id="wrapper">
					<div id="dashboard_right_now" class="formcontainer pos pos-settings">
						<div class="wc-pos-wrapper">
							<div class="wc-pos-container">
								<?php settings_errors(); ?>
								<form method="post" action="options.php">
									<?php settings_fields( 'pos-node-server-settings-group' ); ?>
									<?php do_settings_sections( 'pos-node-server-settings-group' ); ?>
									<div class="wc-pos-form-block">
										<div class="wc-pos-form-block-header">
											<span><?php esc_html_e( 'Node Server Configuration', 'wc_pos' ); ?></span>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group">
												<?php
												wkwcpos_text_input(
													array(
														'id'   => '_pos_node_server_address',
														'type' => 'text',
														'value' => $settings_data['server_address'],
														'label' => esc_html__( 'Node Server ( Domain / IP ) Address*', 'wc_pos' ),
														'desc_tip' => true,
														'description' => esc_html__( 'Enter your domain/ip without http or www prefix.', 'wc_pos' ),
													)
												);
												?>
											</div>
											<div class="options_group">
												<?php
												wkwcpos_text_input(
													array(
														'id'   => '_pos_node_server_port',
														'type' => 'number',
														'value' => $settings_data['server_port'],
														'label' => esc_html__( 'Node Server PORT*', 'wc_pos' ),
														'desc_tip' => true,
														'description' => esc_html__( 'Node server will start on this port.', 'wc_pos' ),
													)
												);
												?>
											</div>
											<div class="options_group">
												<?php
												wkwcpos_select(
													array(
														'id'   => '_pos_node_server_https_status',
														'value' => $settings_data['server_https_status'],
														'label' => esc_html__( 'Server HTTPS status*', 'wc_pos' ),
														'options' => array(
															'disable' => esc_html__( 'Disable', 'wc_pos' ),
															'enable' => esc_html__( 'Enable', 'wc_pos' ),
														),
														'desc_tip' => true,
														'description' => esc_html__( 'If your site has ssl installed then enable it.', 'wc_pos' ),
													)
												);
												?>
											</div>
											<div class="options_group">
												<?php
												wkwcpos_text_input(
													array(
														'id'   => '_pos_node_server_timeout',
														'type' => 'number',
														'value' => $settings_data['server_timeout'],
														'label' => esc_html__( 'Node Server Timeout*', 'wc_pos' ),
														'desc_tip' => true,
														'description' => esc_html__( 'Node server retry timeout.', 'wc_pos' ),
														'min' => 0,
														'max' => 150000, // Max for 2.5 minutes.
														'custom_attributes' => array(
															'step=1',
														),
													)
												);
												?>
											</div>
											<?php if ( ! empty( $settings_data['server_address'] ) && ! empty( $settings_data['server_port'] ) ) : ?>
											<div class="options_group">
												<div class="wc-pos-form-field">
													<div class="wc-pos-input-label">
														<label for="_pos_node_server_https_status"><?php esc_html_e( 'Start/Stop Server', 'wc_pos' ); ?></label>
													</div>
													<div class="wc-pos-form-input-wrap wc-pos-flex-left-center">
														<svg id="wc-pos-node-server-icon" viewBox="0 0 32 32" width="32" height="32"><title/><path class="wc-pos-node-server-disconnected" d="M30,18a1,1,0,0,1-2,0A12,12,0,0,0,4,18a1,1,0,0,1-2,0,14,14,0,0,1,28,0ZM16,9a9,9,0,0,0-9,9,1,1,0,0,0,2,0,7,7,0,0,1,14,0,1,1,0,0,0,2,0A9,9,0,0,0,16,9Zm4,9a4,4,0,0,1-3,3.86V27a1,1,0,0,1-2,0V21.86A4,4,0,1,1,20,18Zm-2,0a2,2,0,1,0-2,2A2,2,0,0,0,18,18Z"/></svg>
														<button class="button button-primary" id="wc-pos-node-server-request" type="button"><?php esc_html_e( 'Start Server', 'wc_pos' ); ?></button>
													</div>
													<div id="wc-pos-node-server-error-message"></div>
												</div>
											</div>

											<?php endif; ?>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group wc-pos-full-width-input wc-pos-p-0"  >
												<blockquote class="wc-pos-env-variables">
													<div>
														<strong><?php echo esc_html__( 'Env Variables Require Keys Included:', 'wc_pos' ); ?></strong>
														<small>
															<?php esc_html_e( '(if any of key which is required is not checked kindly do some changes in settings and save again the server settings.)', 'wc_pos' ); ?>
														</small>
													</div>
													<div class="wcpos-env-variable-check">
														<?php
														foreach ( $env_data as $key => $env ) {
															?>
																<div class="wcpos-env-variable-block">
																	<span class="wcpos-env-variable-block-name">
																	<?php
																	echo wp_kses(
																		$env['key'],
																		array(
																			'span' => array(
																				'class' => '',
																				'id' => '',
																			),
																			'p'    => array(
																				'class' => '',
																				'id' => '',
																			),
																		)
																	);
																	?>
																	</span>
																	<div class="wcpos_env_value">
																	<?php
																	if ( ( 'addon_file_path_included' === $key ) ) {
																		foreach ( explode( ',', $env['value'] ) as $key => $value ) {
																			if ( file_exists( $value ) ) {
																				echo '<code>' . esc_html( $value ) . '</code>';
																			}
																		}
																	} elseif ( $env['value'] ) {
																			echo '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="green">
																				<path d="M9 19.4L3.6 14l1.4-1.4 4 4 8.6-8.6L19 9.4l-10 10z"/>
																			</svg>
																			';
																	} else {
																		echo '<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="red">
																				<path d="M18.3 5.71L12 12l6.3 6.29-1.42 1.42L12 13.41l-6.29 6.3L4.29 18.3 10.59 12 4.29 5.71 5.71 4.29 12 10.59l6.29-6.3z"/>
																			</svg>
																			';
																	}
																	?>
																	</div>
																</div>
																<?php
														}
														?>
													</div>
												</blockquote>
											</div>
										</div>
									</div>
									<div class="wc-pos-form-block">
										<div class="wc-pos-form-block-header">
											<span><?php esc_html_e( 'Node Server SSL Keys ( If Https )', 'wc_pos' ); ?></span>
										</div>
										<div class="wc-pos-form-block-body">
											<div class="options_group  wc-pos-full-width-input">
												<?php
													wkwcpos_textarea_input(
														array(
															'id'   => '_pos_node_server_ssl_cert_key',
															'value' => $settings_data['server_ssl_cert_key'],
															'label' => esc_html__( 'SSL Certificate Keys', 'wc_pos' ),
															'desc_tip' => true,
															'cols' => 50,
															'rows' => 10,
															'description' => esc_html__( 'SSL cert keys.', 'wc_pos' ),
														)
													);
												?>
											</div>
											<div class="options_group wc-pos-full-width-input">
												<?php
												wkwcpos_textarea_input(
													array(
														'id'   => '_pos_node_server_ssl_private_key',
														'value' => $settings_data['server_ssl_private_key'],
														'label' => esc_html__( 'SSL Private keys', 'wc_pos' ),
														'desc_tip' => true,
														'cols' => 50,
														'rows' => 10,
														'description' => esc_html__( 'SSL private keys.', 'wc_pos' ),
													)
												);
												?>
											</div>
										</div>
									</div>
									<div class="wc-pos-form-block-footer">
										<button type="submit" class="button-primary "><?php esc_html_e( 'Save Configuration', 'wc_pos' ); ?></button>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			<?php
		}
	}
}
