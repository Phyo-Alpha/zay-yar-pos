/**
 * POS Admin Default Date Range Script
 * Sets the default date range to today when the reports page loads
 */

(function () {
    'use strict';

    // Check if we're on the WordPress admin POS reports page
    function isAdminReportsPage() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('page') === 'wc-pos-reports';
    }

    function setDefaultDateRangeToToday() {
        if (!isAdminReportsPage()) {
            console.log('⏭️ Not on admin reports page');
            return;
        }

        console.log('📅 Admin Reports Page - Setting default date range to today...');

        // Wait for the date picker to be available
        const maxAttempts = 20;
        let attempts = 0;

        const checkForDatePicker = setInterval(function () {
            attempts++;

            const datePickerToggle = document.querySelector('.rs-picker-toggle');

            if (datePickerToggle) {
                clearInterval(checkForDatePicker);

                // Get current value
                const currentValue = datePickerToggle.textContent.trim();
                const today = new Date().toISOString().split('T')[0];

                console.log('📅 Found date picker with value:', currentValue);

                // Wait a bit more to ensure React has fully initialized
                setTimeout(function () {
                    // Click to open the picker
                    datePickerToggle.click();

                    setTimeout(function () {
                        // Try to find and click the "Today" button
                        const todayButton = document.querySelector('body > div.rs-anim-fade.rs-anim-in.placement-bottom-start.rs-picker-daterange-menu.rs-picker-menu > div > div > div > div.rs-picker-toolbar.rs-stack > div:nth-child(1) > div > div:nth-child(1) > button');

                        if (todayButton) {
                            todayButton.click();
                            console.log('✅ Clicked "Today" button in admin reports');

                            // Click filter button after setting date
                            setTimeout(function () {
                                const filterButton = document.querySelector('.wkreport-filter-btn');
                                if (filterButton) {
                                    filterButton.click();
                                    console.log('✅ Clicked Filter button in admin reports');
                                }
                            }, 500);
                        } else {
                            console.error('❌ "Today" button not found in admin reports');
                            // Close the picker if we can't find the button
                            datePickerToggle.click();
                        }
                    }, 300);
                }, 500);

            } else if (attempts >= maxAttempts) {
                clearInterval(checkForDatePicker);
                console.log('⏳ Date picker not found after', maxAttempts, 'attempts');
            }
        }, 500);
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            setTimeout(setDefaultDateRangeToToday, 1000);
        });
    } else {
        setTimeout(setDefaultDateRangeToToday, 1000);
    }

})();
