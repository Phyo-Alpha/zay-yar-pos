<?php
/**
 * Front functions handler.
 *
 * @package WooCommerce Pos Send Receipt Greetings Via Whatsapp
 * @version 1.0.0
 */
namespace POSADDONSRGW\Includes\Front;

use POSADDONSRGW\Helper;
use POSADDONSRGW\Helper\Greeting;

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'Wkpossrgw_Front_Functions' ) ) {
	/**
	 * Front function class.
	 */
	class Wkpossrgw_Front_Functions {
		/**
		 * Enqueue Front Scripts.
		 *
		 * @return void
		 */
		public function wkpossrgw_enqueue_front_scripts() {

			wp_enqueue_style( 'wkpossrgw-style', POSADDONSRGW_PLUGIN_URL . 'assets/css/app.css', array(), POSADDONSRGW_SCRIPT_VERSION, 'all' );

			wp_enqueue_script( 'wkpossrgw-scripts', POSADDONSRGW_PLUGIN_URL . 'assets/js/app.js', array( 'wp-util', 'wp-hooks', 'wp-components', 'jquery' ), POSADDONSRGW_SCRIPT_VERSION, false );

			wp_enqueue_script( 'wkpossrgw-select2-js', WC()->plugin_url() . '/assets/js/select2/select2.min.js', array( 'jquery' ), WK_WC_POS_VERSION, false );

			wp_enqueue_style( 'wkpossrgw-select2-css', WC()->plugin_url() . '/assets/css/select2.css', array(), WK_WC_POS_VERSION );

			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';

			wp_localize_script(
				'wkpossrgw-scripts',
				'wkpossrgwObj',
				apply_filters(
					'wkpossrgw_front_app_script_localize',
					array(
						'translations' => array(
							'wkpossrgw_send_order_receipt' => esc_html__( 'Whatsapp Order Receipt', 'wk-pos-srgw' ),
							'wkpossrgw_whatsapp_message'   => esc_html__( 'Whatsapp Message', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_client_name' => esc_html__( 'Customer Name', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_client_phone' => esc_html__( 'Customer Phone', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_client_wmessage' => esc_html__( 'Whatsapp Message', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_group_wmessage' => esc_html__( 'Group Message', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_customers'   => esc_html__( 'Customers', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_select_template' => esc_html__( 'Select Template', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_choose_template' => esc_html__( 'Choose Template', 'wk-pos-srgw' ),
							'wkpossrgw_wmform_send_message' => esc_html__( 'Send Message', 'wk-pos-srgw' ),
							'wkpossrgw_message_sent'       => esc_html__( 'Message Sent', 'wk-pos-srgw' ),
							'wkpossrgw_order_receipt_sent' => esc_html__( 'Order Receipt Sent', 'wk-pos-srgw' ),
							'wkpossrgw_sending_faild'      => esc_html__( 'Sending failed', 'wk-pos-srgw' ),
							'wkpossrgw_exit'               => esc_html__( 'Exit', 'wk-pos-srgw' ),

						),
						'configs'      => array(
							'wkpossrgw_order_receipt_to_client' => get_option( 'wkpossrgw_order_receipt_to_client' ),
							'wkpossrgw_whatsapp_message_to_client' => get_option( 'wkpossrgw_whatsapp_message_to_client' ),
							'wkpossrgw_auto_order_receipt_to_client' => get_option( 'wkpossrgw_auto_order_receipt_to_client' ),
							'wkpossrgw_message_to_multiple_client' => get_option( 'wkpossrgw_message_to_multiple_client' ),
						),
						'api_routes'   => array(
							'wkpossrgw_send_whatsapp_order_receipt' => 'possrgw/v1/wkpossrgw-send-whatsapp-order-receipt',
							'wkpossrgw_get_whatsapp_templates' => 'possrgw/v1/wkpossrgw-get-whatsapp-templates',
							'wkpossrgw_send_bulk_message' => 'possrgw/v1/wkpossrgw-send-bulk-message',
							'wkpossrgw_send_message'      => 'possrgw/v1/wkpossrgw-send-message',

						),
						'api_base_url' => rest_url(),
						'site_url'     => site_url(),
						'pos_url'      => site_url( $pos_endpoint ),
						'plugin_url'   => POSADDONSRGW_PLUGIN_URL,
					)
				)
			);
		}

		/**
		 * Register api routes
		 *
		 * @return boolean
		 */
		public function wkpossrgw_register_api_routes() {

			register_rest_route(
				'possrgw/v1',
				'wkpossrgw-send-whatsapp-order-receipt',
				array(
					'methods'             => 'POST',
					'callback'            => array( $this, 'wkpossrgw_send_whatsapp_order_receipt' ),
					'permission_callback' => array( $this, 'wkpossrgw_check_permission' ),
				)
			);
			register_rest_route(
				'possrgw/v1',
				'wkpossrgw-get-whatsapp-templates',
				array(
					'methods'             => 'POST',
					'callback'            => array( $this, 'wkpossrgw_get_whatsapp_templates' ),
					'permission_callback' => array( $this, 'wkpossrgw_check_permission' ),
				)
			);
			register_rest_route(
				'possrgw/v1',
				'wkpossrgw-send-bulk-message',
				array(
					'methods'             => 'POST',
					'callback'            => array( $this, 'wkpossrgw_send_bulk_whastapp_message' ),
					'permission_callback' => array( $this, 'wkpossrgw_check_permission' ),
				)
			);
			register_rest_route(
				'possrgw/v1',
				'wkpossrgw-send-message',
				array(
					'methods'             => 'POST',
					'callback'            => array( $this, 'wkpossrgw_send_whastapp_message' ),
					'permission_callback' => array( $this, 'wkpossrgw_check_permission' ),
				)
			);

			return true;
		}

		/**
		 * Permission callback for REST API route.
		 *
		 * Checks if the provided user ID corresponds to a valid user
		 * and verifies whether that user has the required capability.
		 *
		 * @param WP_REST_Request $req The REST API request object.
		 * @return bool True if the user has the required capability, false otherwise.
		 */
		public function wkpossrgw_check_permission( $req ) {
			$approved = false;
			$user_id  = ! empty( $req->get_param( 'logged_in_user_id' ) ) ? $req->get_param( 'logged_in_user_id' ) : $req->get_param( 'user_id' );

			$capability = apply_filters( 'wkwcpos_api_capability', 'manage_pos' );
			if ( $user_id > 0 ) {
				$user = get_user_by( 'id', $user_id );

				if ( $user && user_can( $user, $capability ) ) {
					$approved = true;
				}
			}

			$user_type = $req->get_param( 'user_type' );

			if ( 'guest' === $user_type ) {
				$approved = true;
			}

			return $approved;
		}

		/**
		 * POS skip dequeue script
		 *
		 * @param array $handles skipable scripts array.
		 * @return array
		 */
		public function wkpossrgw_add_custom_handle( $handles ) {
			$handles[] = 'wkpossrgw-style';
			return $handles;
		}

		/**
		 * Auto order receipt
		 *
		 * @param object $order Order object.
		 * @param array  $order_data order data.
		 * @param int    $user_id user id.
		 *
		 * @return void
		 */
		public function wkpossrgw_create_order_notification( $order, $order_data, $user_id ) {

			$auto_sent = get_option( 'wkpossrgw_auto_order_receipt_to_client' );
			if ( 'enable' === $auto_sent ) {
				do_action( 'wkpossrgw_before_auto_send_order_receipt', $order, $order_data, $user_id );

				$twillio_interface = new Helper\Wkpossrgw_Pos_Twillio_Helper();
				$template          = $twillio_interface->wkpossrgw_get_order_template_by_order_id( $order->get_id() );

				$wcorder      = wc_get_order( $order->get_id() );
				$customer_id  = $wcorder->get_customer_id();
				$country      = get_user_meta( $customer_id, 'billing_country', true );
				$country_code = $twillio_interface->wkpossrgw_get_country_code( $country );

				$phone = $country_code['code'] . $wcorder->get_billing_phone();

				$twillio_interface->wkpossrgw_send_whatsapp_message( $phone, $template );

				do_action( 'wkpossrgw_after_auto_send_order_receipt', $order, $order_data, $user_id );
			}
		}

		/**
		 * Send order receipt by API
		 *
		 * @param object $request api request object.
		 * @return array
		 */
		public function wkpossrgw_send_whatsapp_order_receipt( $request ) {
			do_action( 'wkpossrgw_before_send_whatsapp_order_receipt', $request );
			$return            = array(
				'status'  => false,
				'message' => '',
			);
			$twillio_interface = new Helper\Wkpossrgw_Pos_Twillio_Helper();
			$data              = apply_filters( 'wkpossrgw_api_send_order_receipt_data', $request->get_params(), $request );
			$order             = $data['order'];
			$template          = $twillio_interface->wkpossrgw_get_order_template_by_order_id( $order['order_id'] );
			$wcorder           = wc_get_order( $order['order_id'] );
			$customer_id       = $wcorder->get_customer_id();
			$country           = get_user_meta( $customer_id, 'billing_country', true );
			$country_code      = $twillio_interface->wkpossrgw_get_country_code( $country );
			$phone             = $country_code['code'] . $wcorder->get_billing_phone();
			$status            = $twillio_interface->wkpossrgw_send_whatsapp_message( $phone, $template );
			if ( ! empty( $status ) ) {
				$return['status']  = true;
				$return['message'] = esc_html__( 'Order receipt sent successfully!', 'wk-pos-srgw' );
			} else {
				$return['status']  = false;
				$return['message'] = esc_html__( 'Something went wrong!', 'wk-pos-srgw' );
			}
			do_action( 'wkpossrgw_after_send_whatsapp_order_receipt', $request );

			return apply_filters( 'wkpossrgw_api_send_order_receipt_response', $return, $request );
		}

		/**
		 * Get templates by API
		 *
		 * @param object $request api request object.
		 * @return array
		 */
		public function wkpossrgw_get_whatsapp_templates( $request ) {
			$greeting  = new Greeting\Wkpossrgw_Pos_Greeting_Queries();
			$templates = $greeting->wkpossrgw_get_all_greetings( 'enable' );
			if ( ! empty( $templates ) ) {
				foreach ( $templates as $key => $template ) {
					$template->template_content = str_replace(
						array(
							'&lt;strong&gt;',
							'&lt;/strong&gt;',
							'&lt;em&gt;',
							'&lt;/em&gt;',
							'&lt;del&gt;',
							'&lt;/del&gt;',
							'&lt;tt&gt;',
							'&lt;/tt&gt;',
						),
						array( '*', '*', '_', '_', '~', '~', '```', '```' ),
						$template->template_content
					);
				}
			}
			return apply_filters( 'wkpossrgw_api_get_whatsapp_templates', $templates, $request );
		}

		/**
		 * Send bulk message by api
		 *
		 * @param object $request api request object.
		 * @return array
		 */
		public function wkpossrgw_send_bulk_whastapp_message( $request ) {
			do_action( 'wkpossrgw_before_send_bulk_whatsapp_message', $request );

			$twillio_interface = new Helper\Wkpossrgw_Pos_Twillio_Helper();
			$return            = array(
				'status'  => false,
				'message' => '',
			);
			$data              = apply_filters( 'wkpossrgw_api_send_bulk_message_data', $request->get_params(), $request );

			if ( isset( $data['data'] ) && ! empty( $data['data'] ) ) {
				if ( isset( $data['data']['customers'] ) && ! empty( $data['data']['customers'] ) ) {
					foreach ( $data['data']['customers'] as $key => $customer ) {
						$country      = $customer['billing']['country'];
						$country_code = $twillio_interface->wkpossrgw_get_country_code( $country );
						$phone        = isset( $country_code['code'] ) && isset( $customer['billing']['phone'] ) ? $country_code['code'] . $customer['billing']['phone'] : '';
						$template     = isset( $data['data']['message'] ) ? $data['data']['message'] : '';
						$status       = $twillio_interface->wkpossrgw_send_whatsapp_message( $phone, $template );

						if ( ! empty( $status ) ) {
							$return['status']  = true;
							$return['message'] = esc_html__( 'Bulk messages sent successfully!', 'wk-pos-srgw' );
						} else {
							$return['status']  = false;
							$return['message'] = esc_html__( 'Something went wrong!', 'wk-pos-srgw' );
						}
					}
				} else {
					$return['status']  = false;
					$return['message'] = esc_html__( 'Something went wrong!', 'wk-pos-srgw' );
				}
			}
			do_action( 'wkpossrgw_after_send_bulk_whatsapp_message', $request );

			return apply_filters( 'wkpossrgw_api_send_bulk_message_response', $return, $request );
		}

		/**
		 * Send message by api
		 *
		 * @param object $request api request object.
		 * @return array
		 */
		public function wkpossrgw_send_whastapp_message( $request ) {
			do_action( 'wkpossrgw_before_send_whatsapp_message', $request );
			$twillio_interface = new Helper\Wkpossrgw_Pos_Twillio_Helper();
			$return            = array(
				'status'  => false,
				'message' => '',
			);
			$data              = apply_filters( 'wkpossrgw_api_send_message_data', $request->get_params(), $request );
			if ( isset( $data['data'] ) && ! empty( $data['data'] ) ) {
				if ( isset( $data['data']['customer'] ) && ! empty( $data['data']['customer'] ) ) {
					$customer = $data['data']['customer'];

						$country      = $customer['billing']['country'];
						$country_code = $twillio_interface->wkpossrgw_get_country_code( $country );
						$phone        = $country_code['code'] . $customer['billing']['phone'];
						$template     = $data['data']['message'];
						$status       = $twillio_interface->wkpossrgw_send_whatsapp_message( $phone, $template );
					if ( ! empty( $status ) ) {
						$return['status']  = true;
						$return['message'] = esc_html__( 'Messages successfully sent!', 'wk-pos-srgw' );
					} else {
						$return['status']  = false;
						$return['message'] = esc_html__( 'Something went wrong!', 'wk-pos-srgw' );
					}
				} else {
					$return['status']  = false;
					$return['message'] = esc_html__( 'Something went wrong!', 'wk-pos-srgw' );
				}
			}
			do_action( 'wkpossrgw_after_send_whatsapp_message', $request );
			return apply_filters( 'wkpossrgw_api_send_message_response', $return, $request );
		}
	}
}
