import React from "react";
import "./../scss/app.scss";
import { addFilter } from "@wordpress/hooks";
import WhatsAppGroup from "./components/whatsapp-group";
import WkpossrgwOrder from "./components/order/order.jsx";
import WkpossrgwCustomer from "./components/customer/customer.jsx";

if (wkpossrgwObj.configs.wkpossrgw_order_receipt_to_client === "enable") {
    addFilter(
        "wkwcpos_add_after_print_invoice_button",
        "wk-pos-srgw",
        (data, order) => {
            return (
                <>
                    {data}
                    <WkpossrgwOrder orderData={order}></WkpossrgwOrder>
                </>
            );
        },
    );
}

if (wkpossrgwObj.configs.wkpossrgw_whatsapp_message_to_client === "enable") {
    addFilter(
        "wkwcpos_add_custom_action_to_custom_actions",
        "wk-pos-srgw",
        (data, customer, parent) => {
            return (
                <>
                    {data}
                    <WkpossrgwCustomer
                        customerData={customer}
                    ></WkpossrgwCustomer>
                </>
            );
        },
    );
}

if (wkpossrgwObj.configs.wkpossrgw_message_to_multiple_client === "enable") {
    addFilter("wkwcpos_menus_list", "wk-pos-srgw", (menu, page) => {
        let WkpossrgwMenuClass = "";
        if (page.props.page.name === "whatsapp-group") {
            WkpossrgwMenuClass = "wkwcpos-menu-list pos-active";
        } else {
            WkpossrgwMenuClass = "wkwcpos-menu-list";
        }

        menu.push({
            to: wkpossrgwObj.pos_url + "/whatsapp-group",
            classname: WkpossrgwMenuClass,
            icon: (
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="var(--text-color)"
                    viewBox="0 0 256 256"
                >
                    <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
                </svg>
            ),
            text: wkpossrgwObj.translations.wkpossrgw_wmform_group_wmessage,
        });
        return menu;
    });

    addFilter("wkwcpos_pages_list", "wk-pos-srgw", (pages) => {
        pages = pages.concat([
            {
                name: "whatsapp-group",
                path: "/pos/whatsapp-group",
                component: WhatsAppGroup,
            },
        ]);

        return pages;
    });
}
