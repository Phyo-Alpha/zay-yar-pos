import React, { useState, useEffect } from "react";
import InfiniteLoader from "react-window-infinite-loader";
import { POSPostRequest, getToastDuration } from "@wkwcposjs/hash";
import database from "@wkwcposjs/database";
import { FixedSizeList as List } from "react-window";
import { SearchIcon } from "@wkwcposjs/icons/index.jsx";
import { applyFilters } from "@wordpress/hooks";
import { isPagedCustomersExists, setCustomer } from "@actions/customers";
import { CloseIcon } from "./../../action/icons.js";
import "./whatsapp-group.scss";

export const CUSTOMER_OBJ_AFTER_SEARCH = "wkwcpos_customer_obj_after_search";
const { __ } = window.wp.i18n;
const per_page = !!apif_script.customers_per_page
    ? parseInt(apif_script.customers_per_page)
    : 100;

function WhatsAppGroup() {
    const [customers, setCustomers] = useState([]);
    const [scustomers, setsCustomers] = useState([]);
    const [totalCustomers, setTotalCustomers] = useState([]);
    const [loadPage, setloadPage] = useState(0);
    const [loader, setloader] = useState(false);
    const [selectedCustomers, setSelectedCustomers] = useState([]);
    const [whatsappTemplates, setWhatsappTemplates] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState({});

    useEffect(() => {
        database
            .table("pos_configs")
            .get({ key: "total_customers" })
            .then((totalCustomers) => {
                setTotalCustomers(totalCustomers);
            });
        let requestUrl =
            wkpossrgwObj.api_base_url +
            wkpossrgwObj.api_routes.wkpossrgw_get_whatsapp_templates;
        POSPostRequest(requestUrl, {}).then((templates) => {
            if (!!templates?.length && templates.length > 0) {
                setWhatsappTemplates(templates);
            }
        });
    }, []);

    useEffect(() => {
        getCustomers(loadPage).then((data) => {
            if (data.length > 0) {
                setCustomers((prev) => {
                    const newCustomers = [...prev];
                    data.forEach((customer, index) => {
                        if (!newCustomers[loadPage * per_page + index]) {
                            newCustomers[loadPage * per_page + index] =
                                customer;
                        }
                    });
                    let updatedCustomers = [...newCustomers].filter((c) => !!c);
                    return updatedCustomers;
                });
            }
        });
    }, [loadPage]);

    async function getCustomers(page) {
        return new Promise((resolve) => {
            isPagedCustomersExists(page).then((existingCustomers) => {
                if (existingCustomers.length > 0) {
                    resolve(existingCustomers);
                } else {
                    POSPostRequest(
                        wkwcpos_variables.WK_GET_CUSTOMERS_ENDPOINT,
                        { page, per_page },
                    ).then(async (newCustomers) => {
                        if (newCustomers?.length > 0) {
                            await database.pos_customers.bulkPut(newCustomers);
                            const { dispatch } = window.posStore;
                            dispatch(
                                setCustomer({
                                    list: newCustomers,
                                    isFetching: false,
                                    s: "",
                                    scustomer: newCustomers,
                                }),
                            );
                            resolve(newCustomers);
                        } else {
                            resolve([]);
                        }
                    });
                }
            });
        });
    }

    function selectCustomer(ci) {
        if (!!ci?.billing?.phone) {
            let found = selectedCustomers.findIndex((s) => s.id === ci.id);
            if (found === -1) {
                setSelectedCustomers([...selectedCustomers, ci]);
            } else {
                window.posToast.error(
                    __("This user already added.", "wk-pos-srgw"),
                    {
                        id: "wkwcpos-already-added-user",
                        duration: getToastDuration(),
                    },
                );
            }
        } else {
            window.posToast.error(
                __("This user does not contains mobile number.", "wk-pos-srgw"),
                {
                    id: "wkwcpos-mobile-not-present",
                    duration: getToastDuration(),
                },
            );
        }
    }

    const customerRow = ({ index, style }) => {
        const dataSource = scustomers.length > 0 ? scustomers : customers;
        const customer = dataSource[index];
        if (!customer) {
            return null;
        }

        return (
            <div
                style={style}
                className={`wkwcpos-list-item ${
                    customer.billing?.phone ? "" : "wkwcpos-list-item-no-number"
                }`}
                onClick={() => selectCustomer(customer)}
            >
                <>
                    <div className="wkwcpos-list-item-img">
                        <img src={customer.avatar_url} height={50} width={50} />
                    </div>
                    <div className="wkwcpos-list-item-name">
                        <span className="wkwcpos-list-customer-name">
                            {customer.first_name + " " + customer.last_name}
                        </span>
                        <span className="wkwcpos-list-customer-email">
                            {customer.email}
                        </span>
                    </div>
                    <div className="wkwcpos-list-item-number">
                        {!!customer?.billing?.phone
                            ? customer.billing.phone
                            : ""}
                    </div>
                </>
            </div>
        );
    };

    const isItemLoaded = (index) => !!customers[index];

    const loadMoreItems = (startIndex, stopIndex) => {
        const nextPage = Math.ceil((stopIndex + 1) / per_page);
        if (nextPage > loadPage) {
            setloadPage(nextPage);
        }
    };

    async function handleCustomerSearch(e) {
        e.preventDefault();
        const searchInput = e.target.value.trim().toLowerCase();
        const searchCustomers = customers.filter((customer) => {
            const emailMatches = customer.email
                ?.toLowerCase()
                .includes(searchInput);
            const phoneMatches = customer.billing?.phone
                ?.toLowerCase()
                .includes(searchInput);

            return emailMatches || phoneMatches;
        });

        if (searchCustomers.length === 0) {
            await POSPostRequest(
                wkwcpos_variables.WK_GET_CUSTOMERS_SEARCH_ENDPOINT,
                {
                    search: searchInput,
                },
            ).then((searchedCustomers) => {
                let customerObj = applyFilters(
                    CUSTOMER_OBJ_AFTER_SEARCH,
                    {
                        list: [...customers, ...searchedCustomers],
                        isFetching: false,
                        s: searchInput,
                        scustomer: searchedCustomers,
                    },
                    searchInput,
                    customers,
                );
                const { dispatch } = window.posStore;
                dispatch(setCustomer(customerObj));
                setsCustomers(searchedCustomers);
            });
        } else {
            setsCustomers(searchCustomers);
        }
    }

    function handleRemoveCustomer(id) {
        if (selectedCustomers.length > 0) {
            let restCustomer = selectedCustomers.filter((c) => c.id !== id);
            setSelectedCustomers(restCustomer);
        }
    }

    function handleTemplateChange(e) {
        const templateId = e.target.value;
        let stemplate = whatsappTemplates.filter((t) => t.id === templateId);
        stemplate[0] && setSelectedTemplate(stemplate[0]);
    }

    function handleSubmit() {
        setloader(true);
        let requestUrl =
            wkpossrgwObj.api_base_url +
            wkpossrgwObj.api_routes.wkpossrgw_send_bulk_message;
        let data = {
            customers: [],
            message: "",
        };
        let whatsappTemplate = document.querySelector(
            ".wkpossrgw-whatsapp-template",
        );

        if (!!whatsappTemplate && whatsappTemplate.value !== "") {
            data = {
                ...data,
                message: whatsappTemplate.value,
            };
        } else {
            window.posToast.error(
                __("WhatsApp Template is Empty", "wk-pos-srgw"),
                {
                    id: "wkwcpos-template-empty",
                    duration: getToastDuration(),
                },
            );
        }
        if (selectedCustomers.length > 0) {
            data = {
                ...data,
                customers: selectedCustomers,
            };
        } else {
            window.posToast.error(
                __("Customers is not Selected", "wk-pos-srgw"),
                {
                    id: "wkwcpos-customer-not-found",
                    duration: getToastDuration(),
                },
            );
        }
        if (selectedCustomers.length > 0 && whatsappTemplate.value !== "") {
            POSPostRequest(requestUrl, { data }).then((last_response) => {
                if (last_response != undefined) {
                    if (last_response.status === true) {
                        window.posToast.success(
                            wkpossrgwObj.translations.wkpossrgw_message_sent,
                            {
                                id: "wkwcpos-msg-sent",
                                duration: getToastDuration(),
                            },
                        );
                        setSelectedCustomers([]);
                        setSelectedTemplate({});
                        setloader(false);
                    } else {
                        window.posToast.error(
                            wkpossrgwObj.translations.wkpossrgw_sending_faild,
                            {
                                id: "wkwcpos-msg-sent-fail",
                                duration: getToastDuration(),
                            },
                        );
                        setloader(false);
                    }
                }
            });
        }
    }
    const itemSize = 60;

    return (
        <div className="wkpossrgw-group-container">
            <div className="wkpossrgw-group-header">
                <h2>{__("Broadcast WhatsApp Messages", "wk-pos-srgw")}</h2>
            </div>
            <div className="wkpossrgw-group-body">
                <div className="wkpossrgw-group-customers-list">
                    <span className="wkpossrgw-group-customers-list-title">
                        {__("Choose Customers", "wk-pos-srgw")}
                    </span>
                    <div className="wkpossrgw-group-customers-search">
                        <SearchIcon size={24} />
                        <input
                            type="search"
                            placeholder={__("Search Customers", "wk-pos-srgw")}
                            name="customers_search"
                            id="customers_search"
                            onKeyUp={(e) => handleCustomerSearch(e)}
                        />
                    </div>
                    <div className="wkpossrgw-group-customers-list-item">
                        {customers.length > 0 && (
                            <InfiniteLoader
                                isItemLoaded={isItemLoaded}
                                itemCount={
                                    scustomers.length > 0
                                        ? scustomers.length
                                        : parseInt(totalCustomers.value)
                                }
                                loadMoreItems={loadMoreItems}
                            >
                                {({ onItemsRendered, ref }) => (
                                    <List
                                        className="wkwcpos-list dropdownlist-order"
                                        height={window.innerHeight - 100}
                                        itemCount={
                                            scustomers.length > 0
                                                ? scustomers.length
                                                : parseInt(totalCustomers.value)
                                        }
                                        onItemsRendered={onItemsRendered}
                                        itemSize={itemSize} // Corrected itemSize
                                        ref={ref}
                                    >
                                        {customerRow}
                                    </List>
                                )}
                            </InfiniteLoader>
                        )}
                    </div>
                </div>
                <div className="wkpossrgw-group-greetings">
                    <span>{__("Selected Customers")}</span>
                    <div className="wkpossrgw-group-selected-customers-list">
                        {selectedCustomers.length > 0 &&
                            selectedCustomers.map((customer, key) => {
                                let name = !!customer?.first_name
                                    ? customer.first_name +
                                      " " +
                                      customer.last_name
                                    : customer.email;
                                return (
                                    <div
                                        className="wkpossrgw-group-selected-customer"
                                        key={key}
                                    >
                                        <span>{name}</span>
                                        <span
                                            className="wkpossrgw-group-selected-customer-remove"
                                            onClick={() =>
                                                handleRemoveCustomer(
                                                    customer.id,
                                                )
                                            }
                                        >
                                            <CloseIcon size="16" />
                                        </span>
                                    </div>
                                );
                            })}
                    </div>
                    <span>{__("Selected Templates")}</span>
                    <div className="wkpossrgw-group-selected-templates-list">
                        <select onChange={(e) => handleTemplateChange(e)}>
                            <option key={"any"} value="">
                                {__("Select Any Template", "wk-pos-srgw")}
                            </option>
                            {whatsappTemplates.length > 0 &&
                                whatsappTemplates.map((template, key) => (
                                    <option key={key} value={template.id}>
                                        {template.template_heading}
                                    </option>
                                ))}
                        </select>
                    </div>
                    <span>{__("WhatsApp Message")}</span>
                    <div className="wkpossrgw-group-selected-templates-list">
                        <textarea
                            name="wkpossrgw-whatsapp-template"
                            className="wkpossrgw-whatsapp-template"
                            style={{ height: "250px" }}
                            defaultValue={
                                !!selectedTemplate?.template_content
                                    ? selectedTemplate.template_content
                                    : ""
                            }
                        ></textarea>
                    </div>
                    <button
                        type="button"
                        className="wkpossrgw-group-send-message"
                        onClick={() => handleSubmit()}
                        disabled={loader || apif_script.disable_api_greetings_config ? true : false}
                    >
                        <span>
                            {loader
                                ? __("Send Message", "wk-pos-srgw")
                                : __("Send Message", "wk-pos-srgw")}
                        </span>
                        {loader && (
                            <div className="wkpossrgw-group-send-message-loader"></div>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default WhatsAppGroup;
