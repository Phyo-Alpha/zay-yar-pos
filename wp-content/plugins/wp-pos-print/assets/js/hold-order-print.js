// Add Print Button to Hold Orders
(function () {
    'use strict';

    console.log('🖨️ Hold Order Print Button - Initializing...');
    console.log('Woo Commerce POS Print Plugin is active');

    function addPrintButtonsToHoldOrders() {
        const holdOrders = document.querySelectorAll('.postabContainer.hold-sale .hold-section .order-display');

        if (holdOrders.length === 0) {
            console.log('⏳ No hold orders found yet...');
            return;
        }

        holdOrders.forEach(function (orderCard) {
            const actionDiv = orderCard.querySelector('.order-display-action');

            if (!actionDiv) {
                console.log('❌ No action div found');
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

            console.log('✅ Print button added to order card');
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
        orderData.items.forEach(function (item) {
            itemsHTML += `
        <tr>
          <td>${item.name}</td>
          <td style="text-align: center">${item.quantity}</td>
        </tr>
      `;
        });

        const printContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Hold Order</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
            max-width: 800px;
            margin: 0 auto;
          }
          h1 {
            text-align: center;
            margin-bottom: 10px;
            font-size: 24px;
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
          .note-section {
            margin: 20px 0;
            padding: 15px;
            background-color: #fff3cd;
            border-left: 4px solid #ffc107;
            border-radius: 4px;
          }
          .note-section h3 {
            margin-top: 0;
            color: #856404;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
          }
          th {
            background-color: #343a40;
            color: white;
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
          .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 2px solid #dee2e6;
            font-size: 12px;
            color: #6c757d;
          }
          @media print {
            body { padding: 0; }
            .info { background-color: #f0f0f0; }
          }
        </style>
      </head>
      <body>
        <h1>Order Receipt</h1>

        <div class="info">
          <div class="info-row"><strong>Date:</strong> ${orderData.date}</div>
          <div class="info-row"><strong>Time:</strong> ${orderData.time}</div>
        </div>

        ${orderData.note ? `
          <div class="note-section">
            <h3>📝 Note</h3>
            <p>${orderData.note}</p>
          </div>
        ` : ''}

        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th style="text-align: center; width: 100px;">Quantity</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHTML}
          </tbody>
        </table>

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

    function init() {
        setTimeout(addPrintButtonsToHoldOrders, 500);
        setTimeout(addPrintButtonsToHoldOrders, 1500);
        setTimeout(addPrintButtonsToHoldOrders, 3000);

        // Watch for DOM changes (when hold orders are loaded/updated)
        const observer = new MutationObserver(function (mutations) {
            addPrintButtonsToHoldOrders();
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
