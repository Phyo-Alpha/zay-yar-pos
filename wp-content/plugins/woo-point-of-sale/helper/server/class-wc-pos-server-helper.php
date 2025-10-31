<?php
/**
 * Manage node server helper class file.
 *
 * @version 5.2.0
 * @package WooCommerce Point of Sale
 */

namespace WKWC_POS\Helper\Server;

defined( 'ABSPATH' ) || exit(); // Exit if accessed directly.

use WKWC_POS\Helper\Env;

if ( ! class_exists( 'WC_Pos_Server_Helper' ) ) {
	/**
	 *  Manage node server helper class.
	 */
	class WC_Pos_Server_Helper {
		/**
		 * Instance of the class.
		 *
		 * @var object $instance Instance of the class.
		 */
		protected static $instance = null;

		/**
		 * Check to activate the server tab for setting and starting the server.
		 *
		 * @var bool $server_tab_status Server tab status.
		 */
		private $server_tab_status = false;

		/**
		 * Active plugins list.
		 *
		 * @var array $active_plugins Acitve plugin lists.
		 */
		private array $active_plugins = array();

		/**
		 * Dotenv class instance.
		 *
		 * @var object $dotenv Dotenv class instance.
		 */
		private $dotenv = null;


		/**
		 * Private constructor to prevent creation of class from new keyword.
		 */
		private function __construct() {
			$this->dotenv = Env\WC_Pos_Env_Helper::get_instance();
			$this->get_active_plugins();
		}

		/**
		 * Ensures only one instance of this class is loaded or can be loaded.
		 *
		 * @return object
		 */
		public static function get_instance() {
			if ( ! static::$instance ) {
				static::$instance = new self();
			}
			return static::$instance;
		}

		/**
		 * Get server tab status.
		 */
		public function get_server_tab_status() {
			$this->server_tab_status = ! empty( $this->active_plugins );
			return $this->server_tab_status;
		}

		/**
		 * Get webkul active plugin lists.
		 */
		public function get_active_plugins() {
			if ( empty( $this->active_plugins ) ) {
				$plugins = get_option( 'active_plugins' );
				if ( ! empty( $plugins ) ) {
					foreach ( $plugins as $plugin_file ) {
						$plugin_data = get_file_data(
							WP_PLUGIN_DIR . '/' . $plugin_file,
							array(
								'pos_server' => 'POS Server',
								'author'     => 'Author',
							),
							'plugin'
						);

						if ( isset( $plugin_data['author'] ) && isset( $plugin_data['pos_server'] ) && 'webkul' === strtolower( $plugin_data['author'] ) && 'yes' === $plugin_data['pos_server'] ) {
							array_push( $this->active_plugins, $plugin_file );
						}
					}
				}
			}

			return $this->active_plugins;
		}

		/**
		 * Get node server configuration/details.
		 *
		 * @param bool $cert_key SSL certificate key.
		 * @param bool $private_key SSL private key.
		 *
		 * @return array $server_configuration Server configuration.
		 */
		public function get_server_configuration( $cert_key = true, $private_key = true ) {
			$server_configuration = array(
				'server_address'      => get_option( '_pos_node_server_address', '' ),
				'server_port'         => get_option( '_pos_node_server_port', '' ),
				'server_https_status' => get_option( '_pos_node_server_https_status', 'disable' ),
				'server_timeout'      => get_option( '_pos_node_server_timeout', 8000 ),
			);

			if ( $cert_key ) {
				$server_configuration['server_ssl_cert_key'] = get_option( '_pos_node_server_ssl_cert_key', '' );
			}

			if ( $private_key ) {
				$server_configuration['server_ssl_private_key'] = get_option( '_pos_node_server_ssl_private_key', '' );
			}

			return $server_configuration;
		}

		/**
		 * Process config update for server setup.
		 *
		 * @param string $option_name Option name.
		 * @param mixed  $old_value Option old value.
		 * @param mixed  $value Option value.
		 */
		public function update_server_option_settings( $option_name = '', $old_value = '', $value = '' ) {
			switch ( $option_name ) {
				case '_pos_node_server_ssl_cert_key':
					$uploads        = wp_get_upload_dir();
					$cert_file_path = $uploads['basedir'] . '/pos_node_server/cert.txt';
					if ( ! is_dir( $uploads['basedir'] . '/pos_node_server' ) ) {
						wp_mkdir_p( $uploads['basedir'] . '/pos_node_server' );
					}
					$this->dotenv->put( 'POS_NODE_SERVER_CERT_KEY_FILE', $cert_file_path );
					$fp = fopen( $cert_file_path, 'w' );//phpcs:ignore
					fwrite( $fp, $value );//phpcs:ignore
					fclose( $fp );
					break;
				case '_pos_node_server_ssl_private_key':
					$uploads        = wp_get_upload_dir();
					$cert_file_path = $uploads['basedir'] . '/pos_node_server/private.txt';
					if ( ! is_dir( $uploads['basedir'] . '/pos_node_server' ) ) {
						wp_mkdir_p( $uploads['basedir'] . '/pos_node_server' );
					}
					$this->dotenv->put( 'POS_NODE_SERVER_PRIVATE_KEY_FILE', $cert_file_path );

					$fp = fopen( $cert_file_path, 'w' );//phpcs:ignore
					fwrite( $fp, $value );//phpcs:ignore
					fclose( $fp );
					break;
				case '_pos_node_server_address':
					$this->dotenv->put( 'POS_NODE_SERVER_HOST', $value );
					break;
				case '_pos_node_server_port':
					$site_url = WKWCPOS_SITE_URL;
					$rest_url = rest_url();
					$api_url  = esc_url( "{$rest_url}pos/v1" );
					$this->dotenv->put( 'POS_NODE_SERVER_PORT', $value );
					$this->dotenv->put( 'POS_NODE_API_URL', $api_url );
					$this->dotenv->put( 'POS_NODE_SITE_URL', site_url() );
					break;
				case '_pos_node_server_https_status':
					$this->dotenv->put( 'POS_NODE_SERVER_HTTPS', 'enable' === $value ? 'true' : 'false' );
					break;
			}
		}

		/**
		 * Check node server is running.
		 *
		 * @throws \Exception Server connection errors.
		 *
		 * @return object|string
		 */
		public function check_node_server() {
			try {
				$server_url = 'http' . ( 'enable' === get_option( '_pos_node_server_https_status', '' ) ? 's' : '' ) . '://' . get_option( '_pos_node_server_address' ) . ':' . get_option( '_pos_node_server_port' );

				$remote_response = wp_remote_get(
					$server_url,
					array(
						'headers'   => array(
							'Content-Type' => 'application/json',
						),
						'sslverify' => false,
					)
				); //phpcs:ignore

				if ( is_array( $remote_response ) && ! empty( $remote_response['response'] ) ) {
					return json_decode( $remote_response['body'] );
				} else {
					throw new \Exception( 'server_refused' );
				}
			} catch ( \Exception $error ) {
				return $error->getMessage();
			}
		}

		/**
		 * Connect disconnect node server.
		 *
		 * @throws \Exception Exception error.
		 *
		 * @param string $type Type of handle server like start or stop.
		 */
		public function connect_disconnect_node_server( $type = 'start' ) {
			$response = array(
				'success' => false,
				'message' => '',
				'data'    => array(),
			);

			try {
				// Retrieve disabled functions from the PHP configuration and remove spaces
				$disabled_functions = explode( ',', str_replace( ' ', '', ini_get( 'disable_functions' ) ) );
				$shell_function     = '';

				// Determine the available shell function (either shell_exec or exec)
				if ( ! in_array( 'shell_exec', $disabled_functions, true ) ) {
					$shell_function = 'shell_exec';
				} elseif ( ! in_array( 'exec', $disabled_functions, true ) ) {
					$shell_function = 'exec';
				} else {
					// Throw an exception if both functions are disabled
					throw new \Exception( esc_html__( 'Please enable shell_exec or exec function in your PHP configuration.', 'wc_pos' ) );
				}

				if ( 'start' === $type ) {
					// Check the installed Node.js version
					$node_version_output = $shell_function( 'node -v' );

					if ( ! empty( $node_version_output ) && strpos( $node_version_output, 'not found' ) === false ) {
						$node_version = floatval( str_replace( 'v', '', $node_version_output ) );

						// Ensure the Node.js version is 14 or greater
						if ( $node_version < 14 ) {
							throw new \Exception( esc_html__( 'Your Node.js version is too low. Please upgrade to version 14 or higher!', 'wc_pos' ) );
						}
						$server_debug_mode = get_option( 'wcpos_server_debug', 'disable' );
						// Construct the command to start the Node.js server
						$node_start_command = 'node ' . WK_WC_POS_PLUGIN_FILE . 'assets/server/server.js > /dev/null 2>/dev/null &';
						if ( 'enable' === $server_debug_mode ) {
							$node_start_command = 'node ' . WK_WC_POS_PLUGIN_FILE . 'assets/server/server.js 2>&1';
						}

						$server_output = $shell_function( $node_start_command );
						if ( 'enable' === $server_debug_mode ) {
							throw new \Exception( $server_output );
						}
						// Allow some time for the server to start
						sleep( 3 );

						// Check if the Node.js server is running
						$remote_response = $this->check_node_server();
						if ( 'server_refused' === $remote_response ) {
							throw new \Exception( esc_html__( 'Server connection refused!', 'wc_pos' ) );
						}

						// Server started successfully
						$response['success'] = true;
						$response['data']    = array(
							'status' => isset( $remote_response->status ) ? $remote_response->status : 'ok',
						);
					} else {
						// Node.js is not installed
						throw new \Exception( esc_html__( 'Please install Node.js on your server or contact your hosting provider!', 'wc_pos' ) );
					}
				} else {
					// Construct the URL to close the Node.js server
					$protocol   = ( 'enable' === get_option( '_pos_node_server_https_status', '' ) ) ? 'https' : 'http';
					$server_url = sprintf( '%s://%s:%s/close', $protocol, get_option( '_pos_node_server_address' ), get_option( '_pos_node_server_port' ) );

					// Send the request to close the server
					wp_remote_get(
						$server_url,
						array(
							'headers'   => array( 'Content-Type' => 'application/json' ),
							'sslverify' => false,
						)
					); // phpcs:ignore

					// Allow some time for the server to close
					sleep( 2 );
					$this->check_node_server();

					// Server stopped successfully
					$response['success'] = true;
					$response['data']    = array( 'status' => 'ok' );
				}
			} catch ( \Exception $error ) {
				// Catch any exceptions and store the error message in the response
				$response['message'] = $error->getMessage();
			}

			return $response;
		}



		/**
		 * Add modules files to be execute.
		 *
		 * @param string $file_path File path that you want to require in node.
		 * @param string $socket_callback Socket callback function from the class.
		 * @param string $server_callback Server callback function from the class.
		 * @param bool   $manage_server_action Manage server action.
		 */
		public function add_modules_file( $file_path, $socket_callback = '', $server_callback = '', $manage_server_action = true ) {
			$response = array(
				'error'   => true,
				'message' => '',
			);

			if ( ! empty( $file_path ) && file_exists( $file_path ) ) {
				$exec_files = array();

				$file_info = get_option( '_wkwcpos_node_executable_files_info', array() );
				$file_info = maybe_unserialize( $file_info );

				if ( is_array( $file_info ) ) {
					$is_match = false;
					foreach ( $file_info as $key => $files ) {
						if ( $files['file_path'] === $file_path ) {
							$file_info[ $key ] = array(
								'file_path'       => $file_path,
								'server_callback' => $server_callback,
								'socket_callback' => $socket_callback,
							);

							$is_match = true;
						}
					}

					if ( ! $is_match ) {
						$file_info[] = array(
							'file_path'       => $file_path,
							'server_callback' => $server_callback,
							'socket_callback' => $socket_callback,
						);
					}

					$exec_files = $file_info;
				} else {
					$exec_files = array();
				}

				update_option( '_wkwcpos_node_executable_files_info', $exec_files );
				$node_file_path       = '';
				$node_server_callback = '';
				$node_socket_callback = '';
				if ( ! empty( $exec_files ) ) {
					foreach ( $exec_files as $key => $value ) {
						$node_file_path       .= $value['file_path'];
						$node_server_callback .= $value['server_callback'];
						$node_socket_callback .= $value['socket_callback'];
						if ( end( $exec_files ) !== $value && ! empty( $value['file_path'] ) ) {
							$node_file_path .= ',';
						}
						if ( end( $exec_files ) !== $value && ! empty( $value['server_callback'] ) ) {
							$node_server_callback .= ',';
						}
						if ( end( $exec_files ) !== $value && ! empty( $value['socket_callback'] ) ) {
							$node_socket_callback .= ',';
						}
					}
				}
				$this->dotenv->put( 'POS_NODE_FILE_PATH', $node_file_path );
				$this->dotenv->put( 'POS_NODE_SERVER_CALLBACK', $node_server_callback );
				$this->dotenv->put( 'POS_NODE_SOCKET_CALLBACK', $node_socket_callback );

				if ( $manage_server_action ) {
					$this->connect_disconnect_node_server( 'stop' );
					$this->connect_disconnect_node_server( 'start' );
				}

				$response['error']   = false;
				$response['message'] = esc_html__( 'File info added!', 'wc_pos' );
			} else {
				$response['message'] = esc_html__( 'File path should be a valid path of the file!', 'wc_pos' );
			}

			return $response;
		}

		/**
		 * Set module files in env.
		 */
		public function set_module_files_in_env() {
			$file_info = get_option( '_wkwcpos_node_executable_files_info', array() );

			if ( ! empty( $file_info ) && is_array( $file_info ) ) {
				foreach ( $file_info as $key => $item ) {
					if ( ! empty( $item['file_path'] ) && file_exists( $item['file_path'] ) ) {
						$socket_callback = ! empty( $item['socket_callback'] ) ? $item['socket_callback'] : '';
						$socket_callback = ! empty( $item['server_callback'] ) ? $item['server_callback'] : '';
						$this->add_modules_file( $item['file_path'], $socket_callback, $socket_callback, false );
					}
				}
			}
		}
	}
}
