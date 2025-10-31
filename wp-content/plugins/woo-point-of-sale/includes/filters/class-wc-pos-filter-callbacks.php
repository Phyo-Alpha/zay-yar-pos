<?php
/**
 * This file handles all admin end actions.
 *
 * @package WooCommerce Point of Sale
 * @version    1.0.0
 */

namespace WKWC_POS\Includes\Filters;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Includes\WC_Pos_Errors;
use WKWC_POS\Templates\Front\WC_Pos_Login;
use WKWC_POS\Helper\Auth\WKWCPOS_Jwt_Auth;


if ( ! class_exists( 'WC_Pos_Filter_Callbacks' ) ) {

	/**
	 * Filter callback class.
	 */
	class WC_Pos_Filter_Callbacks extends WC_Pos_Errors {
		/**
		 * Database object.
		 *
		 * @var object $db Database object.
		 */
		protected $db;

		/**
		 * Jwt auth class instance.
		 *
		 * @var object $auth_instance Jwt auth class instance.
		 */
		private $auth_instance = null;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			global $wpdb;
			$this->db            = $wpdb;
			$this->auth_instance = WKWCPOS_Jwt_Auth::get_instance();
		}

		/**
		 * Get pos countries list.
		 */
		public function wk_wc_get_pos_countries_list() {
			$countries_obj = new \WC_Countries();
			$countries     = $countries_obj->__get( 'countries' );
			return $countries;
		}

		/**
		 * Get pos outlet list.
		 *
		 * @param int $outlet_id Outlet id.
		 *
		 * @return array Outlet list.
		 */
		public function wk_wc_get_pos_outlet_list( $outlet_id ) {
			$outlet_arr = array();

			$table_name  = $this->db->prefix . 'woocommerce_pos_outlets';
			$table_name2 = $this->db->prefix . 'woocommerce_pos_outlet_map';
			$pos_user    = filter_input( INPUT_GET, 'pos_user', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			if ( ! empty( $outlet_id ) ) {
				$res_out = $this->db->get_row( "SELECT id,outlet_name from $table_name where outlet_status=0 and id=" . $outlet_id );

				if ( ! empty( $res_out ) ) {
					$outlet_arr[ $res_out->id ] = $res_out->outlet_name;
				}
			} else {
				$res_out = $this->db->get_results( "select id,outlet_name from $table_name  where outlet_status=0" );

				if ( ! empty( $pos_user ) ) {
					$mapped_outlet = $this->db->get_results( "select outlet_id from $table_name2 WHERE user_id =$pos_user OR user_id = '0' ", ARRAY_A );
				} else {
					$mapped_outlet = $this->db->get_results( "select outlet_id from $table_name2  WHERE user_id = '0'", ARRAY_A );
				}
				if ( ! empty( $mapped_outlet ) ) {
					foreach ( $mapped_outlet as $key => $value ) {
						$mapped_outlet[ $key ] = $value['outlet_id'];
					}
				}
				if ( ! empty( $res_out ) ) {
					$outlet_arr[-1] = 'Select';
					foreach ( $res_out as $res ) {
						$outlet_arr[ $res->id ] = $res->outlet_name;
					}
				}
			}

			return $outlet_arr;
		}

		/**
		 * Save pos payment methods.
		 *
		 * @param array $post Post data.
		 */
		public function wk_wc_save_pos_payment( $post ) {
			$error_obj               = new WC_Pos_Errors();
			$pos_payment_name        = filter_input( INPUT_POST, '_pos_payment_name', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_slug        = filter_input( INPUT_POST, '_pos_payment_slug', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_description = filter_input( INPUT_POST, '_pos_payment_description', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_status              = filter_input( INPUT_POST, '_pos_status', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_id          = filter_input( INPUT_POST, '_pos_payment_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_payment_name        = ! empty( $pos_payment_name ) ? sanitize_text_field( $pos_payment_name ) : '';
			$pos_payment_slug        = ! empty( $pos_payment_slug ) ? sanitize_text_field( $pos_payment_slug ) : '';
			$pos_payment_description = ! empty( $pos_payment_description ) ? sanitize_text_field( $pos_payment_description ) : '';
			$pos_status              = ! empty( $pos_status ) ? sanitize_text_field( $pos_status ) : 0;
			$payment_id              = ! empty( $pos_payment_id ) ? sanitize_text_field( $pos_payment_id ) : 0;

			if ( empty( $pos_payment_name ) ) {
				$message = esc_html__( 'Pos payment name is empty ', 'wc_pos' );
				$error_obj->set_error_code( 1 );
				$error_obj->wk_wc_pos_print_notification( $message );
			} elseif ( empty( $pos_payment_slug ) ) {
				$message = esc_html__( 'Pos payment slug is empty ', 'wc_pos' );
				$error_obj->set_error_code( 1 );
				$error_obj->wk_wc_pos_print_notification( $message );
			} elseif ( empty( $pos_payment_description ) ) {
				$message = esc_html__( 'Pos payment description is empty ', 'wc_pos' );
				$error_obj->set_error_code( 1 );
				$error_obj->wk_wc_pos_print_notification( $message );
			} else {
				$payment_data = array(
					'data'      => array(
						'payment_name'        => $pos_payment_name,
						'payment_description' => $pos_payment_description,
						'payment_status'      => $pos_status,
						'payment_slug'        => $pos_payment_slug,
					),
					'data_type' => array( '%s', '%s', '%d', '%s' ),
				);

				$payment_data = apply_filters( 'wkwcpos_modify_payment_data_and_type', $payment_data, $post );

				if ( $payment_id ) {
					$payment_result = $this->db->get_var( $this->db->prepare( "SELECT payment_slug FROM {$this->db->prefix}woocommerce_pos_payments WHERE payment_slug = %s AND id != %d", $pos_payment_slug, $payment_id ) );

					$payment_result = apply_filters( 'wkwcpos_modify_update_get_payment_result', $payment_result, $post, $payment_id );

					if ( empty( $payment_result ) ) {
						$this->db->update(
							"{$this->db->prefix}woocommerce_pos_payments",
							$payment_data['data'],
							array( 'id' => $payment_id ),
							$payment_data['data_type'],
							array( '%d' )
						);

						$message = $pos_payment_name . esc_html__( ' Payment Gateway Updated Successfully ', 'wc_pos' );
						$error_obj->set_error_code( 0 );
						$error_obj->wk_wc_pos_print_notification( $message );
					} else {
						$error_obj->set_error_code( 1 );
						$message = $pos_payment_name . esc_html__( ' Pos payment already exists from this slug.', 'wc_pos' );
						$error_obj->wk_wc_pos_print_notification( $message );
					}
				} else {
					$payment_result = $this->db->get_var( $this->db->prepare( "SELECT payment_slug FROM {$this->db->prefix}woocommerce_pos_payments WHERE payment_slug = %s", $pos_payment_slug ) );

					$payment_result = apply_filters( 'wkwcpos_modify_insert_get_payment_result', $payment_result, $post );

					if ( empty( $payment_result ) ) {
						$this->db->insert(
							"{$this->db->prefix}woocommerce_pos_payments",
							$payment_data['data'],
							$payment_data['data_type']
						);

						$message = $pos_payment_name . esc_html__( ' Payment Gateway Created Successfully', 'wc_pos' );
						$error_obj->set_error_code( 0 );
						$error_obj->wk_wc_pos_print_notification( $message );
					} else {
						$error_obj->set_error_code( 1 );
						$message = $pos_payment_name . esc_html__( ' Pos payment already exists from this slug.', 'wc_pos' );
						$error_obj->wk_wc_pos_print_notification( $message );
					}
				}
			}
		}

		/**
		 * Save pos default customer data.
		 */
		public function wk_wc_save_pos_default_customer() {
			$default_customer_id       = filter_input( INPUT_POST, 'default_customer_id', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_password  = filter_input( INPUT_POST, '_pos_defcustomer_password', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_fname     = filter_input( INPUT_POST, '_pos_defcustomer_fname', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_lname     = filter_input( INPUT_POST, '_pos_defcustomer_lname', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_email     = filter_input( INPUT_POST, '_pos_defcustomer_email', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_telephone = filter_input( INPUT_POST, '_pos_defcustomer_telephone', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_company   = filter_input( INPUT_POST, '_pos_defcustomer_company', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_address1  = filter_input( INPUT_POST, '_pos_defcustomer_address1', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_address2  = filter_input( INPUT_POST, '_pos_defcustomer_address2', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_city      = filter_input( INPUT_POST, '_pos_defcustomer_city', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_defcustomer_postcode  = filter_input( INPUT_POST, '_pos_defcustomer_postcode', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$pos_store_country         = filter_input( INPUT_POST, '_pos_store_country', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$save_default_customer     = filter_input( INPUT_POST, 'save_default_customer', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$user_id                   = ! empty( $default_customer_id ) ? sanitize_text_field( $default_customer_id ) : 0;
			$pwd                       = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_password ) );
			$fname                     = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_fname ) );
			$lname                     = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_lname ) );
			$email                     = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_email ) );
			$phone                     = preg_replace( '/[^0-9]/', '', sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_telephone ) ) );
			$company                   = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_company ) );
			$addr1                     = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_address1 ) );
			$addr2                     = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_address2 ) );
			$city                      = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_city ) );
			$postcode                  = sanitize_text_field( wp_strip_all_tags( $pos_defcustomer_postcode ) );
			$country                   = sanitize_text_field( wp_strip_all_tags( $pos_store_country ) );

			if ( empty( $email ) ) {
				$message = esc_html__( 'Customer email is mandatory ', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( ! filter_var( $email, FILTER_VALIDATE_EMAIL ) ) {
				$message = esc_html__( 'Customer email is not valid ', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( empty( $fname ) ) {
				$message = esc_html__( 'Customer first name is mandatory.', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( empty( $lname ) ) {
				$message = esc_html__( 'Customer last Name is mandatory.', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( empty( $pwd ) ) {
				$message = esc_html__( 'Customer password is mandatory.', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( empty( $phone ) ) {
				$message = esc_html__( 'Customer Phone number is mandatory.', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( ! empty( $phone ) && ( strlen( $phone ) < 9 || strlen( $phone ) > 12 ) ) {
				$message = esc_html__( 'Please enter a valid phone number(Only number allowed).', 'wc_pos' );
				parent::set_error_code( 1 );
				parent::wk_wc_pos_print_notification( $message );
			}

			if ( 0 === parent::get_error_code() ) {
				if ( isset( $save_default_customer ) ) {
					if ( ! empty( $email ) && ! empty( $pwd ) && ! empty( $lname ) && ! empty( $fname ) ) {
						if ( false === email_exists( $email ) ) {
							$elm     = explode( '@', $email );
							$elm     = $elm[0];
							$user_id = wc_create_new_customer( $email, $elm, $pwd );
							// Set the nickname.
							wp_update_user(
								array(
									'ID'         => $user_id,
									'nickname'   => $email,
									'first_name' => $fname,
									'last_name'  => $lname,
								)
							);
							update_user_meta( $user_id, 'billing_first_name', $fname );
							update_user_meta( $user_id, 'billing_last_name', $lname );
							update_user_meta( $user_id, 'billing_company', $company );
							update_user_meta( $user_id, 'billing_address_1', $addr1 );
							update_user_meta( $user_id, 'billing_address_2', $addr2 );
							update_user_meta( $user_id, 'billing_city', $city );
							update_user_meta( $user_id, 'billing_postcode', $postcode );
							update_user_meta( $user_id, 'billing_country', $country );
							update_user_meta( $user_id, 'billing_email', $email );
							update_user_meta( $user_id, 'billing_phone', $phone );
							update_user_meta( $user_id, 'deault_customer_pos', true );
							if ( 'enabled' === get_option( '_pos_mails_at_pos_end', 'enabled' ) ) {
								wp_mail( $email, esc_html__( 'Welcome! you are now new customer On our POS SYSTEM', 'wc_pos' ), esc_html__( 'Your Password:', 'wc_pos' ) . ' ' . esc_html( $pwd ), esc_html__( 'Account created successfully', 'wc_pos' ) );
							}
							?>

					<div class="notice notice-success is-dismissible">
						<p><?php esc_html_e( 'Default Customer for POS Created Successfully!', 'wc_pos' ); ?></p>
					</div>
							<?php
						}
					} else {
						?>
					<div class="notice notice-error is-dismissible">
						<p><?php esc_html_e( 'Ther must some required fields', 'wc_pos' ); ?></p>
					</div>
						<?php
					}
				} else {
					// Set the nickname.
					wp_update_user(
						array(
							'ID'         => $user_id,
							'first_name' => $fname,
							'last_name'  => $lname,
							'user_email' => $email,
							'user_pass'  => $pwd,
						)
					);

					update_user_meta( $user_id, 'billing_first_name', $fname );
					update_user_meta( $user_id, 'billing_last_name', $lname );
					update_user_meta( $user_id, 'billing_company', $company );
					update_user_meta( $user_id, 'billing_address_1', $addr1 );
					update_user_meta( $user_id, 'billing_address_2', $addr2 );
					update_user_meta( $user_id, 'billing_city', $city );
					update_user_meta( $user_id, 'billing_postcode', $postcode );
					update_user_meta( $user_id, 'billing_country', $country );
					update_user_meta( $user_id, 'billing_email', $email );
					update_user_meta( $user_id, 'billing_phone', $phone );
					update_user_meta( $user_id, 'deault_customer_pos', true );
					?>
					<div class="notice notice-success is-dismissible">
						<p><?php esc_html_e( 'Default Customer for POS Updated Successfully!', 'wc_pos' ); ?></p>
					</div>
					<?php
				}
			}
			do_action( 'wkpos_delete_meta_after_validation', $user_id );
		}

		/**
		 * WordPress function for redirecting users on login based on user role.
		 */
		public function wk_wc_pos_managers_only() {
			$url          = ! empty( $_SERVER['REQUEST_URI'] ) ? sanitize_url( $_SERVER['REQUEST_URI'] ) : '';
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			if ( ! is_admin() && preg_match( '/\b\/' . $pos_endpoint . '\b/', $url ) && is_user_logged_in() ) {
				$user_id   = get_current_user_id();
				$user      = get_userdata( $user_id );
				$user_role = $user->roles;
				if ( empty( $user_role ) || ! in_array( 'pos_user', $user_role, true ) ) {
					$location = get_permalink( get_option( 'woocommerce_myaccount_page_id' ) );
					if ( ! apply_filters( 'wkwcpos_allow_pos_access_for_custom_role', false, $user ) ) {
						wp_safe_redirect( $location );
						exit( 0 );
					}
				} elseif ( 1 === intval( $user->data->user_status ) ) {
					$location = get_permalink( get_option( 'woocommerce_myaccount_page_id' ) );
					if ( ! apply_filters( 'wkwcpos_allow_pos_access_for_custom_role', false, $user ) ) {
						$name = ! empty( $user->data->user_nicename ) ? $user->data->user_nicename : '';
						echo "<script type='text/javascript'>";
						echo "alert('You can not access POS screen as " . esc_html( $name ) . "user is currently deactivated from admin.');";
						echo "window.location.href = '" . esc_url( $location ) . "';";
						echo '</script>';
					}
				}
			}
		}

		/**
		 * Check pos login failed.
		 *
		 * @param array $user User data.
		 */
		public function wk_wc_pos_login_failed( $user ) {
			// check what page the login attempt is coming from.
			$referrer     = ! empty( $_SERVER['HTTP_REFERER'] ) ? sanitize_url( $_SERVER['HTTP_REFERER'] ) : '';
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';

			// check that were not on the default login page.
			if ( isset( $_SERVER['HTTP_REFERER'] ) && ! empty( $referrer ) && ! strstr( $referrer, 'wp-login' ) && ! strstr( $referrer, 'wp-admin' ) && strstr( $referrer, $pos_endpoint ) && null !== $user ) {
				// make sure we don’t already have a failed login attempt.
				if ( strstr( $referrer, '?login=failed' ) ) {
					wp_safe_redirect( $referrer );
					exit();
				}
			}
		}

		/**
		 * Get pos user status.
		 *
		 * @param string $pos_user Pos user.
		 *
		 * @return array $status_arr Pos user status array.
		 */
		public function wk_wc_get_pos_user_status( $pos_user ) {
			$status_arr = array( esc_html__( 'Active', 'wc_pos' ), esc_html__( 'Deactive', 'wc_pos' ) );
			if ( ! empty( $pos_user ) ) {
				if ( in_array( $pos_user, $status_arr, true ) ) {
					return $status_arr;
				} else {
					return array( $status_arr[ $pos_user ] );
				}
			} else {
				return $status_arr;
			}
		}

		/**
		 * Get pos outlet status.
		 *
		 * @param string $pos_user Pos user.
		 *
		 * @return array $status_arr Outlet status array.
		 */
		public function wk_wc_get_pos_outlet_status( $pos_user ) {
			$status_arr = array(
				esc_html__( 'Active', 'wc_pos' ),
				esc_html__( 'Deactive', 'wc_pos' ),
			);

			if ( ! empty( $pos_user ) ) {
				if ( in_array( $pos_user, $status_arr, true ) ) {
					return $status_arr;
				} else {
					return array( $status_arr[ $pos_user ] );
				}
			} else {
				return $status_arr;
			}
		}

		/**
		 * Pos login init internal function.
		 */
		public function wk_wc_poslogin_init_internal() {
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			add_rewrite_rule( $pos_endpoint . '$', 'index.php?' . $pos_endpoint . '=1', 'top' );
		}

		/**
		 * Pos login query vars function.
		 *
		 * @param array $query_vars Query vars.
		 *
		 * @return array $query_vars Query vars.
		 */
		public function wk_wc_poslogin_query_vars( $query_vars ) {
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';

			$query_vars[] = $pos_endpoint;
			$query_vars[] = 'pagename';
			$query_vars[] = 'main_page';
			$query_vars[] = 'view';
			$query_vars[] = 'pid';
			$query_vars[] = 'cid';

			return $query_vars;
		}

		/**
		 * Pos login parse request function.
		 *
		 * @param array|object $wp WordPress core object.
		 */
		public function wk_wc_poslogin_parse_request( &$wp ) {
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			if ( array_key_exists( $pos_endpoint, $wp->query_vars ) || ( ! empty( $wp->query_vars['pagename'] ) && $pos_endpoint === $wp->query_vars['pagename'] ) ) {
				new WC_Pos_Login();
				exit();
			}
		}

		/**
		 * Insert custom rules
		 *
		 * @param array $rules Custom rules.
		 *
		 * @return array $rules Custom rules
		 */
		public function wkwcpos_insertcustom_rules( $rules ) {
			$newrules      = array();
			$pos_endpoint  = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			$pos_page_slug = $pos_endpoint;
			$newrules      = array(
				$pos_page_slug . '/(.+)/(.+)/(.+)?' => 'index.php?pagename=' . $pos_page_slug . '&main_page=$matches[1]&view=$matches[2]&pid=$matches[3]',
				$pos_page_slug . '/(.+)/([0-9]+)?'  => 'index.php?pagename=' . $pos_page_slug . '&main_page=$matches[1]&cid=$matches[2]',
				$pos_page_slug . '/(.+)/?'          => 'index.php?pagename=' . $pos_page_slug . '&main_page=$matches[1]',
			);
			return $newrules + $rules;
		}

		/**
		 * Include custom query vars.
		 */
		public function wkwcpos_include_custom_query_vars() {
			global $wp_query;
			$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
			$pagename     = isset( $wp_query->query_vars['pagename'] ) ? $wp_query->query_vars['pagename'] : '';
			$main_page    = isset( $wp_query->query_vars['main_page'] ) ? $wp_query->query_vars['main_page'] : '';
			$view         = isset( $wp_query->query_vars['view'] ) ? $wp_query->query_vars['view'] : '';
			$pid          = isset( $wp_query->query_vars['pid'] ) ? $wp_query->query_vars['pid'] : '';
			$cid          = isset( $wp_query->query_vars['cid'] ) ? $wp_query->query_vars['cid'] : '';
			$main_pages   = array(
				'orders',
				'cashier',
				'settings',
				'customers',
				'pay',
				'reports',
				'category',
			);
			$main_pages   = apply_filters( 'wkwcpos_modify_main_pages_for_pos', $main_pages );
			$view_pages   = array(
				'tab',
			);
			$pids         = array(
				'history',
				'hold',
				'offline',
				'drawer',
				'sale',
				'today',
				'account',
				'other',
			);

			if ( ( ! empty( $pagename ) && $pos_endpoint === $pagename ) ) {
				if ( ! empty( $main_page ) && in_array( $main_page, $main_pages, true ) ) {
					new WC_Pos_Login();

					if ( ! empty( $cid ) ) {
						new WC_Pos_Login();
					}

					if ( ! empty( $view ) && ! empty( $pid ) && in_array( $view, $view_pages, true ) && in_array( $pid, $pids, true ) ) {
						new WC_Pos_Login();
					}
				} elseif ( empty( $main_page ) ) {
					new WC_Pos_Login();
				}

				if ( is_user_logged_in() ) {
					new WC_Pos_Login();
				}
				die;
			}
		}

		/**
		 * Set login token when user login.
		 *
		 * @param string $user_login Logged in username.
		 * @param object $user User data object.
		 */
		public function wkwcpos_set_login_token( $user_login, $user ) {
			if ( isset( $user->data ) ) {
				$data    = $user->data;
				$user_id = isset( $data->ID ) ? $data->ID : '';

				if ( ! empty( $user_id ) ) {
					$user_email   = isset( $data->user_email ) ? sanitize_email( $data->user_email ) : '';
					$display_name = isset( $data->display_name ) ? sanitize_text_field( $data->display_name ) : '';
					$hash_id      = md5( 'wkpos_token' . $user_id );
					$expiry_time  = time() + 60 * 60 * 24 * 14; // Default token expiry time 14days as per the WordPress standard.
					$payload      = array(
						'exp'          => $expiry_time,
						'email'        => $user_email,
						'display_name' => $display_name,
						'token'        => $hash_id,
					);

					$response = $this->auth_instance->create_token( $payload );

					if ( isset( $response['error'] ) && ! $response['error'] ) {
						$token = isset( $response['token'] ) ? $response['token'] : '';

						if ( ! empty( $token ) ) {
							$key = $this->auth_instance->get_cookie_key();
							$this->auth_instance->remove_existing_key_from_cookie( array( $key ), $user_id );

							if ( $this->auth_instance->set_logged_in_user_token( $user_id, $key, $token ) ) {
								setcookie( $key, md5( $token ), $expiry_time, '/', '', false, true );
							}
						}
					}
				}
			}
		}

		/**
		 * Remove login token on logout.
		 *
		 * @param int $user_id Id of the logged out user.
		 */
		public function wkwcpos_remove_login_token( $user_id ) {
			$key = $this->auth_instance->get_existed_key_from_cookie();

			if ( ! empty( $key ) ) {
				setcookie( $key, '', time() - 3600, '/' );
				$this->auth_instance->delete_logged_in_user_token( $user_id, $key );
			}
		}
	}
}
