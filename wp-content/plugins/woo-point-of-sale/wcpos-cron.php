<?php
/**
 * POS cron class.
 *
 * @package WooCommerce Point of Sale
 */

if ( ! defined( 'ABSPATH' ) ) {
	// Load WordPress environment.
	$base_dir = __DIR__;
	while ( ! file_exists( $base_dir . '/wp-load.php' ) ) {
		$base_dir = dirname( $base_dir );
	}
	require_once $base_dir . '/wp-load.php';
}
use Automattic\WooCommerce\Internal\DataStores\Orders\CustomOrdersTableController;
use WKWC_POS\Helper\Drawer;
use DateTime;
use DateTimeZone;

/**
 * POS Cron final class.
 */
final class WC_POS_Cron {
	/**
	 * Wpdb object.
	 *
	 * @var object $db $wpdb object instance.
	 */
	protected $db;

	/**
	 * Cron file constructor.
	 */
	public function __construct() {
		global $wpdb;
		$this->db = $wpdb;
		$this->run_scheduled_tasks();
	}

	/**
	 * Run scheduled tasks.
	 *
	 * @return void
	 */
	private function run_scheduled_tasks() {
		$drawer_status = get_option( '_pos_auto_drawer_close', 'enable' );
		if ( 'enable' === $drawer_status ) {
			$this->auto_close_drawers();
		}
		do_action( 'wkwcpos_after_scheduled_tasks' );
	}

	/**
	 * Auto close drawers.
	 *
	 * @return void
	 */
	private function auto_close_drawers() {
		$display      = filter_input( INPUT_GET, 'display', FILTER_SANITIZE_FULL_SPECIAL_CHARS );
		$current_date = wp_date( 'Y-m-d' );
		$drawer_time  = get_option( '_pos_auto_drawer_time' );

		$current_time     = wp_date( 'Y-m-d H:i' );
		$extend_timestamp = strtotime( $current_time ) + 3600;
		$extend_time      = gmdate( 'Y-m-d H:i', $extend_timestamp );
		$drawer_date_time = "$current_date $drawer_time";
		$drawer_date_time = gmdate( 'Y-m-d H:i', strtotime( $drawer_date_time ) );

		if ( ( $current_time >= $drawer_date_time && $drawer_date_time <= $extend_time ) || true ) {
			$drawers = $this->calculate_outlet_drawers();
			if ( ! empty( $drawers ) && isset( $display ) && 'true' === $display ) {
				$this->render_table_data( $drawers, 'Drawer Transaction Summary' );
			}
		}
	}

