<?php
/**
 * Template Name: Login Page pos.
 *
 * Login Page Template.
 *
 * @package WooCommerce Point of Sale *
 * @since 1.0.0
 * @version  1.0.0
 */

namespace WKWC_POS\Templates\Front;

use WKWC_POS\Helper;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

if ( ! class_exists( 'WC_Pos_Login' ) ) {
	/**
	 * Pos login class.
	 */
	class WC_Pos_Login extends Helper\User\WC_Pos_User_Helper {
		/**
		 * Login page heading.
		 *
		 * @var string $pos_heading Login page heading.
		 */
		protected $pos_heading;

		/**
		 * Login page brand name.
		 *
		 * @var string $pos_brand_name Login page brand name.
		 */
		protected $pos_brand_name;

		/**
		 * Login page brand link.
		 *
		 * @var string $pos_brand_link Login page brand link.
		 */
		protected $pos_brand_link;

		/**
		 * Current logged in pos user data.
		 *
		 * @var object $user Current logged in pos user data.
		 */
		protected $user;

		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			parent::__construct();
			$this->pos_heading    = ! empty( get_option( '_pos_heading_login' ) ) ? esc_html( get_option( '_pos_heading_login' ) ) : esc_html__( 'Point Of Sale System', 'wc_pos' );
			$this->pos_brand_name = ! empty( get_option( '_pos_footer_brand_name' ) ) ? esc_html( get_option( '_pos_footer_brand_name' ) ) : esc_html__( 'Webkul', 'wc_pos' );
			$this->pos_brand_link = ! empty( get_option( '_pos_footer_brand_link' ) ) ? esc_url( get_option( '_pos_footer_brand_link' ) ) : esc_url( 'https://store.webkul.com/woocommerce-point-of-sale.html' );
			if ( is_user_logged_in() ) {
				$user_id    = get_current_user_id();
				$this->user = get_userdata( $user_id );
			} else {
				do_action( 'wkwcpos_manage_pos_login', $_POST );
			}
			$this->wk_wc_get_pos_login_template();
		}

		/**
		 * Get pos login template.
		 */
		public function wk_wc_get_pos_login_template() {
			$error_msg = filter_input( INPUT_POST, 'error_msg', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			$username  = filter_input( INPUT_POST, 'username', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
			?>
			<!DOCTYPE html>
			<html <?php language_attributes(); ?>>
			<head>
				<title><?php echo esc_html( get_bloginfo() ); ?></title>
				<meta charset="<?php bloginfo( 'charset' ); ?>">
				<meta name="viewport" content="width=device-width,user-scalable=yes,initial-scale=1,maximum-scale=5">
				<link rel="pingback" href="<?php bloginfo( 'pingback_url' ); ?>">
				<link as="style" rel="stylesheet preload prefetch" href="https://fonts.googleapis.com/css?family=Roboto:400,500,700" type="text/css" crossorigin="anonymous"/>
				<link rel="manifest" href="<?php echo esc_url( site_url( '/wkwcpos-manifest.json' ) ); ?>" />
				<meta name="robots" content="noindex, nofollow">
				<meta name="apple-mobile-web-app-capable" content="yes" />
				<?php wp_head(); ?>
			</head>
			<body>
				<!-- section -->
			<?php
			switch ( true ) {
				case ( ! empty( $this->user ) && in_array( 'pos_user', $this->user->roles, true ) || apply_filters( 'wkwcpos_allow_pos_access_for_custom_role', false, $this->user ) ):
					?>
					<div id="app"></div>
					<div class="invoice-printer" id="invoice-print">
						<div class="invoice-body" id="invoice-body"></div>
					</div>
					<?php do_action( 'wk_wc_pos_after_pos_body_action' ); ?>
					<?php
					break;
				default:
					?>
				<section class="pos_loginForm">
					<?php
					if ( ! empty( $error_msg ) ) :
						?>
						<div class="pos_error">
							<?php echo wp_kses( str_replace( '<br/>', '', $error_msg ), array( 'strong' => array() ) ); ?>
						</div>
					<?php endif; ?>
					<div class="pos-form-wrap">
						<div class='pos-login-wrap'>
							<div class="home-div">
								<h2><b><?php echo esc_html( $this->pos_heading ); ?></b></h2>
								<?php do_action( 'wkwcpos_before_login_div' ); ?>
								<div class="text-center login-div">
									<h2><b><?php echo esc_html__( 'LOGIN TO YOUR ACCOUNT', 'wc_pos' ); ?></b></h2>
									<?php
									$pos_endpoint = ! empty( get_option( '_pos_endpoint_name' ) ) ? get_option( '_pos_endpoint_name' ) : 'pos';
									$redirect_url = site_url( $pos_endpoint );
									?>
									<form method="post" class="wc-auth-login">
										<?php do_action( 'woocommerce_login_form_start' ); ?>
										<p class="form-row form-row-wide">
											<label for="username"><?php esc_html_e( 'Username or email address', 'wc_pos' ); ?>&nbsp;<span class="required" aria-hidden="true">*</span><span class="screen-reader-text"><?php esc_html_e( 'Required', 'wc_pos' ); ?></span></label>
											<input type="text" class="input-text" name="username" id="username" value="<?php echo ( ! empty( $username ) ) ? esc_attr( $username ) : ''; ?>" required aria-required="true" /><?php // @codingStandardsIgnoreLine ?>
										</p>
										<p class="form-row form-row-wide">
											<label for="password"><?php esc_html_e( 'Password', 'wc_pos' ); ?>&nbsp;<span class="required" aria-hidden="true">*</span><span class="screen-reader-text"><?php esc_html_e( 'Required', 'wc_pos' ); ?></span></label>
											<input class="input-text" type="password" name="password" id="password" required aria-required="true" />
										</p>
										<?php do_action( 'woocommerce_login_form' ); ?>
										<p class="wc-auth-actions pos-login-submit-btn">
											<?php wp_nonce_field( 'woocommerce-login', 'woocommerce-login-nonce' ); ?>
											<button type="submit" class="button button-large button-primary wc-auth-login-button<?php echo esc_attr( wc_wp_theme_get_element_class_name( 'button' ) ? ' ' . wc_wp_theme_get_element_class_name( 'button' ) : '' ); ?>" name="pos-login" value="<?php esc_attr_e( 'Login', 'wc_pos' ); ?>"><?php esc_html_e( 'Login', 'wc_pos' ); ?></button>
										</p>
										<?php do_action( 'woocommerce_login_form_end' ); ?>
									</form>
								</div>
								<?php do_action( 'wkwcpos_after_login_div' ); ?>
								<div class="pos-footer">
									<h3><?php echo esc_html__( 'POS System', 'wc_pos' ); ?></h3>
									<p><?php echo esc_html__( 'A Product of', 'wc_pos' ); ?> <a href="<?php echo esc_url( $this->pos_brand_link ); ?>" target="_blank"><b><?php echo esc_html( $this->pos_brand_name ); ?></b></a></p>
									<input type="hidden" name="redirect" value="<?php echo esc_url( $redirect_url ); ?>" />
								</div>
							</div>
						</div>
					</div>
					<span class="pos-version">
						<?php
						/* translators: %1$f pos version,  %2$s webkul url */
						echo wp_sprintf( esc_html__( 'version - %1$0.1f - %2$s', 'wc_pos' ), esc_html( WK_WC_POS_VERSION ), "<a href='" . esc_url( 'https://webkul.com/' ) . "'>Webkul</a>" );
						?>
						</span>
					</section>
					<?php
					break;
			}
			?>
			</body>
			<!-- Prompt a message in the browser if users disabled JS -->
			<noscript><?php esc_html_e( 'Your browser does not support JavaScript!', 'wc_pos' ); ?></noscript>
			</html>
			<?php
		}
	}
}
