<?php
/**
 * Create Drawer Mail.
 *
 * @package WooCommerce Point of Sale
 * @version 6.0.0
 */

namespace WKWC_POS\Includes\Emails\Actions;

defined( 'ABSPATH' ) || exit();

use WC_Email;

if ( ! class_exists( 'Wkwcpos_Drawer_Mail' ) ) {
	/**
	 * Create emi mail class.
	 */
	class Wkwcpos_Drawer_Mail extends WC_Email {
		/**
		 * Email id.
		 *
		 * @var string $id Email id.
		 */
		public $id;

		/**
		 * Email title.
		 *
		 * @var string $title Email title.
		 */
		public $title;

		/**
		 * Email heading.
		 *
		 * @var string $heading Email heading.
		 */
		public $heading = '';

		/**
		 * Email subject.
		 *
		 * @var string $subject Email subject.
		 */
		public $subject = '';

		/**
		 * Email description.
		 *
		 * @var string $description Email description.
		 */
		public $description;

		/**
		 * HTML template path.
		 *
		 * @var string $template_html HTML template path.
		 */
		public $template_html;

		/**
		 * Plain text template path.
		 *
		 * @var string $template_plain Plain text template path.
		 */
		public $template_plain;

		/**
		 * Template base path.
		 *
		 * @var string $template_base Template base path.
		 */
		public $template_base;

		/**
		 * Mail footer.
		 *
		 * @var string $footer Mail footer.
		 */
		public $footer;

		/**
		 * Mail recipient.
		 *
		 * @var string $recipient Mail recipient.
		 */
		public $recipient;

		/**
		 * True when the email notification is sent to customers.
		 *
		 * @var bool $customer_email Is customer email.
		 */
		public $customer_email = false;

		/**
		 * Email headers.
		 *
		 * @var string $headers Email headers.
		 */
		public $headers;

		/**
		 * Email notification data.
		 *
		 * @var array $data Email notification data.
		 */
		public $data;

		/**
		 * Strings to find/replace in subjects/headings.
		 *
		 * @var array $placeholders Placeholders.
		 */
		public $placeholders = array();


		/**
		 * Constructor of the class.
		 */
		public function __construct() {
			$this->id             = 'wkwcpos_drawer_email';
			$this->title          = esc_html__( 'Daily Outlet Closure Confirmation & Drawer Report', 'wc_pos' );
			$this->description    = esc_html__( 'This email is a notification to inform the recipient that their specified outlet, has been successfully closed for the day. It includes a summary of the drawer report for the specified date, providing essential details about the days transactions.', 'wc_pos' );
			$this->customer_email = true;
			$this->subject        = esc_html__( 'Successful Closure of {outlet_name} Outlet - {date} Drawer Report', 'wc_pos' );
			$this->heading        = esc_html__( 'Daily Closure Confirmation: {outlet_name} Outlet - Drawer Report for {date}', 'wc_pos' );
			$this->footer         = esc_html__(
				'Best regards,
The {site_name} Team',
				'wc_pos'
			);
			$this->template_base  = WK_WC_POS_PLUGIN_FILE . 'templates/';
			$this->template_html  = 'emails/html/close-drawer-email-template.php';
			$this->template_plain = 'emails/plain/close-drawer-email-template.php';
			parent::__construct();
			add_action( 'wkwcpos_drawer_email_notification', array( $this, 'trigger' ), 10, 1 );
		}

		/**
		 * Mail trigger function.
		 *
		 * @param array $data Data.
		 */
		public function trigger( $data ) {

			if ( ! empty( $data ) ) {
				$email           = ! empty( $data['sender_email'] ) ? $data['sender_email'] : '';
				$recipient       = ! empty( $data['admin_email'] ) ? $data['admin_email'] : '';
				$this->data      = $data;
				$this->recipient = $recipient;
				$headers         = 'MIME-Version: 1.0' . "\n";
				$headers        .= 'From: ' . $email . "\n";
				$headers        .= 'Content-type: text/html; charset=iso-8859-1' . "\n";
				$headers        .= "X-Priority: 1 (Highest)\n";
				$headers        .= "X-MSMail-Priority: High\n";
				$headers        .= "Importance: High\n";
				$this->headers   = $headers;
			}

			$wc_email      = new WC_Email();
			$outlet_name   = ! empty( $data['outlet_name'] ) ? $data['outlet_name'] : '';
			$date          = ! empty( $data['date'] ) ? $data['date'] : '';
			$this->subject = str_replace( array( '{outlet_name}', '{date}' ), array( esc_html( $outlet_name ), esc_html( $date ) ), $this->subject );
			$this->heading = str_replace( array( '{outlet_name}', '{date}' ), array( esc_html( $outlet_name ), esc_html( $date ) ), $this->heading );
			$this->footer  = str_replace( array( '{site_name}' ), array( esc_html( get_bloginfo( 'name' ) ) ), $this->footer );

			if ( $this->is_enabled() && $this->get_recipient() ) {
				$wc_email->send( $this->get_recipient(), $this->get_subject(), $this->get_content(), $this->get_headers(), array() );
			}
		}

		/**
		 * Get html mail content.
		 *
		 * @return string
		 */
		public function get_content_html() {
			return wc_get_template_html(
				$this->template_html,
				array(
					'email_heading'      => $this->get_heading(),
					'sent_to_admin'      => false,
					'data'               => $this->data,
					'plain_text'         => false,
					'email'              => $this,
					'admin_email'        => get_option( 'admin_email' ),
					'additional_content' => $this->get_additional_content(),
				),
				'',
				$this->template_base
			);
		}

		/**
		 * Get plain mail content.
		 *
		 * @return string
		 */
		public function get_content_plain() {
			return wc_get_template_html(
				$this->template_plain,
				array(
					'email_heading'      => $this->get_heading(),
					'sent_to_admin'      => false,
					'data'               => $this->data,
					'plain_text'         => true,
					'email'              => $this,
					'admin_email'        => get_option( 'admin_email' ),
					'additional_content' => $this->get_additional_content(),
				),
				'',
				$this->template_base
			);
		}

		/**
		 * Initialize mail form settings field.
		 */
		public function init_form_fields() {

			/* translators: %s: list of placeholders */
			$placeholder_text = sprintf( esc_attr__( 'Available placeholders: %s', 'wc_pos' ), '<code>' . esc_html( implode( '</code>, <code>', array_keys( $this->placeholders ) ) ) . '</code>' );

			$this->form_fields = array(
				'enabled'            => array(
					'title'   => esc_html__( 'Enable/Disable', 'wc_pos' ),
					'type'    => 'checkbox',
					'label'   => esc_html__( 'Enable this email notification', 'wc_pos' ),
					'default' => 'yes',
				),
				'subject'            => array(
					'title'       => esc_html__( 'Subject', 'wc_pos' ),
					'type'        => 'text',
					'desc_tip'    => true,
					'description' => $placeholder_text,
					'placeholder' => $this->get_default_subject(),
					'default'     => '',
				),
				'heading'            => array(
					'title'       => esc_html__( 'Email heading', 'wc_pos' ),
					'type'        => 'text',
					'desc_tip'    => true,
					'description' => $placeholder_text,
					'placeholder' => $this->get_default_heading(),
					'default'     => '',
				),
				'content'            => array(
					'title'       => esc_html__( 'Main content', 'wc_pos' ),
					'description' => esc_attr__( 'Outlet Close drawer content.', 'wc_pos' ) . '{outlet_name}, {drawer_details}, {extra_details}',
					'css'         => 'width:400px; height: 150px;',
					'placeholder' => esc_html__( 'You mail main content.', 'wc_pos' ),
					'type'        => 'textarea',
					'default'     => 'Dear {admin_username},

We are pleased to inform you that your outlet, {outlet_name}, has been successfully closed for the day.

Below are the details of the drawer report for {date}:

{drawer_details}

Thanks and Warm regards,
{site_name}',
					'desc_tip'    => true,
				),
				'additional_content' => array(
					'title'       => esc_html__( 'Additional content', 'wc_pos' ),
					'description' => esc_attr__( 'Drawer Closed additional content.', 'wc_pos' ) . ' ' . $placeholder_text . '{outlet_name}, {extra_details}',
					'css'         => 'width:400px; height: 150px;',
					'placeholder' => esc_html__( 'N/A', 'wc_pos' ),
					'type'        => 'textarea',
					'default'     => 'Additionally, please find the following information regarding Date: {date}',
					'desc_tip'    => true,
				),
				'email_type'         => array(
					'title'       => esc_html__( 'Email type', 'wc_pos' ),
					'type'        => 'select',
					'description' => esc_html__( 'Choose which format of email to send.', 'wc_pos' ),
					'default'     => 'html',
					'class'       => 'email_type wc-enhanced-select',
					'options'     => $this->get_email_type_options(),
					'desc_tip'    => true,
				),
			);
		}
	}
}
