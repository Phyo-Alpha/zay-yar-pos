<?php
/**
 * This file handles all front end action callbacks.
 *
 * @package WooCommerce Point of Sale
 * @version 4.1.0
 */

namespace WKWC_POS\Includes\Front;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use Exception;
use WKWC_POS\Api\WKWCPOS_API_Register_Routes;

if ( ! class_exists( 'WC_Pos_Front_Function_Handler' ) ) {

	/**
	 * Front function handler class.
	 */
	class WC_Pos_Front_Function_Handler {
		/**
		 * Initialize pos apis method.
		 */
		public function wkwcpos_init_pos_api() {
			WC()->frontend_includes();
			if ( ! empty( $_SERVER['REQUEST_URI'] ) && false !== strpos( sanitize_url( $_SERVER['REQUEST_URI'] ), 'wp-json/pos' ) ) {
				if ( empty( WC()->cart ) ) {
					WC()->cart = new \WC_Cart();
				}

				if ( empty( WC()->session ) ) {
					WC()->session = new \WC_Session_Handler();
					WC()->session->init();
				}
			}
			new WKWCPOS_API_Register_Routes();
		}



		/**
		 * Lost password link to change password.
		 *
		 * @param string $content Content(Link).
		 *
		 * @return string $content Content(Link).
		 */
		public function wkwcpos_add_lost_password_link( $content ) {
			$content .= '<a href="' . esc_url( wc_lostpassword_url() ) . '" class="wkwcpos-lost-password">' . esc_html__( 'Lost Password?', 'wc_pos' ) . '</a>';

			return $content;
		}

		/**
		 * Stop mail for customers after creating order from pos.
		 *
		 * @param object $order WC order object.
		 *
		 * @return void
		 */
		public function wkwcpos_stop_mails_for_customers( $order ) {
			if ( 'disabled' === get_option( '_pos_mails_at_pos_end', 'enabled' ) ) {
				$wk_wc_pos_outlet = wkwc_get_order_meta( $order->get_id(), '_wk_wc_pos_outlet', $order );

				if ( ! empty( $wk_wc_pos_outlet ) ) {
					remove_action( 'woocommerce_order_status_pending_to_processing_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_pending_to_completed_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_pending_to_on-hold_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_failed_to_processing_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_failed_to_completed_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_failed_to_on-hold_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_cancelled_to_processing_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_cancelled_to_completed_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
					remove_action( 'woocommerce_order_status_cancelled_to_on-hold_notification', array( WC()->mailer()->emails['WC_Email_New_Order'], 'trigger' ) );
				}
			}
		}

		/**
		 * Set event time.
		 *
		 * @param array $schedules all schedules list.
		 * @return array $schedules return event schedules.
		 */
		public function wkwcpos_cron_schedule( $schedules ) {
			$interval                      = apply_filters( 'wkwcpos_cron_interval', 15 );
			$time                          = $interval * 60;
			$schedules['wc_pos_cron_time'] = array(
				'interval' => $time,
				'display'  => esc_html__( 'POS CRON Every 15 Minutes', 'wc_pos' ),
			);
			return $schedules;
		}


		/**
		 * Schedule event.
		 *
		 * @return void
		 */
		public function wkwcpos_schedule_tasks() {
			$cron_type = get_option( '_pos_cron_type' );
			if ( ! wp_next_scheduled( 'wkwcpos_cron_scheduled_tasks' ) && 'wp_cron' === $cron_type ) {
				wp_schedule_event( time(), 'wc_pos_cron_time', 'wkwcpos_cron_scheduled_tasks' );
			}
		}

		/**
		 * Schedule cron tasks.
		 */
		public function wkwcpos_cron_scheduled_tasks() {
			require_once WK_WC_POS_PLUGIN_FILE . 'wcpos-cron.php';
		}

		/**
		 * Handles the POS (Point of Sale) login functionality for WooCommerce.
		 *
		 * This function processes the login request for a POS user, validates the login credentials,
		 * and handles any errors that may occur during the login process. It also ensures that the
		 * login request is secure by verifying the nonce and validating user credentials.
		 *
		 * @param array $post_data The POST data containing the login credentials and other relevant information.
		 *                         Expected keys:
		 *                         - 'pos-login': Indicates that the POS login form was submitted.
		 *                         - 'username': The username or email address of the user.
		 *                         - 'password': The password of the user.
		 *                         - 'rememberme': (Optional) Whether to remember the user's login.
		 *                         - 'redirect': (Optional) The URL to redirect to after a successful login.
		 *
		 * @throws Exception If there is a validation error, an empty username, or a login failure.
		 * @return void
		 */
		public function wkwcpos_manage_pos_login( $post_data ) {
			$nonce_value = wc_get_var( $_REQUEST['woocommerce-login-nonce'], wc_get_var( $_REQUEST['_wpnonce'], '' ) ); // @codingStandardsIgnoreLine.
			if ( isset( $post_data['pos-login'], $post_data['username'], $post_data['password'] ) && wp_verify_nonce( $nonce_value, 'woocommerce-login' ) ) {
				try {
					$creds = array(
						'user_login'    => trim( wp_unslash( $post_data['username'] ) ), // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
						'user_password' => $post_data['password'], // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized, WordPress.Security.ValidatedSanitizedInput.MissingUnslash
						'remember'      => isset( $post_data['rememberme'] ), // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
					);

					$validation_error = new \WP_Error();
					$validation_error = apply_filters( 'woocommerce_process_login_errors', $validation_error, $creds['user_login'], $creds['user_password'] );

					if ( $validation_error->get_error_code() ) {
						throw new Exception( '<strong>' . esc_html__( 'Error:', 'wc_pos' ) . '</strong> ' . $validation_error->get_error_message() );
					}

					if ( empty( $creds['user_login'] ) ) {
						throw new Exception( '<strong>' . __( 'Error:', 'wc_pos' ) . '</strong> ' . __( 'Username is required.', 'wc_pos' ) );
					}

					// On multisite, ensure user exists on current site, if not add them before allowing login.
					if ( is_multisite() ) {
						$user_data = get_user_by( is_email( $creds['user_login'] ) ? 'email' : 'login', $creds['user_login'] );

						if ( $user_data && ! is_user_member_of_blog( $user_data->ID, get_current_blog_id() ) ) {
							add_user_to_blog( get_current_blog_id(), $user_data->ID, 'customer' );
						}
					}

					// Perform the login.
					$user = wp_signon( apply_filters( 'wkwcpos_login_credentials', $creds ), is_ssl() );

					if ( is_wp_error( $user ) ) {
						throw new Exception( $user->get_error_message() );
					} else {
						if ( ! empty( $post_data['redirect'] ) ) {
							$redirect = wp_unslash( $post_data['redirect'] ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
						} elseif ( wc_get_raw_referer() ) {
							$redirect = wc_get_raw_referer();
						} else {
							$redirect = wc_get_page_permalink( 'pos' );
						}

						$redirect = remove_query_arg( array( 'wc_error', 'password-reset' ), $redirect );

						wp_redirect( wp_validate_redirect( apply_filters( 'woocommerce_login_redirect', $redirect, $user ), wc_get_page_permalink( 'pos' ) ) ); // phpcs:ignore
						exit;
					}
				} catch ( Exception $e ) {
					do_action( 'woocommerce_login_failed' );
					$_POST['error_msg'] = $e->getMessage();
				}
			}
		}

		/**
		 * Display a message and link on the WooCommerce account dashboard for POS users.
		 *
		 * This function checks if the current user is logged in and has the "pos_user" role.
		 * If the conditions are met, it displays a custom message with a link to the POS page.
		 *
		 * The endpoint for the POS page is retrieved from the WordPress options table
		 * or defaults to "pos" if not set.
		 *
		 * @return void
		 */
		public function wkwcpos_woocommerce_account_dashboard() {
			if ( is_user_logged_in() && in_array( 'pos_user', get_user_by( 'ID', get_current_user_id() )->roles ) && apply_filters( 'wkwcpos_woocommerce_account_dashboard', true ) ) {
				$pos_endpoint     = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
				$pos_endpoint_url = site_url( $pos_endpoint );
				$role             = ucfirst( str_replace( '_', ' ', get_user_by( 'ID', get_current_user_id() )->roles[0] ) );
				?>
				<div style="display: flex; flex-direction: column; align-items: flex-start; justify-content: center; height: fit-content; gap: 8px; background-color: #f1f1f1; padding: 16px; border-radius: 8px;">
					<h3 style="padding: 0px; margin:0px"><?php echo esc_html__( 'Point of Sale', 'wc_pos' ); ?></h3>
					<p style="padding: 0px; margin:0px">
						<?php
						/* translators: %s is replaced with the user role (e.g., "POS User"). */
						printf(
							esc_html__( 'It looks like you are logged in as %s but you were not redirected to the POS page. Please click the link below to access the POS page.', 'wc_pos' ),
							esc_html( $role )
						);
						?>
					</p>
					<a href="<?php echo esc_url( $pos_endpoint_url ); ?>"><?php echo esc_html__( 'Click Here for POS', 'wc_pos' ); ?></a>
					<span style="background-color:rgb(212, 212, 212); padding: 8px; border-radius: 8px;"><?php echo '<strong>' . esc_html__( 'Note', 'wc_pos' ) . ' : </strong>' . esc_html__( 'If you still not able to access the POS page contact your admin to flush the permalink once.', 'wc_pos' ); ?></span>
				</div>
				<?php
			}
		}
	}
}