	/**
	 * Calculate outlet drawers.
	 *
	 * @return array $drawer_data Drawer data.
	 */
	private function calculate_outlet_drawers() {
		$drawer_data = array();
		$query       = $this->db->prepare( "SELECT `id` FROM {$this->db->prefix}woocommerce_pos_outlets WHERE `outlet_status`=%d", 0 );

		$outlets      = $this->db->get_results( $query );
		$hpos_enabled = $this->hpos_enabled();
		$current_date = wp_date( 'Y-m-d' );
		$timezone     = wp_timezone_string();

		$datetime        = new DateTime( 'now', new DateTimeZone( $timezone ) );
		$timezone_offset = $datetime->format( 'P' );

		if ( ! empty( $outlets ) ) {
			foreach ( $outlets as $outlet ) {
				if ( $hpos_enabled ) {
					$order_query = $this->db->prepare(
						"SELECT
						orders.`total_amount` as order_total,
						ometa1.`meta_value` as cash_pay,
						ometa2.`meta_value` as card_pay,
						ometa3.`meta_value` as tendered,
						(SELECT SUM(rorders.`total_amount`) FROM {$this->db->prefix}wc_orders as rorders WHERE rorders.`parent_order_id`= orders.`id`) as refunds,
						(ometa3.`meta_value` - orders.`total_amount`) as total_change
						FROM {$this->db->prefix}wc_orders_meta as ometa
						LEFT JOIN {$this->db->prefix}wc_orders as orders ON ometa.`order_id` = orders.`id`
						LEFT JOIN {$this->db->prefix}wc_orders_meta as ometa1 ON ometa1.`order_id` = orders.`id`
						LEFT JOIN {$this->db->prefix}wc_orders_meta as ometa2 ON ometa2.`order_id` = orders.`id`
						LEFT JOIN {$this->db->prefix}wc_orders_meta as ometa3 ON ometa3.`order_id` = orders.`id`
						WHERE
						ometa.`meta_key`=%s AND
						ometa.`meta_value`=%d AND
						ometa1.`meta_key`=%s AND
						ometa2.`meta_key`=%s AND
						ometa3.`meta_key`=%s AND
						DATE( CONVERT_TZ(orders.`date_created_gmt`, '+00:00', '$timezone_offset') ) = %s",
						'_wk_wc_pos_outlet',
						$outlet->id,
						'cash_pay',
						'card_pay',
						'_tendered_amnt',
						$current_date
					);
				} else {
					$order_query = $this->db->prepare(
						"SELECT
						ometa1.`meta_value` as cash_pay,
						ometa2.`meta_value` as card_pay,
						ometa3.`meta_value` as tendered,
						ometa4.`meta_value` as order_total,
						(SELECT SUM(ormeta.`meta_value`) FROM {$this->db->prefix}posts as rorders LEFT JOIN {$this->db->prefix}postmeta as ormeta ON ormeta.`post_id` = rorders.`ID` WHERE rorders.`post_parent` = orders.`ID` AND rorders.`post_type`='shop_order_refund' AND ormeta.`meta_key`= '_order_total') as refunds,
						(ometa3.`meta_value` - ometa4.`meta_value`) as total_change
						FROM {$this->db->prefix}postmeta as ometa
						LEFT JOIN {$this->db->prefix}posts as orders ON ometa.`post_id` = orders.`ID`
						LEFT JOIN {$this->db->prefix}postmeta as ometa1 ON ometa1.`post_id` = orders.`ID`
						LEFT JOIN {$this->db->prefix}postmeta as ometa2 ON ometa2.`post_id` = orders.`ID`
						LEFT JOIN {$this->db->prefix}postmeta as ometa3 ON ometa3.`post_id` = orders.`ID`
						LEFT JOIN {$this->db->prefix}postmeta as ometa4 ON ometa4.`post_id` = orders.`ID`
						WHERE
						ometa.`meta_key`=%s AND
						ometa.`meta_value`=%d AND
						ometa1.`meta_key`=%s AND
						ometa2.`meta_key`=%s AND
						ometa3.`meta_key`=%s AND
						ometa4.`meta_key`=%s AND
						orders.`post_type`=%s AND
						DATE( CONVERT_TZ( orders.`post_date_gmt`, '+00:00', '$timezone_offset' ) ) = %s",
						'_wk_wc_pos_outlet',
						$outlet->id,
						'cash_pay',
						'card_pay',
						'_tendered_amnt',
						'_order_total',
						'shop_order',
						$current_date
					);
				}

				$orders_data = $this->db->get_results( $order_query, ARRAY_A );

				if ( ! empty( $orders_data ) ) {
					$order_totals = array(
						'order_total'  => 0,
						'cash_pay'     => 0,
						'card_pay'     => 0,
						'tendered'     => 0,
						'refunds'      => 0,
						'total_change' => 0,
					);
					foreach ( $orders_data as $order ) {
						foreach ( $order as $key => $value ) {
							$order_totals[ $key ] += abs( $value );
						}
					}
					$drawer_data = array(
						'outlet_id'      => $outlet->id,
						'card_amount'    => $order_totals['card_pay'],
						'cash_amount'    => $order_totals['cash_pay'],
						'opening_amount' => 0,
						'closing_amount' => abs( $order_totals['order_total'] - $order_totals['refunds'] ),
						'date'           => $current_date,
						'remark'         => 'Auto Drawer closed',
					);

					if ( ! empty( $drawer_data ) ) {
						$drawer_exists = $this->db->get_row( $this->db->prepare( "SELECT `t_id`, `closing_amount` FROM {$this->db->prefix}woocommerce_pos_drawer_transaction WHERE `outlet_id`=%s AND `date`=%s", $outlet->id, $current_date ) );
						if ( ! empty( $drawer_exists ) && round( $drawer_exists->closing_amount, 2 ) !== round( $drawer_data['closing_amount'], 2 ) ) {
							$this->db->update( "{$this->db->prefix}woocommerce_pos_drawer_transaction", $drawer_data, array( 't_id' => $drawer_exists->t_id ) );
							$drawer_status = get_option( '_pos_auto_drawer_close', 'enable' );
							if ( 'enable' === $drawer_status ) {
								$this->send_drawer_mail( $drawer_exists->t_id );
							}
						} elseif ( empty( $drawer_exists ) ) {
							$this->db->insert( "{$this->db->prefix}woocommerce_pos_drawer_transaction", $drawer_data );
							// Get the ID of the inserted row.
							$drawer_id     = $this->db->insert_id;
							$drawer_status = get_option( '_pos_auto_drawer_close', 'enable' );
							if ( 'enable' === $drawer_status ) {
								$this->send_drawer_mail( $drawer_id );
							}
						}
					}
				}
			}
		}

		return $drawer_data;
	}

