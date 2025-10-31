// Add Print Button to Hold Orders
(function () {
    'use strict';

    // console.log('🖨️ Hold Order Print Button - Initializing...');

    function addPrintButtonsToHoldOrders() {
        const holdOrders = document.querySelectorAll('.postabContainer.hold-sale .hold-section .order-display');

        if (holdOrders.length === 0) {
            // console.log('⏳ No hold orders found yet...');
            return;
        }

        holdOrders.forEach(function (orderCard) {
            const actionDiv = orderCard.querySelector('.order-display-action');

            if (!actionDiv) {
                console.error('❌ No action div found');
                return;
            }

            // Skip if print button already exists
            if (actionDiv.querySelector('.print-hold')) {
                return;
            }

            // Create print button (matching the style of Add/Delete buttons)
            const printButton = document.createElement('button');
            printButton.name = 'print';
            printButton.type = 'button';
            printButton.className = 'print-hold primary';
            printButton.setAttribute('data-action', 'print');
            printButton.style.backgroundColor = '#28a745'; // Green color
            printButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#fff" viewBox="0 0 256 256">
          <path d="M210.67,72H192V32a16,16,0,0,0-16-16H80A16,16,0,0,0,64,32V72H45.33A13.34,13.34,0,0,0,32,85.33v88a13.34,13.34,0,0,0,13.33,13.34H64v24a16,16,0,0,0,16,16h96a16,16,0,0,0,16-16v-24h18.67A13.34,13.34,0,0,0,224,173.33v-88A13.34,13.34,0,0,0,210.67,72ZM80,32h96V72H80Zm96,179.33H80v-40h96Zm32-38a2.67,2.67,0,0,1-2.67,2.67H192v-24a16,16,0,0,0-16-16H80a16,16,0,0,0-16,16v24H45.33a2.67,2.67,0,0,1-2.66-2.67v-88A2.67,2.67,0,0,1,45.33,82.67H210.67a2.67,2.67,0,0,1,2.66,2.66ZM184,116a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h8A8,8,0,0,1,184,116Z"></path>
        </svg>
        Print
      `;
            printButton.onclick = function () {
                const orderData = extractOrderData(orderCard)
                printHoldOrder(orderData);
            };

            const deleteButton = actionDiv.querySelector('.delete-hold');
            if (deleteButton) {
                actionDiv.insertBefore(printButton, deleteButton);
            } else {
                actionDiv.appendChild(printButton);
            }

            // console.log('✅ Print button added to order card');
        });
    }

    function extractOrderData(orderCard) {
        const data = {
            date: '',
            time: '',
            note: '',
            items: []
        };

        try {

            const dateEl = orderCard.querySelector('.hold-date');
            if (dateEl) {
                data.date = dateEl.textContent.trim();
            }


            const timeEl = orderCard.querySelector('.hold-time');
            if (timeEl) {
                data.time = timeEl.textContent.trim();
            }


            const noteEl = orderCard.querySelector('.hold-note p');
            if (noteEl) {
                data.note = noteEl.textContent.trim();
            }

            // Get items from table
            const tableRows = orderCard.querySelectorAll('.table-responsive tbody tr');



            tableRows.forEach(function (row) {
                const cells = row.querySelectorAll('td');
                if (cells.length >= 2) {
                    data.items.push({
                        name: cells[0].textContent.trim(),
                        quantity: cells[1].textContent.trim()
                    });
                }
            });

        } catch (e) {
            console.error('❌ Error extracting order data:', e);
        }

        return data;
    }

    function printHoldOrder(orderData) {
        const printWindow = window.open('', '_blank', 'width=800,height=600');

        if (!printWindow) {
            alert('Please allow popups to print');
            return;
        }


        let itemsHTML = '';
        let totalQuantity = 0;
        orderData.items.forEach(function (item) {
            itemsHTML += `
        <tr>
          <td>${item.name}</td>
          <td style="text-align: center">${item.quantity}</td>
          <td style="text-align: right">-</td>
        </tr>
      `;
            // Try to extract numeric quantity for total
            const qtyMatch = item.quantity.match(/(\d+)/);
            if (qtyMatch) {
                totalQuantity += parseInt(qtyMatch[1]);
            }
        });

        const cashierName = localStorage.getItem('pos_cashier_name') || 'N/A';
        const note = orderData.note || '';

        const printContent = `
      <!DOCTYPE html>
        <html>
        <head>
            <title>Order Receipt</title>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
            <link
                href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
                rel="stylesheet"
            />
            <style>
                body {
                    font-family: "Poppins", sans-serif;
                    padding: 20px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .title {
                    text-align: center;
                    margin-bottom: 10px;
                    font-size: 14px;
                }
                .logo {
                    width: 100px;
                    aspect-ratio: 1/1;
                    object-fit: cover;
                }
                .logo-container {
                    display: flex;
                    flex-direction: column;
                    width: 100%;
                    justify-content: center;
                    align-items: center;
                    margin: 20px 0;
                }
                .info {
                    text-align: center;
                    margin-bottom: 20px;
                    padding: 15px;
                    background-color: #f8f9fa;
                    border-radius: 8px;
                }
                .info-row {
                    margin: 5px 0;
                    font-size: 14px;
                }
                .divider {
                    width: 100%;
                    border-bottom: 2px solid #dee2e6;
                    margin: 20px 0;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }
                th {
                    border-top: 3px dashed gray;
                    border-bottom: 3px dashed gray;
                    padding: 12px;
                    text-align: left;
                    font-weight: bold;
                }
                td {
                    padding: 10px 12px;
                    border-bottom: 1px solid #dee2e6;
                }
                tr:nth-child(even) {
                    background-color: #f8f9fa;
                }
                .summary {
                    margin-top: 20px;
                    padding: 15px;
                    border-radius: 8px;
                    text-align: right;
                }
                .footer {
                    text-align: center;
                    margin-top: 30px;
                    padding-top: 20px;
                    border-top: 2px solid #dee2e6;
                    font-size: 12px;
                    color: #6c757d;
                }
                @media print {
                    body {
                        padding: 0;
                    }
                    .info {
                        background-color: #f0f0f0;
                    }
                }
            </style>
        </head>
        <body>
            <p class="title">Order Receipt</p>
            <div class="logo-container">
                <img
                    src="https://s3-media0.fl.yelpcdn.com/bphoto/P2XAZy3Wxp3vuHzlgOA82w/348s.jpg"
                    class="logo"
                />
                <h2>Zayar Restaurant</h2>
            </div>

            <div class="divider"></div>

            <div class="info">
                <div class="info-row">
                    <strong>Date:</strong> ${new Date().toLocaleDateString()}
                </div>
                <div class="info-row">
                    <strong>Time:</strong> ${new Date().toLocaleTimeString()}
                </div>
            </div>

            <div class="divider"></div>

            <div class="receipt-info">
                <p><strong>Cashier</strong>: ${cashierName}</p>
                ${note ? `<div class="note"><strong>Note:</strong> ${note}</div>` : ''}
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th style="text-align: center; width: 120px">Quantity</th>
                        <th style="text-align: right; width: 120px">Price</th>
                    </tr>
                </thead>
                <tbody>
                    ${itemsHTML}
                </tbody>
            </table>

            <div class="summary">
                <p><strong>Total Items: ${totalQuantity}</strong></p>
            </div>

            <div class="footer">
                <p><strong>Thank you for your business!</strong></p>
                <p>Printed on: ${new Date().toLocaleString()}</p>
            </div>
        </body>
        </html>
    `;

        printWindow.document.write(printContent);
        printWindow.document.close();

        printWindow.onload = function () {
            printWindow.print();
            printWindow.onafterprint = function () {
                printWindow.close();
            };
        };
    }

    function extractCartItems() {
        const cartItems = [];
        const items = document.querySelectorAll('.cart-table ul li');

        items.forEach(function (item) {
            try {
                const productNameEl = item.querySelector('.p_name b');
                const quantityEl = item.querySelector('.order-product-quantity');
                const priceEl = item.querySelector('.half-wrapper .item-wrap span');

                if (productNameEl) {
                    const cartItem = {
                        name: productNameEl.textContent.trim(),
                        quantity: quantityEl ? quantityEl.textContent.trim() : '',
                        price: priceEl ? priceEl.textContent.trim() : '',
                        timestamp: new Date().toISOString()
                    };

                    cartItems.push(cartItem);
                }
            } catch (e) {
                console.error('❌ Error extracting cart item:', e);
            }
        });

        return cartItems;
    }

    function saveCartToLocalStorage() {
        const cartItems = extractCartItems();

        if (cartItems.length > 0) {
            localStorage.setItem('pos_cart_items', JSON.stringify(cartItems));
            console.log('💾 Cart saved to localStorage:', cartItems);
        } else {
            // Clear localStorage if cart is empty
            localStorage.removeItem('pos_cart_items');
            console.log('🗑️ Cart cleared from localStorage');
        }
    }

    function printCartFromLocalStorage() {
        const savedCart = localStorage.getItem('pos_cart_items');

        if (!savedCart) {
            console.error('⚠️ No cart data found in localStorage');
            return;
        }

        try {
            const cartItems = JSON.parse(savedCart);

            if (cartItems.length === 0) {
                console.error('⚠️ Cart is empty');
                return;
            }

            const printWindow = window.open('', '_blank', 'width=800,height=600');

            if (!printWindow) {
                alert('Please allow popups to print');
                return;
            }

            // Build items HTML
            let itemsHTML = '';
            let totalQuantity = 0;

            cartItems.forEach(function (item) {
                itemsHTML += `
                    <tr>
                        <td>${item.name}</td>
                        <td style="text-align: center">${item.quantity}</td>
                        <td style="text-align: right">${item.price}</td>
                    </tr>
                `;

                // Try to extract numeric quantity for total
                const qtyMatch = item.quantity.match(/(\d+)/);
                if (qtyMatch) {
                    totalQuantity += parseInt(qtyMatch[1]);
                }
            });

            // Get cashier name and note from localStorage
            const cashierName = localStorage.getItem('pos_cashier_name') || 'N/A';
            const orderNote = localStorage.getItem('pos_order_note') || '';

            const printContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Order Receipt</title>
                    <link rel="preconnect" href="https://fonts.googleapis.com" />
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
                    <link
                        href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
                        rel="stylesheet"
                    />
                    <style>
                        body {
                            font-family: "Poppins", sans-serif;
                            padding: 20px;
                            max-width: 800px;
                            margin: 0 auto;
                        }
                        .title {
                            text-align: center;
                            margin-bottom: 10px;
                            font-size: 14px;
                        }
                        .logo {
                            width: 100px;
                            aspect-ratio: 1/1;
                            object-fit: cover;
                        }
                        .logo-container {
                            display: flex;
                            flex-direction: column;
                            width: 100%;
                            justify-content: center;
                            align-items: center;
                            margin: 20px 0;
                        }
                        .info {
                            text-align: center;
                            margin-bottom: 20px;
                            padding: 15px;
                            background-color: #f8f9fa;
                            border-radius: 8px;
                        }
                        .info-row {
                            margin: 5px 0;
                            font-size: 14px;
                        }
                        .divider {
                            width: 100%;
                            border-bottom: 2px solid #dee2e6;
                            margin: 20px 0;
                        }
                        table {
                            width: 100%;
                            border-collapse: collapse;
                            margin: 20px 0;
                        }
                        th {
                            border-top: 3px dashed gray;
                            border-bottom: 3px dashed gray;
                            padding: 12px;
                            text-align: left;
                            font-weight: bold;
                        }
                        td {
                            padding: 10px 12px;
                            border-bottom: 1px solid #dee2e6;
                        }
                        tr:nth-child(even) {
                            background-color: #f8f9fa;
                        }
                        .summary {
                            margin-top: 20px;
                            padding: 15px;
                            border-radius: 8px;
                            text-align: right;
                        }
                        .footer {
                            text-align: center;
                            margin-top: 30px;
                            padding-top: 20px;
                            border-top: 2px solid #dee2e6;
                            font-size: 12px;
                            color: #6c757d;
                        }
                        @media print {
                            body {
                                padding: 0;
                            }
                            .info {
                                background-color: #f0f0f0;
                            }
                        }
                    </style>
                </head>
                <body>
                    <p class="title">Order Receipt</p>
                    <div class="logo-container">
                        <img
                            src="https://s3-media0.fl.yelpcdn.com/bphoto/P2XAZy3Wxp3vuHzlgOA82w/348s.jpg"
                            class="logo"
                        />
                        <h2>Zayar Restaurant</h2>
                    </div>

                    <div class="divider"></div>

                    <div class="info">
                        <div class="info-row">
                            <strong>Date:</strong> ${new Date().toLocaleDateString()}
                        </div>
                        <div class="info-row">
                            <strong>Time:</strong> ${new Date().toLocaleTimeString()}
                        </div>
                    </div>

                    <div class="divider"></div>

                    <div class="receipt-info">
                        <p><strong>Cashier</strong>: ${cashierName}</p>
                        ${orderNote ? `<div class="note"><strong>Note:</strong> ${orderNote}</div>` : ''}
                    </div>

                    <table>
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th style="text-align: center; width: 120px">Quantity</th>
                                <th style="text-align: right; width: 120px">Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsHTML}
                        </tbody>
                    </table>

                    <div class="summary">
                        <p><strong>Total Items: ${totalQuantity}</strong></p>
                    </div>

                    <div class="footer">
                        <p><strong>Thank you for your business!</strong></p>
                        <p>Printed on: ${new Date().toLocaleString()}</p>
                    </div>
                </body>
                </html>
            `;

            printWindow.document.write(printContent);
            printWindow.document.close();

            printWindow.onload = function () {
                printWindow.print();
                printWindow.onafterprint = function () {
                    printWindow.close();
                    // Clear localStorage after printing
                    localStorage.removeItem('pos_cart_items');
                    localStorage.removeItem('pos_order_note');
                    console.log('✅ Cart printed and localStorage cleared');
                };
            };

        } catch (e) {
            console.error('❌ Error printing cart:', e);
        }
    }

    function watchOrderNoteInput() {
        // Use event delegation to watch for input changes
        document.body.addEventListener('input', function (e) {
            // Check if the input is the order note input field
            if (e.target.tagName === 'INPUT' &&
                e.target.type === 'text' &&
                e.target.closest('.jconfirm-content')) {

                const note = e.target.value.trim();
                localStorage.setItem('pos_order_note', note);
                console.log('📝 Note auto-saved to localStorage:', note);
            }
        });

        // console.log('👀 Watching for Order Note input changes');
    }

    function watchOrderNoteButton() {
        // Use event delegation to catch when confirm button is clicked
        document.body.addEventListener('click', function (e) {
            // Check if clicked element is the Confirm button in order note dialog
            if (e.target.tagName === 'BUTTON' &&
                e.target.classList.contains('pos-btn-primary') &&
                e.target.textContent.trim() === 'Order Note') {

                setTimeout(function () {
                    printCartFromLocalStorage();
                }, 300);
            }
        });
    }

    function saveCashierName() {
        const cashierName = document.querySelector('.menu-cashier ul li').innerText
        localStorage.setItem('pos_cashier_name', cashierName);
        // console.log('💾 Cashier name saved to localStorage:', cashierName);

    }

    function trackCart() {
        const cart = document.querySelector('.cart-table');

        if (!cart) {
            return;
        }

        const observer = new MutationObserver(mutations => {
            let shouldSave = false;

            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        if (node.tagName === 'UL') {
                            shouldSave = true;
                        }
                        if (node.tagName === 'LI') {
                            shouldSave = true;
                        }
                    }
                });

                mutation.removedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        if (node.tagName === 'LI') {
                            // console.log('🛒 Cart changed - Item removed');
                            shouldSave = true;
                        }
                    }
                });
            });

            if (shouldSave) {
                setTimeout(saveCartToLocalStorage, 100);
            }
        });

        observer.observe(cart, {
            childList: true,
            subtree: true
        });

        // Save initial cart state
        saveCartToLocalStorage();
    }

    function setDefaultDateRange() {
        // Check if we're on the reports page
        const currentPath = window.location.pathname;
        if (!currentPath.includes('/pos/reports')) {
            console.log('⏭️ Not on reports page, skipping date range setup');
            return;
        }

        // Wait for date picker to be available
        const datePickerToggle = document.querySelector('.rs-picker-toggle');

        if (!datePickerToggle) {
            console.log('⏳ Date picker not found yet...');
            return;
        }

        console.log('📅 Setting date range to today on reports page...');

        try {
            // Click the date picker to open it
            datePickerToggle.click();

            // Wait for the picker to open
            setTimeout(function () {
                const todayButton = document.querySelector('body > div.rs-anim-fade.rs-anim-in.placement-bottom-start.rs-picker-daterange-menu.rs-picker-menu > div > div > div > div.rs-picker-toolbar.rs-stack > div:nth-child(1) > div > div:nth-child(1) > button');
                if (todayButton) {
                    console.log('✅ Clicked "Today" preset button');
                    todayButton.click();
                } else {
                    console.error('❌ "Today" preset button not found');
                }
                setTimeout(function () {
                    const filterButton = document.querySelector('.wkreport-filter-btn');
                    if (filterButton) {
                        filterButton.click();
                    }
                }, 500);
            }, 300);

        } catch (e) {
            console.error('❌ Error setting date range:', e);
        }
    }

    function watchForRouteChanges() {
        let lastPath = window.location.pathname;

        // Check for route changes periodically
        setInterval(function () {
            const currentPath = window.location.pathname;

            if (currentPath !== lastPath) {
                console.log('🔄 Route changed from', lastPath, 'to', currentPath);
                lastPath = currentPath;

                // If we navigated to reports page, set date range
                if (currentPath.includes('/pos/reports')) {
                    console.log('📊 Navigated to reports page');
                    setTimeout(setDefaultDateRange, 1000);
                    setTimeout(setDefaultDateRange, 2000);
                }
            }
        }, 500);

        // Also listen for popstate events (browser back/forward)
        window.addEventListener('popstate', function () {
            console.log('🔙 Browser navigation detected');
            setTimeout(function () {
                if (window.location.pathname.includes('/pos/reports')) {
                    setDefaultDateRange();
                }
            }, 1000);
        });

        console.log('👀 Watching for route changes to /pos/reports');
    }

    function init() {
        setTimeout(addPrintButtonsToHoldOrders, 500);
        setTimeout(addPrintButtonsToHoldOrders, 1500);
        setTimeout(addPrintButtonsToHoldOrders, 3000);

        // Save cashier name on page load
        setTimeout(saveCashierName, 500);

        // Watch for route changes and set date range on reports page
        watchForRouteChanges();

        // Set default date range for reports page on initial load
        setTimeout(setDefaultDateRange, 1000);
        setTimeout(setDefaultDateRange, 2000);

        // Watch for Order Note input changes (auto-save)
        watchOrderNoteInput();

        // Watch for Order Note confirm button clicks
        watchOrderNoteButton();

        // Watch for DOM changes (when hold orders are loaded/updated)
        const observer = new MutationObserver(function (mutations) {
            addPrintButtonsToHoldOrders();
            trackCart();
            saveCashierName();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
