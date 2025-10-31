=== WK Plugin Updates ===
Contributors: Webkul
Tested up to: 6.8
Requires PHP: 7.4
Tested up to PHP: 8.3
WC tested up to: 9.9
WPML Compatible: yes
Multisite Compatible: yes
Tags: webkul plugins, updates, real-time update

It provides real-time plugin update push notification on plugin listing page in admin.

== Installation ==

1. Open terminal for the root of the plugin in which you are adding this submodule.
2. Add submodule using git command. `git submodule add {repo link}`
3. Copy the autoload file from any implemented module like Group Buy, Wallet system etc.
4. Add a plugin header * WKPU_Updates: {latest version}.
5. You will start receiving real-time plugin update notification.

== Frequently Asked Questions ==
No questions asked yet

== Feel free to do so. ==
For any Query please generate a ticket at https://webkul.com/ticket/

== 1.3.0 (2025-06-25) ==
Deleted: The update plugin data and transient on updating a new webkul plugin to remove the upgrade notice.
Fixed: Notice for deleted plugin when transient updates.

== 1.2.0 (2025-04-24) ==
Updated: Background class names to meet Envato standards.

== 1.1.2 (2025-04-14) ==
Fixed: Notice during transient update for plugin data.
Fixed: Showing plugin update notices even after uploading the latest version plugin zip.

== 1.1.1 (2025-02-24) ==
Fixed: Showing plugin update notices even after uploading the latest version plugin zip.

== 1.1.0 (25-01-30) ==
Fixed: Security issues and nonce verifications.

== 1.0.7 (24-11-28) ==
Changed: Frequency to collect updated data from the server every day.
Changed: Hook to trigger the collect updated plugin information on the admin plugins page only.

== 1.0.6 (24-11-25) ==
Fixed: View details button not showing until the plugin data indexing not completed.
Removed: Excessive logging for avoiding large log files.

== 1.0.5 (24-11-05) ==
Added: Minified assets to be loaded for optimization.

== 1.0.4 (24-10-23) ==
Added: Fallback to get data from db if it is not existing in the transient.
Fixed: Issue with View Details not showing when background process is running.
Added: Multisite compatibility for view details popup.

== 1.0.3 (24-10-17) ==
Added:: Background processing for plugin meta updates to reduce plugin page loading time.

== 1.0.2 (24-09-25) ==
Added: Plugin active status data in information footer.
Fixed: Item ID not showing for plugins for which the license is not activated.

== 1.0.1 (24-09-11) ==
Fixed: New version showing in lwdt tracking instead of installed version.

== 1.0.0 (24-09-01) ==
Initial release