	/**
	 * Check HPOS is enabled.
	 *
	 * @return bool $bool HPOS status.
	 */
	private function hpos_enabled() {
		$bool = false;
		if ( wc_get_container()->get( CustomOrdersTableController::class )->custom_orders_table_usage_is_enabled() ) {
			$bool = true;
		}
		return $bool;
	}

	/**
	 * Sends an email notification related to a drawer.
	 *
	 * This function retrieves drawer data by its ID and sends an email notification
	 * using the `wkwcpos_drawer_email` action hook. The email is sent to the admin email
	 * address specified in the WordPress settings.
	 *
	 * @param int $drawer_id The ID of the drawer for which the email notification is being sent.
	 *
	 * @return void This function does not return any value.
	 */
	private function send_drawer_mail( $drawer_id ) {
		$drawer_helper = new Drawer\WKWCPOS_Drawer_Helper();
		$drawer_data   = $drawer_helper->wkwcpos_get_all_drawers_data_by_id( $drawer_id );
		if ( ! empty( $drawer_data ) ) {
			$drawer_data                 = $drawer_data[0];
			$drawer_data['sender_email'] = get_option( 'admin_email', '' );
			$drawer_data['admin_email']  = get_option( 'admin_email', '' );
			do_action( 'wkwcpos_drawer_email', $drawer_data );
		}
	}



	/**
	 * Render data in table format.
	 *
	 * @param array  $data Table data.
	 * @param string $label Label.
	 *
	 * @return void
	 */
	private function render_table_data( $data, $label = '' ) {
		?>
		<html>
			<head>
				<style>
				table {
					font-family: arial, sans-serif;
					border-collapse: collapse;
					width: 100%;
				}

				td, th {
					border: 1px solid #dddddd;
					text-align: left;
					padding: 8px;
					width: 50%;
				}

				tr:nth-child(even) {
					background-color: #eee;
				}
				</style>
			</head>
			<body>
				<table>
					<?php if ( $label ) : ?>
					<thead>
						<tr>
							<th colspan="2" style="text-align: center;"><?php echo esc_html( $label ); ?></th>
						</tr>
					</thead>
					<?php endif; ?>
					<tbody>
						<?php
						if ( ! empty( $data ) ) {
							foreach ( $data as $key => $value ) {
								?>
								<tr>
									<td><?php echo esc_html( ucwords( str_replace( '_', ' ', $key ) ) ); ?></td>
									<td><?php echo esc_html( $value ); ?></td>
								</tr>
								<?php
							}
						}
						?>
					</tbody>
				</table>
				<br/>
				<br/>
			</body>
		</html>

		<?php
	}
}

new WC_POS_Cron();
