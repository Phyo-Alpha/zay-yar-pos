=== WKWC HPOS ===
Contributors: Webkul
Tested up to: 6.4
Stable tag: 2.1.1
Requires PHP: 7.4
Tested up to PHP: 8.3
WC tested up to: 9.6
WPML Compatible: yes
Multisite Compatible: yes

Tags: webkul hpos, wc-hpos, WooCommerce, hpos.

Provides wrapper function for WC-8 compatibility.

== Installation ==

1. Open terminal for the root of the plugin in which you are adding this submodule.
2. Add submodule using git command. `git submodule add {repo link}`
3. Copy the autoload file from any implemented module like Group Buy, Wallet system etc.
4. Add a plugin header * HPOS Version: {latest version}
5. Now, you can compatibility functions.

== Frequently Asked Questions ==
No questions asked yet

== Feel free to do so. ==
For any Query please generate a ticket at https://webkul.com/ticket/

== 2.1.1 (30-01-25)==
Changed: Change validation for license key.
Added: Implement a transient to validate if a user's domain is registered on our server. If the domain is not registered, remove all associated keys from the database.
Update: WordPress Coding standard according to phpcs-3.8.0
== 2.1.0 (18-04-24)==
fixed: mediaElement issue on admin end.

== 2.0.0 (18-04-24)==
Added: few Improtant Scripts for Enhancing module performance.

== 1.0.2 (23-11-03)==
Reverted: To function based compatibility functions for backward compatibility.

== 1.0.1 (23-10-11)==
Added: Class based wrapper functions.

== 1.0.0 (23-08-29)==
Initial release
