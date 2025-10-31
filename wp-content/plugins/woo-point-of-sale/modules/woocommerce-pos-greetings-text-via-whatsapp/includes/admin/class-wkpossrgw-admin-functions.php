<?php
/**
 * Admin functions handler
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */

namespace POSADDONSRGW\Includes\Admin;

use POSADDONSRGW\Inc\Wkpossrgw_Errors;

use POSADDONSRGW\Helper\Greeting;

use POSADDONSRGW\Templates\Admin\Greetings;

use POSADDONSRGW\Templates\Admin\Settings;

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'Wkpossrgw_Admin_Functions' ) ) {
	/**
	 * Admin function class.
	 */
	class Wkpossrgw_Admin_Functions {
		/**
		 * Constructor.
		 */
		public function __construct() {
		}

		/**
		 * Registers plugin settings for WhatsApp integration with POS orders.
		 *
		 * @param string $key The settings group key used to group the registered settings.
		 */
		public function wkpossrgw_register_settings( $key ) {
			register_setting( $key, 'wkpossrgw_order_receipt_to_client' );
			register_setting( $key, 'wkpossrgw_whatsapp_message_to_client' );
			register_setting( $key, 'wkpossrgw_auto_order_receipt_to_client' );
			register_setting( $key, 'wkpossrgw_message_to_multiple_client' );
		}

		/**
		 * Registers Twilio API settings for WhatsApp integration.
		 *
		 * This includes the Twilio WhatsApp number, Account SID, and Auth Token
		 * used for sending messages via the Twilio API.
		 */
		public function wkpossrgw_register_api_keys_settings() {
			register_setting( 'wkpossrgw-twillio-api-config-group', 'wkpossrgw_twilio_whatsapp_number' );
			register_setting( 'wkpossrgw-twillio-api-config-group', 'wkpossrgw_twilio_account_sid' );
			register_setting( 'wkpossrgw-twillio-api-config-group', 'wkpossrgw_twilio_auth_token' );
		}

		/**
		 * Enqueue scripts and styles for admin.
		 *
		 * @return void
		 */
		public function wkpossrgw_admin_enqueue_script() {

			wp_enqueue_script( 'wkpossrgw-admin-editor', POSADDONSRGW_PLUGIN_URL . 'assets/js/editor.js', array( 'jquery', 'quicktags', 'wp-editor' ), POSADDONSRGW_SCRIPT_VERSION, false );

			wp_enqueue_style( 'wkpossrgw-admin-style', POSADDONSRGW_PLUGIN_URL . 'assets/css/admin-style.css', array(), POSADDONSRGW_SCRIPT_VERSION );

			$ajax_obj = array(
				'api_admin_ajax'      => admin_url( 'admin-ajax.php' ),
				'pos_addon_api_nonce' => wp_create_nonce( 'wkaddon-nonce' ),
			);

			wp_localize_script( 'wk-pos-addon-admin', 'wk_pos_addon_script', apply_filters( 'wkpossrgw_admin_script_localize', $ajax_obj ) );
		}

		/**
		 * Register button
		 *
		 * @param array $buttons register buttons array.
		 * @return array
		 */
		public function wkpossrgw_plugin_register_buttons( $buttons ) {

			$buttons[] = 'wk_monospace';

			return $buttons;
		}

		/**
		 * Register plufin
		 *
		 * @param array $plugin_array registered plugin array.
		 * @return array
		 */
		public function wkpossrgw_plugin_register_plugin( $plugin_array ) {

			$plugin_array['wk_monospace'] = POSADDONSRGW_PLUGIN_URL . 'assets/js/editor.js';

			return $plugin_array;
		}

		/**
		 * Validate data
		 *
		 * @param array $settings settings array.
		 * @return array
		 */
		public function wkpossrgw_modify_valid_children( $settings ) {

			$settings['valid_children'] = '+a[div|p|ul|ol|li|h1|h2|h3|h4|h5|h5|h6|tt]';

			return $settings;
		}

		/**
		 * Add screen ids
		 *
		 * @param array $screen_id screen ids array.
		 * @return array
		 */
		public function wkpossrgw_add_screen_ids( $screen_id ) {
			array_push( $screen_id, 'toplevel_page_wkpossrgw-greeting-templates', 'wkpossrgw-greeting-templates_page_wkpossrgw-greeting-setting' );

			return $screen_id;
		}

		/**
		 * Creates the admin menu for the WhatsApp Greeting module.
		 *
		 * This function checks for the presence of a unique key ('whatsapp_greeting')
		 * in the list of admin menu slugs and creates a menu item if it exists.
		 */
		public function wkpossrgw_create_admin_menu() {
			$menues_list = apply_filters( 'wk_modules_admin_page_slugs', array() );
			// here is my UNIQUE KEY in $menues_list check.
			if ( ! empty( $menues_list['whatsapp_greeting'] ) ) {
				// here is my UNIQUE KEY in $menues_list.
				wkwc_create_menu( $menues_list['whatsapp_greeting'], $this );
			}
		}

		/**
		 * Adds the WhatsApp Greetings submenu to the POS system admin menu.
		 *
		 * This function appends a new menu configuration under a unique key ('whatsapp_greeting')
		 * to the provided menu array, allowing the WhatsApp Greetings page to appear in the admin.
		 *
		 * @param array $arr The existing admin menu array to which the new item will be added.
		 * @return array The modified admin menu array with the WhatsApp Greetings submenu.
		 */
		public function wkpossrgw_admin_menu_action( $arr ) {
			$capability = apply_filters( 'wkpossrgw_modify_menu_capabilities', 'manage_woocommerce' );
			// here is my UNIQUE KEY in array.
			$arr['whatsapp_greeting'] = array(
				array(
					'parent_slug'            => 'pos-system',
					'page_title'             => esc_html__( 'WhatsApp Greetings', 'wk-pos-srgw' ),
					'menu_title'             => esc_html__( 'WhatsApp Greetings', 'wk-pos-srgw' ),
					'capablity'              => $capability,
					'menu_slug'              => 'wkpossrgw-greeting-templates',
					'callback'               => 'wkpossrgw_greeting_templates',
					'position'               => 7,
					'custom_page'            => '',   // for showing license ui on custom page.
					'screen_option'          => true,  // if this menu contains screen option.
					'screen_option_callback' => 'wkpossrgw_screen_option', // Screen option callback function.
				),
			);
			return $arr;
		}

		/**
		 * Display the conditional template
		 *
		 * @return void
		 */
		public function wkpossrgw_greeting_templates() {
			$action = filter_input( INPUT_GET, 'action', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( isset( $action ) && ( 'add' === $action || 'edit' === $action ) ) {
				new Greetings\Wkpossrgw_Pos_Add_Greeting_Template();
			} else {
				new Greetings\Wkpossrgw_Pos_Greeting_Templates_List();
			}
		}

		/**
		 * Greetings table page
		 *
		 * @return void
		 */
		public function wkpossrgw_greeting_setting() {
			new Settings\Wkpossrgw_Pos_Greeting_Setting_Tabs();
		}

		/**
		 * Modify the settings tabs array to include the API Configuration tab.
		 *
		 * @param array $wksa_tabs Existing settings tabs.
		 * @return array Modified settings tabs with the API Configuration tab added.
		 */
		public function wkwcpos_modify_settings_tabs( $wksa_tabs ) {
			$wksa_tabs['wkpossrgw-api-config'] = '<span class="dashicons dashicons-media-code"></span>' . esc_html__( 'API Configuration', 'wk-pos-srgw' );

			return $wksa_tabs;
		}

		/**
		 * General settings page
		 *
		 * @return void
		 */
		public function wkpossrgw_general_setting_layout() {
			new Settings\Wkpossrgw_General_Setting_Layout();
		}

		/**
		 * Api configurations page
		 *
		 * @return void
		 */
		public function wkpossrgw_api_config_layout() {
			new Settings\Wkpossrgw_Api_Config_Layout();
		}

		/**
		 * Greetings table screen option
		 *
		 * @return void
		 */
		public function wkpossrgw_screen_option() {
			$options = 'per_page';

			$args = array(
				'label'   => esc_html__( 'Options Per Page', 'wk-pos-srgw' ),
				'default' => 20,
				'option'  => 'wkpossrgw_per_page',
			);

			add_screen_option( $options, $args );
		}


		/**
		 * Save greeting template data
		 *
		 * @param array $greeting_detail greeting details array.
		 * @return void
		 */
		public function wkpossrgw_save_greetings( $greeting_detail ) {
			if ( isset( $_POST['wkpossrgw_greetings_nonce_field'] ) && ! empty( $_POST ) ) {
				if ( ! wp_verify_nonce( sanitize_text_field( $_POST['wkpossrgw_greetings_nonce_field'] ), 'wkpossrgw_greetings_action' ) ) {
					return;
				}
			}
			if ( isset( $_POST['_greeting_id'] ) ) {
				$wkpossrgw_query = new Greeting\Wkpossrgw_Pos_Greeting_Queries( sanitize_text_field( $_POST['_greeting_id'] ) );
			} else {
				$wkpossrgw_query = new Greeting\Wkpossrgw_Pos_Greeting_Queries();
			}

			$msg                        = '';
			$wkpossrgw_greeting_content = '';
			$wkpossrgw_greeting_status  = '';
			$wkpossrgw_greeting_heading = '';

			if ( empty( $greeting_detail['wkpossrgw_greeting_heading'] ) ) {
				$msg = esc_html__( 'Heading of Greeting is empty!', 'wk-pos-srgw' );
			} elseif ( $wkpossrgw_query->wkpossrgw_template_exist_by_heading( str_replace( '\\', '', sanitize_text_field( $greeting_detail['wkpossrgw_greeting_heading'] ) ) ) ) {
				$msg = esc_html__( 'Template heading is already exist!', 'wk-pos-srgw' );
			} else {
				$wkpossrgw_greeting_heading = str_replace( '\\', '', sanitize_text_field( $greeting_detail['wkpossrgw_greeting_heading'] ) );
			}

			if ( empty( $greeting_detail['wkpossrgw_greeting_content'] ) && empty( $msg ) ) {
				$msg = esc_html__( 'Content of Greetings is empty!', 'wk-pos-srgw' );
			} else {
				$wkpossrgw_greeting_content = $greeting_detail['wkpossrgw_greeting_content'];
			}

			$wkpossrgw_greeting_status = isset( $greeting_detail['wkpossrgw_greeting_status'] ) ? $greeting_detail['wkpossrgw_greeting_status'] : 'disable';

			if ( ! empty( $msg ) ) {
				$wkpossrgw_error = new Wkpossrgw_Errors();

				$wkpossrgw_error->set_error_code( 1 );

				$wkpossrgw_error->wkpossrgw_print_notification( $msg );

				return true;
			} elseif ( isset( $_POST['save-greeting'] ) && ! isset( $_POST['_greeting_id'] ) ) {
					$result = $wkpossrgw_query->wkpossrgw_insert_greeting(
						array(

							'template_heading' => $wkpossrgw_greeting_heading,

							'template_content' => $wkpossrgw_greeting_content,

							'template_status'  => $wkpossrgw_greeting_status,

						)
					);

				if ( $result ) {
					$wkpossrgw_error = new Wkpossrgw_Errors();

					$wkpossrgw_error->set_error_code( 0 );

					$wkpossrgw_error->wkpossrgw_print_notification( esc_html__( 'Greeting Created Successfully!', 'wk-pos-srgw' ) );
				}
			} else {
				$wkpossrgw_query = new Greeting\Wkpossrgw_Pos_Greeting_Queries( sanitize_text_field( $_POST['_greeting_id'] ) );

				$result = $wkpossrgw_query->wkpossrgw_update_greeting(
					array(

						'template_heading' => $wkpossrgw_greeting_heading,

						'template_content' => $wkpossrgw_greeting_content,

						'template_status'  => $wkpossrgw_greeting_status,
					)
				);

				if ( $result ) {
					$wkpossrgw_error = new Wkpossrgw_Errors();

					$wkpossrgw_error->set_error_code( 0 );

					$wkpossrgw_error->wkpossrgw_print_notification( esc_html__( 'Greeting Updated Successfully!', 'wk-pos-srgw' ) );
				} else {
					$wkpossrgw_error = new Wkpossrgw_Errors();

					$wkpossrgw_error->set_error_code( 1 );

					$wkpossrgw_error->wkpossrgw_print_notification( esc_html__( 'There Must be some error or nothing to update!', 'wk-pos-srgw' ) );
				}
			}
		}
	}
}
