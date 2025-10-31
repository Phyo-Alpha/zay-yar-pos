<?php


/**

 * The base configuration for WordPress

 *

 * The wp-config.php creation script uses this file during the installation.

 * You don't have to use the website, you can copy this file to "wp-config.php"

 * and fill in the values.

 *

 * This file contains the following configurations:

 *

 * * Database settings

 * * Secret keys

 * * Database table prefix

 * * ABSPATH

 *

 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/

 *

 * @package WordPress

 */


// ** Database settings - You can get this info from your web host ** //

/** The name of the database for WordPress */

define('DB_NAME', 'riocashb_WPRGR');


/** Database username */

define('DB_USER', 'riocashb_WPRGR');


/** Database password */

define('DB_PASSWORD', '/D*2u3E)fXVZG]@dn');


/** Database hostname */

define('DB_HOST', 'localhost:3308');


/** Database charset to use in creating database tables. */

define('DB_CHARSET', 'utf8');


/** The database collate type. Don't change this if in doubt. */

define('DB_COLLATE', '');

define('WP_HOME', 'http://zayarpos.lionking-group.local');
define('WP_SITEURL', 'http://zayarpos.lionking-group.local');


/**#@+

 * Authentication unique keys and salts.

 *

 * Change these to different unique phrases! You can generate these using

 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.

 *

 * You can change these at any point in time to invalidate all existing cookies.

 * This will force all users to have to log in again.

 *

 * @since 2.6.0

 */

define('AUTH_KEY', '1cd2f010ee9fc5c1f07971b01ddb65146d552f00c553ff4b3a66196498291454');

define('SECURE_AUTH_KEY', '42e1fa46d212fbc229a20a9f4ad5648580b9a58402c37accf11f78f70cbaa74f');

define('LOGGED_IN_KEY', '57ce1fa724a72fc69991e9c44a803010349bb4cdda001ca0ddb2d101bf7b3929');

define('NONCE_KEY', '5694220701f1f053df3367ede84ece56fed7cca78ff9973e6064304647136fca');

define('AUTH_SALT', 'cf80974ff71ae23a0d3435998de0f8a725f1727fedc3684aa2c73624b5061e01');

define('SECURE_AUTH_SALT', '19b2d199cc39d95578f49e358a3ad902c762911affc45cbf3e9856db0e90325e');

define('LOGGED_IN_SALT', '008b26d3390cf8feba973476b3fed804e1f54f537dbba7cf03a19b85cbe853cd');

define('NONCE_SALT', '253daaf5ab94039334f5ce4dddedbf634d5278c91c55781cf33d39e7ce90bee9');


/**#@-*/


/**

 * WordPress database table prefix.

 *

 * You can have multiple installations in one database if you give each

 * a unique prefix. Only numbers, letters, and underscores please!

 *

 * At the installation time, database tables are created with the specified prefix.

 * Changing this value after WordPress is installed will make your site think

 * it has not been installed.

 *

 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix

 */

$table_prefix = 'QBI_';

define('WP_CRON_LOCK_TIMEOUT', 120);

define('AUTOSAVE_INTERVAL', 300);

define('WP_POST_REVISIONS', 20);

define('EMPTY_TRASH_DAYS', 7);

define('WP_AUTO_UPDATE_CORE', true);


/**

 * For developers: WordPress debugging mode.

 *

 * Change this to true to enable the display of notices during development.

 * It is strongly recommended that plugin and theme developers use WP_DEBUG

 * in their development environments.

 *

 * For information on other constants that can be used for debugging,

 * visit the documentation.

 *

 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/

 */

define('WP_DEBUG', false);


/* Add any custom values between this line and the "stop editing" line. */




define('WP_ENVIRONMENT_TYPE', 'local');
/* That's all, stop editing! Happy publishing. */


/** Absolute path to the WordPress directory. */

if (! defined('ABSPATH')) {

    define('ABSPATH', __DIR__ . '/');
}


/** Sets up WordPress vars and included files. */

require_once ABSPATH . 'wp-settings.php';
