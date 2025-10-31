/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "../woo-point-of-sale/src/js/actions/cart/index.js":
/*!*********************************************************!*\
  !*** ../woo-point-of-sale/src/js/actions/cart/index.js ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ADD_ADDITIONAL_KEY_IN_DB: () => (/* binding */ ADD_ADDITIONAL_KEY_IN_DB),
/* harmony export */   ADD_ADDITIONAL_KEY_IN_PRODUCT_DATA: () => (/* binding */ ADD_ADDITIONAL_KEY_IN_PRODUCT_DATA),
/* harmony export */   ADD_META_DATA_IN_POS_CART: () => (/* binding */ ADD_META_DATA_IN_POS_CART),
/* harmony export */   ADD_META_DATA_IN_POS_RE_CART: () => (/* binding */ ADD_META_DATA_IN_POS_RE_CART),
/* harmony export */   AddProductToIndexDb: () => (/* binding */ AddProductToIndexDb),
/* harmony export */   FILTER_REMOVE_CART_PRODUCT: () => (/* binding */ FILTER_REMOVE_CART_PRODUCT),
/* harmony export */   GetAllCartDB: () => (/* binding */ GetAllCartDB),
/* harmony export */   MODIFY_GET_COUPON_AMOUNT_DATA: () => (/* binding */ MODIFY_GET_COUPON_AMOUNT_DATA),
/* harmony export */   MODIFY_GET_COUPON_TAX_AMOUNT_DATA: () => (/* binding */ MODIFY_GET_COUPON_TAX_AMOUNT_DATA),
/* harmony export */   ModifyCart: () => (/* binding */ ModifyCart),
/* harmony export */   ModifyHoldCart: () => (/* binding */ ModifyHoldCart),
/* harmony export */   PERFORM_ACTION_IN_POS_CART: () => (/* binding */ PERFORM_ACTION_IN_POS_CART),
/* harmony export */   PERFORM_ACTION_IN_POS_RE_CART: () => (/* binding */ PERFORM_ACTION_IN_POS_RE_CART),
/* harmony export */   PERFORM_ACTION_ON_SET_CART_PRODUCTS: () => (/* binding */ PERFORM_ACTION_ON_SET_CART_PRODUCTS),
/* harmony export */   POS_CART: () => (/* binding */ POS_CART),
/* harmony export */   POS_HOLD_CARTS: () => (/* binding */ POS_HOLD_CARTS),
/* harmony export */   RemoveCart: () => (/* binding */ RemoveCart),
/* harmony export */   RemoveCartProduct: () => (/* binding */ RemoveCartProduct),
/* harmony export */   UPDATE_DISCOUNT_IN_CART_TOTAL: () => (/* binding */ UPDATE_DISCOUNT_IN_CART_TOTAL),
/* harmony export */   Update_Cart: () => (/* binding */ Update_Cart),
/* harmony export */   WKWCPOS_MANAGE_PRODUCT_META_IN_CART: () => (/* binding */ WKWCPOS_MANAGE_PRODUCT_META_IN_CART),
/* harmony export */   WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_CART: () => (/* binding */ WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_CART),
/* harmony export */   WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_RE_CART: () => (/* binding */ WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_RE_CART),
/* harmony export */   WKWCPOS_PERFORM_IS_CART_PUT: () => (/* binding */ WKWCPOS_PERFORM_IS_CART_PUT),
/* harmony export */   addToCart: () => (/* binding */ addToCart),
/* harmony export */   clearIndexDB: () => (/* binding */ clearIndexDB),
/* harmony export */   deleteNotValidProductsFromCart: () => (/* binding */ deleteNotValidProductsFromCart),
/* harmony export */   generateUniqueUiid: () => (/* binding */ generateUniqueUiid),
/* harmony export */   getAllCartProducts: () => (/* binding */ getAllCartProducts),
/* harmony export */   getHoldCartCount: () => (/* binding */ getHoldCartCount),
/* harmony export */   get_cart_total: () => (/* binding */ get_cart_total),
/* harmony export */   get_empty_cart_total: () => (/* binding */ get_empty_cart_total),
/* harmony export */   intersect: () => (/* binding */ intersect),
/* harmony export */   loadCartProducts: () => (/* binding */ loadCartProducts),
/* harmony export */   setCartProducts: () => (/* binding */ setCartProducts),
/* harmony export */   setHoldCarts: () => (/* binding */ setHoldCarts),
/* harmony export */   tax_reduce: () => (/* binding */ tax_reduce),
/* harmony export */   validateProductStock: () => (/* binding */ validateProductStock)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/typeof */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wkwcpos-translation */ "../woo-point-of-sale/src/js/translation.js");
/* harmony import */ var _wkwcpos_config__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wkwcpos-config */ "../woo-point-of-sale/src/js/config/index.js");
/* harmony import */ var _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wkwcpos-database */ "../woo-point-of-sale/src/js/database.js");
/* harmony import */ var _wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wkwcpos-hash */ "../woo-point-of-sale/src/js/hash.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react-hot-toast */ "../woo-point-of-sale/node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _actions_loader__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @actions/loader */ "../woo-point-of-sale/src/js/actions/loader/index.js");









var ADD_META_DATA_IN_POS_CART = "wkwcpos_add_meta_data_in_pos_cart";
var ADD_META_DATA_IN_POS_RE_CART = "wkwcpos_add_meta_data_in_pos_re_cart";
var PERFORM_ACTION_IN_POS_RE_CART = "wkwcpos_perform_action_in_pos_re_cart";
var PERFORM_ACTION_IN_POS_CART = "wkwcpos_perform_action_in_pos_cart";
var FILTER_REMOVE_CART_PRODUCT = "wkwcpos_filter_remove_cart_product";
var ADD_ADDITIONAL_KEY_IN_DB = "wkwcpos_add_additional_key_in_db";
var ADD_ADDITIONAL_KEY_IN_PRODUCT_DATA = "wkwcpos_add_additional_key_in_product_data";
var POS_HOLD_CARTS = "POS_HOLD_CARTS";
var WKWCPOS_MANAGE_PRODUCT_META_IN_CART = "wkwcpos_manage_product_meta_in_cart";
var POS_CART = "POS_CART";
var WKWCPOS_PERFORM_IS_CART_PUT = "wkwcpos_perform_is_cart_put";
var UPDATE_DISCOUNT_IN_CART_TOTAL = "wkwcpos_update_discount_in_cart_total";
var PERFORM_ACTION_ON_SET_CART_PRODUCTS = "wkwcpos_perform_action_on_set_cart_products";
var WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_CART = "wkwcpos_modify_cart_data_before_put_on_cart";
var WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_RE_CART = "wkwcpos_modify_cart_data_before_put_on_re_cart";
var MODIFY_GET_COUPON_AMOUNT_DATA = "wkwcpos_modify_get_coupon_amount_data";
var MODIFY_GET_COUPON_TAX_AMOUNT_DATA = "wkwcpos_modify_get_coupon_tax_amount_data";
var tax_reduce = 0;
var intersect = function intersect(a1, a2) {
  return a1.filter(function (value) {
    return a2.map(function (x) {
      return parseInt(x);
    }).includes(parseInt(value));
  });
};
var validateProductStock = function validateProductStock(cart_list) {
  return function (dispatch) {
    var postData = {
      cart_data: JSON.stringify(cart_list)
    };
    return new Promise(function (resolve, reject) {
      dispatch((0,_actions_loader__WEBPACK_IMPORTED_MODULE_8__.setLoader)(true, true, _wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.checking_stock));
      (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.POSPostRequest)(_wkwcpos_config__WEBPACK_IMPORTED_MODULE_2__["default"].WK_CHECK_STOCK_ENDPOINT, postData).then(function (json) {
        dispatch((0,_actions_loader__WEBPACK_IMPORTED_MODULE_8__.setLoader)(false));
        if (json.not_valid_products != undefined) {
          resolve(json);
        }
      });
    });
  };
};
var deleteNotValidProductsFromCart = function deleteNotValidProductsFromCart(final_object, current_cart_id) {
  return function (dispatch, getState) {
    Update_Cart(final_object, current_cart_id).then(function (updated) {
      if (updated) {
        loadCartProducts(current_cart_id).then(function (dbcart) {
          if (dbcart) {
            var final_total = get_cart_total(dbcart, getState());
            var cart = {
              list: dbcart,
              isFetching: 1,
              total: final_total
            };
          } else {
            var _final_total = get_empty_cart_total();
            var cart = {
              list: "",
              isFetching: 1,
              total: _final_total
            };
          }
          dispatch(setCartProducts(cart));
        });
      }
    });
  };
};
var setHoldCarts = function setHoldCarts(hold_carts) {
  return {
    type: POS_HOLD_CARTS,
    hold_carts: hold_carts
  };
};
var getHoldCartCount = function getHoldCartCount() {
  return function (dispatch) {
    _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_holds").count().then(function (res) {
      dispatch(setHoldCarts(res));
    });
  };
};
var setCartProducts = function setCartProducts(cart) {
  var channel = new BroadcastChannel("pos-cart-data");
  channel.postMessage(cart);
  var posState = window.posStore.getState();
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.doAction)(PERFORM_ACTION_ON_SET_CART_PRODUCTS, cart, posState);
  return {
    type: POS_CART,
    cart: cart
  };
};
var generateUniqueUiid = function generateUniqueUiid() {
  var uuid = 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'.replace(/[x]/g, function () {
    return Math.floor(Math.random() * 16).toString(16);
  });
  var uuidArray = uuid.split('');
  var numberOfHyphens = Math.floor(Math.random() * 5) + 1;
  for (var i = 0; i < numberOfHyphens; i++) {
    var insertPos = Math.floor(Math.random() * uuidArray.length);
    uuidArray.splice(insertPos, 0, '-');
  }
  return uuidArray.join('');
};
var clearIndexDB = function clearIndexDB(current_state) {
  return function (dispatch) {
    return new Promise(function (resolve, reject) {
      _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].pos_cart.where("cart_id").equals(current_state).delete().then(function (res) {
        _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].pos_coupon.where("cart_id").equals(current_state).delete().then(function (res) {
          _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].pos_discount.where("cart_id").equals(current_state).delete().then(function (res) {
            resolve(true);
          });
        });
      });
    });
  };
};
var getAllCartProducts = function getAllCartProducts() {
  return function (dispatch, getState) {
    var user = apif_script.logged_in;
    if (user != "") {
      _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_current_cart").toArray().then(function (response) {
        if (response.length <= 0) {
          var cart_id = 0;
        } else {
          var cart_id = response.map(function (val, i) {
            return val.cart_id;
          });
          cart_id = cart_id[0];
        }
        loadCartProducts(cart_id).then(function (dbcart) {
          if (dbcart.length) {
            var final_total = get_cart_total(dbcart, getState());
            var cart = {
              list: dbcart,
              isFetching: 1,
              total: final_total
            };
          } else {
            var _final_total2 = get_empty_cart_total();
            var cart = {
              list: "",
              isFetching: 1,
              total: _final_total2
            };
          }
          dispatch(setCartProducts(cart));
        });
      });
    }
  };
};
var addToCart = function addToCart(current_cart, product_id, by_barcode) {
  var attribute_values = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
  var modifiedWeight = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : 0;
  var quantity = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 1;
  var meta = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : {};
  return function (dispatch, getState) {
    return new Promise(function (resolve, reject) {
      if ((0,_babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_0__["default"])(product_id) === "object") {
        var virtual_product = {
          image: "<img width=150 height=150 src=" + apif_script.assets + "/images/sample-product.png class=attachment-thumbnail size-thumbnail>",
          price: product_id.product_price,
          product_id: Math.floor(Math.random() * 999) + 100,
          special: product_id.product_price,
          stock: 50,
          tax_class: "",
          tax: product_id.product_tax,
          tax_label: apif_script.logged_in.tax_display_cart != "excl" ? "(incl. tax)" : "(excl. tax)",
          title: product_id.product_name,
          variations: "false",
          type: "custom"
        };
        loadCartProducts(current_cart).then(function (data) {
          if (data.length <= 0) var send_data = [];else var send_data = data;
          var product_data = {
            send_data: send_data,
            current_cart: current_cart,
            virtual_product: virtual_product,
            is_virtual: true,
            modifiedWeight: modifiedWeight,
            attribute_values: attribute_values,
            quantity: quantity,
            dispatch: dispatch,
            state: getState,
            meta: meta
          };
          product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
          var result = AddProductToIndexDb(product_data);
          if (result) {
            loadCartProducts(current_cart).then(function (cdata) {
              if (cdata) {
                var final_total = get_cart_total(cdata, getState());
                var cart = {
                  list: cdata,
                  isFetching: 1,
                  total: final_total
                };
              } else {
                var _final_total3 = get_empty_cart_total();
                var cart = {
                  list: "",
                  isFetching: 1,
                  total: _final_total3
                };
              }
              dispatch(setCartProducts(cart));
              resolve(cart);
            });
          }
        });
      } else {
        if (product_id) {
          if (product_id.toString().indexOf("&") == -1) {
            var compare = "product_id";
            if (by_barcode == "sku") {
              compare = "sku";
            } else {
              product_id = parseInt(product_id);
            }
            _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_products").where(compare).equals(product_id).and(function (value) {
              return value.stock > 0;
            }).toArray().then(function (dbproducts) {
              if (dbproducts.length) {
                loadCartProducts(current_cart).then(function (data) {
                  if (data.length <= 0) var send_data = [];else var send_data = data;
                  var product = dbproducts[0];
                  var productWeight = product.weight != undefined && product.weight != 0 ? product.weight : null;
                  if (!modifiedWeight && productWeight) {
                    jQuery.confirm({
                      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Modify Weight", "wc_pos"),
                      content: '<div> <div class="form-group">' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Product Weight:", "wc_pos") + " " + productWeight + product.weight_unit + '<p class="pos-weight-error"></p><input autofocus type="number" step=".01" min="0" max="' + productWeight + '" id="modifiedWeight" placeholder="' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Enter weight in", "wc_pos") + " " + product.weight_unit + " " + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("(Max 3 decimal places)", "wc_pos") + '" class="form-control"></div></div></div>',
                      onContentReady: function onContentReady() {},
                      buttons: {
                        apply: {
                          text: _wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.add_text,
                          btnClass: "pos-btn-primary",
                          action: function action(e) {
                            if (document.querySelector("#modifiedWeight") != undefined) {
                              var iniModifiedWeight = document.querySelector("#modifiedWeight");
                              if (!isNaN(iniModifiedWeight.value) && iniModifiedWeight.value > 0 && (iniModifiedWeight.value.split(".")[1] == undefined || iniModifiedWeight.value.split(".")[1].length <= 3) && iniModifiedWeight.value <= productWeight) {
                                var product_data = {
                                  send_data: send_data,
                                  current_cart: current_cart,
                                  virtual_product: dbproducts[0],
                                  is_virtual: false,
                                  modifiedWeight: parseFloat(parseFloat(iniModifiedWeight.value).toFixed(3)),
                                  attribute_values: attribute_values,
                                  quantity: quantity,
                                  dispatch: dispatch,
                                  state: getState,
                                  meta: meta
                                };
                                product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
                                var result = AddProductToIndexDb(product_data);
                                if (result) {
                                  loadCartProducts(current_cart).then(function (cdata) {
                                    if (cdata) {
                                      var final_total = get_cart_total(cdata, getState());
                                      var cart = {
                                        list: cdata,
                                        isFetching: 1,
                                        total: final_total
                                      };
                                    } else {
                                      var _final_total4 = get_empty_cart_total();
                                      var cart = {
                                        list: "",
                                        isFetching: 1,
                                        total: _final_total4
                                      };
                                    }
                                    dispatch(setCartProducts(cart));
                                    resolve(cart);
                                  });
                                }
                              } else {
                                document.querySelector(".pos-weight-error").innerHTML = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Please enter a valid weight.", "wc_pos");
                                return false;
                              }
                            }
                          }
                        },
                        cancel: function cancel() {}
                      }
                    });
                  } else {
                    var product_data = {
                      send_data: send_data,
                      current_cart: current_cart,
                      virtual_product: dbproducts[0],
                      is_virtual: false,
                      modifiedWeight: modifiedWeight,
                      attribute_values: attribute_values,
                      quantity: quantity,
                      dispatch: dispatch,
                      state: getState,
                      meta: meta
                    };
                    product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
                    var result = AddProductToIndexDb(product_data);
                    if (result) {
                      loadCartProducts(current_cart).then(function (cdata) {
                        if (cdata) {
                          var final_total = get_cart_total(cdata, getState());
                          var cart = {
                            list: cdata,
                            isFetching: 1,
                            total: final_total
                          };
                        } else {
                          var _final_total5 = get_empty_cart_total();
                          var cart = {
                            list: "",
                            isFetching: 1,
                            total: _final_total5
                          };
                        }
                        dispatch(setCartProducts(cart));
                        resolve(cart);
                      });
                    }
                  }
                });
              } else {
                react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, {
                  id: "wkwcpos-no-stock-available",
                  duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
                });
              }
            });
          } else {
            var pro_options = product_id.toString().split("&");
            var product_index = parseInt(pro_options[0]);
            var pro_var_id = pro_options[pro_options.length - 1];
            _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_products").where("product_id").equals(product_index).toArray().then(function (dbproducts) {
              if (dbproducts) {
                var product = dbproducts[0];
                var product_variation = [];
                product.variations.variation = product.variations.variation.filter(function (key, i) {
                  product_variation[i] = key;
                  if (by_barcode == "sku") {
                    return key.var_sku == pro_var_id && key.stock > 0;
                  } else {
                    return "".concat(key.var_id) == "".concat(pro_var_id) && key.stock > 0;
                  }
                });
                if (product.variations.variation.length > 0) {
                  loadCartProducts(current_cart).then(function (data) {
                    if (data.length <= 0) var send_data = [];else var send_data = data;
                    var variableProductWeight = product.variations.variation[0].weight != undefined && product.variations.variation[0].weight != 0 ? product.variations.variation[0].weight : null;
                    if (!modifiedWeight && variableProductWeight) {
                      jQuery.confirm({
                        title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Modify Weight", "wc_pos"),
                        content: '<div> <div class="form-group">' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Product Weight:", "wc_pos") + " " + variableProductWeight + product.weight_unit + '<p class="pos-weight-error"></p><input autofocus type="number" step=".01" min="0" max="' + variableProductWeight + '" id="modifiedWeight" placeholder="' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Enter weight in", "wc_pos") + " " + product.weight_unit + " " + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("(Max 3 decimal places)", "wc_pos") + '" class="form-control"></div></div></div>',
                        onContentReady: function onContentReady() {},
                        buttons: {
                          apply: {
                            text: _wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.add_text,
                            btnClass: "pos-btn-primary",
                            action: function action() {
                              if (document.querySelector("#modifiedWeight") != undefined) {
                                var modfiedWeight = document.querySelector("#modifiedWeight");
                                if (!isNaN(modfiedWeight.value) && modfiedWeight.value > 0 && (modfiedWeight.value.split(".")[1] == undefined || modfiedWeight.value.split(".")[1].length <= 3) && modfiedWeight.value <= variableProductWeight) {
                                  var product_data = {
                                    send_data: send_data,
                                    current_cart: current_cart,
                                    virtual_product: product,
                                    is_virtual: false,
                                    modifiedWeight: parseFloat(parseFloat(modfiedWeight.value).toFixed(3)),
                                    attribute_values: attribute_values,
                                    quantity: quantity,
                                    dispatch: dispatch,
                                    product_variation: product_variation,
                                    state: getState,
                                    meta: meta
                                  };
                                  product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
                                  var result = AddProductToIndexDb(product_data);
                                  if (result) {
                                    loadCartProducts(current_cart).then(function (cdata) {
                                      if (cdata) {
                                        var final_total = get_cart_total(cdata, getState());
                                        var cart = {
                                          list: cdata,
                                          isFetching: 1,
                                          total: final_total
                                        };
                                      } else {
                                        var _final_total6 = get_empty_cart_total();
                                        var cart = {
                                          list: "",
                                          isFetching: 1,
                                          total: _final_total6
                                        };
                                      }
                                      dispatch(setCartProducts(cart));
                                      resolve(cart);
                                    });
                                  }
                                } else {
                                  document.querySelector(".pos-weight-error").innerHTML = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_6__.__)("Please enter a valid weight.", "wc_pos");
                                  return false;
                                }
                              }
                            }
                          },
                          cancel: function cancel() {}
                        }
                      });
                    } else {
                      var product_data = {
                        send_data: send_data,
                        current_cart: current_cart,
                        virtual_product: product,
                        is_virtual: false,
                        modifiedWeight: modifiedWeight,
                        attribute_values: attribute_values,
                        quantity: quantity,
                        dispatch: dispatch,
                        product_variation: product_variation,
                        state: getState,
                        meta: meta
                      };
                      product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
                      var result = AddProductToIndexDb(product_data);
                      if (result) {
                        loadCartProducts(current_cart).then(function (cdata) {
                          if (cdata) {
                            var final_total = get_cart_total(cdata, getState());
                            var cart = {
                              list: cdata,
                              isFetching: 1,
                              total: final_total
                            };
                          } else {
                            var _final_total7 = get_empty_cart_total();
                            var cart = {
                              list: "",
                              isFetching: 1,
                              total: _final_total7
                            };
                          }
                          dispatch(setCartProducts(cart));
                          resolve(cart);
                        });
                      }
                    }
                  });
                } else {
                  react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, {
                    id: "wkwcpos-no-stock-available",
                    duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
                  });
                  reject(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available);
                }
              }
            });
          }
        } else {
          react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.product_not_found, {
            id: "wkwcpos-product-not-found",
            duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
          });
          reject(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.product_not_found);
        }
      }
    });
  };
};
function AddProductToIndexDb(pro_data) {
  var products = pro_data.send_data;
  var current_cart = pro_data.current_cart;
  var product = pro_data.virtual_product;
  var isvirtual = pro_data.is_virtual;
  var modifiedWeight = pro_data.modifiedWeight;
  var attribute_values = pro_data.attribute_values;
  var quantity = pro_data.quantity;
  var uf_price = 0;
  var product_price = product.price;
  var slug = product.slug;
  var special_price = product.special;
  var cart_options = product.variations;
  var product_data = [];
  var stock = product.stock;
  var product_tax_label = product.tax_label;
  var product_tax = product.tax;
  var product_id = product.product_id;
  var skip = false;
  var symbol_position = "L";
  var product_image = product.image;
  var remove_id = product.product_id;
  var title = product.title;
  var boughtWeight = 0;
  var productWeight = product.weight;
  var discount_percentage = 0;
  if (modifiedWeight) {
    if (cart_options != "false") {
      productWeight = product.variations.variation[0].weight;
      boughtWeight = parseFloat(parseFloat(modifiedWeight).toFixed(3));
      discount_percentage = (productWeight - boughtWeight) * 100 / productWeight;
      product.variations.variation[0].var_price -= discount_percentage * product.variations.variation[0].var_price / 100;
      product.variations.variation[0].var_sale -= discount_percentage * product.variations.variation[0].var_sale / 100;
      product.variations.variation[0].tax -= discount_percentage * product.variations.variation[0].tax / 100;
    } else {
      boughtWeight = parseFloat(parseFloat(modifiedWeight).toFixed(3));
      discount_percentage = (productWeight - boughtWeight) * 100 / productWeight;
      special_price -= discount_percentage * special_price / 100;
      product_tax -= discount_percentage * product_tax / 100;
    }
  }
  if (cart_options != "false") {
    cart_options = product.variations.variation[0];
    title = title + " - ";
    var var_attr = Object.values(product.variations.variation[0].var_attr);
    var_attr.forEach(function (value, index) {
      title = title + value + ", ";
    });
    title = title.slice(0, -2);
    product_image = cart_options.var_img;
    product_price = cart_options.var_price;
    special_price = cart_options.var_sale ? cart_options.var_sale : cart_options.var_price;
    stock = cart_options.stock;
    product_tax = cart_options.tax;
    remove_id = cart_options.var_id;
    slug = cart_options.var_slug;
  }
  if (modifiedWeight) {
    title += "-" + boughtWeight + product.weight_unit;
  }
  product_data = !!(products !== null && products !== void 0 && products.length) > 0 ? Array.from(products[0].cart) : [];
  if (product_data.length > 0) {
    product_data.forEach(function (product) {
      var _product$options, _cart_options;
      var variation = JSON.stringify(!!(product !== null && product !== void 0 && (_product$options = product.options) !== null && _product$options !== void 0 && _product$options.var_attr) ? product.options.var_attr : "false");
      var selectedVariation = JSON.stringify(!!((_cart_options = cart_options) !== null && _cart_options !== void 0 && _cart_options.var_attr) ? cart_options.var_attr : "false");
      if (product.product_id === product_id && variation === selectedVariation && ("" !== modifiedWeight && parseFloat(modifiedWeight) === product.boughtWeight || "" === modifiedWeight)) {
        if (parseInt(stock) < product.quantity + quantity && parseInt(stock) !== -1) {
          react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, {
            id: "wkwcpos-no-stock-available",
            duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
          });
          skip = true;
          return;
        }
        if (JSON.stringify(pro_data.meta) !== JSON.stringify(!!product.meta ? product.meta : {})) {
          skip = false;
          return;
        }
        product.tax = product.tax / product.quantity;
        product.quantity += quantity;
        product.uf_total = (product.quantity * product.uf).toFixed(2);
        product.tax = product.quantity * product.tax;
        if (cart_options != "false") {
          product.options["tax"] = product.tax;
        }
        product.uf_total = parseFloat(product.uf_total).toFixed(2);
        product.total = product.uf_total;
        skip = true;
        return;
      }
    });
    product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(ADD_META_DATA_IN_POS_RE_CART, product_data, product, pro_data);
    (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.doAction)(PERFORM_ACTION_IN_POS_RE_CART, product_data, product, pro_data, remove_id);
    var cart_data = {
      id: current_cart,
      cart_id: current_cart,
      cart: product_data
    };
  }
  if (skip == false) {
    if (special_price != 0) {
      uf_price = special_price;
    } else {
      uf_price = product_price;
    }
    if (stock < quantity && stock != -1) {
      react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, {
        id: "wkwcpos-no-stock-available",
        duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
      });
      skip = true;
      return;
    }
    var product_quantity = quantity;
    var uf_product_total = product_quantity * uf_price;
    uf_product_total = parseFloat(uf_product_total).toFixed(2);
    if (symbol_position == "L") {
      var product_total = uf_product_total;
    } else {
      var product_total = uf_product_total;
    }
    var orgTax = 0;
    orgTax = product_tax * quantity;
    var originalProductTax = orgTax;
    var productData = {
      id: product.product_id,
      sku: product.sku,
      slug: slug,
      image: product_image,
      product_id: product.product_id,
      name: title,
      special: special_price,
      quantity: product_quantity,
      options: cart_options,
      price: product_price,
      remove: "".concat(remove_id, "-").concat(generateUniqueUiid()),
      cartItemId: "".concat(remove_id, "-").concat(generateUniqueUiid()),
      originalTax: originalProductTax,
      tax: originalProductTax,
      tax_label: product_tax_label,
      tax_class: product.tax_class,
      categories: product.categories,
      total: product_total,
      uf: uf_price,
      weight: product.weight ? product.weight : 0,
      length: product.length ? product.length : 0,
      width: product.width ? product.width : 0,
      height: product.height ? product.height : 0,
      boughtWeight: boughtWeight,
      uf_total: uf_product_total,
      virtual: isvirtual,
      type: product.type,
      weight_unit: product.weight_unit ? product.weight_unit : 0,
      dimension_unit: product.dimension_unit ? product.dimension_unit : 0,
      meta: pro_data.meta
    };
    productData = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(ADD_META_DATA_IN_POS_CART, productData, product_data, product, pro_data);
    (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.doAction)(PERFORM_ACTION_IN_POS_CART, productData, product, pro_data, remove_id);
    var array_pusher = product_data.concat(productData);
    // or make a new one
    var cart_data = {
      id: current_cart,
      cart_id: current_cart,
      cart: array_pusher
    };
  }
  var is_cart_put = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_PERFORM_IS_CART_PUT, true);
  if (is_cart_put) {
    cart_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_CART, cart_data, productData, product_data, product, pro_data, remove_id);
    _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].pos_cart.put(cart_data).catch("DataError", function (e) {
      // Failed with DataError
      console.error("Data error: " + e.message);
    }).catch(Error, function (e) {
      // Any other error derived from standard Error
      console.error("Error: " + e.message);
    }).catch(function (e) {
      // Other error such as a string was thrown
      console.error(e);
    });
    return true;
  }
}
function loadCartProducts(current_cart) {
  return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").where("cart_id").equals(current_cart).toArray();
}
var RemoveCart = function RemoveCart(cart_id, new_cart_id) {
  return function (dispatch, getState) {
    if (new_cart_id != "") {
      _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").where("cart_id").equals(parseInt(cart_id)).delete().then(function (response) {
        if (new_cart_id) {
          _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").toArray().then(function (dbcart) {
            if (dbcart) {
              var final_total = get_cart_total(dbcart, getState());
              var cart = {
                list: dbcart,
                isFetching: 1,
                total: final_total
              };
            } else {
              var _final_total8 = get_empty_cart_total();
              var cart = {
                list: "",
                isFetching: 1,
                total: _final_total8
              };
            }
            dispatch(setCartProducts(cart));
          });
        }
      });
    } else {
      _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").where("cart_id").equals(parseInt(cart_id)).delete().then(function (response) {});
    }
  };
};
var GetAllCartDB = function GetAllCartDB() {
  return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].pos_cart.toArray().then(function (res) {
    return res;
  });
};
var RemoveCartProduct = function RemoveCartProduct(current_cart, remove_id) {
  var modifiedWeight = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
  var product_name = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
  return function (dispatch, getState) {
    if (remove_id) {
      var res = _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").where("cart_id").equals(current_cart).toArray().then(function (response) {
        if (response) {
          if (response[0].cart != undefined) {
            var remover = response[0].cart;
            remover = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(FILTER_REMOVE_CART_PRODUCT, remover, remove_id);
            var final_object = remover.filter(function (item) {
              if (item.remove == remove_id && modifiedWeight == item.boughtWeight) {
                return false;
              } else {
                return true;
              }
            });
            if (final_object) {
              Update_Cart(final_object, current_cart).then(function (updated) {
                if (updated) {
                  loadCartProducts(current_cart).then(function (dbcart) {
                    if (dbcart[0].cart.length) {
                      var final_total = get_cart_total(dbcart, getState());
                      var cart = {
                        list: dbcart,
                        isFetching: 1,
                        total: final_total
                      };
                    } else {
                      var state = getState();
                      if (state.discount.list.length != undefined && state.discount.list.length > 0) {
                        state.discount.list.forEach(function (obj) {
                          if (current_cart == obj.cart_id) {
                            obj.discount = {};
                          }
                        });
                      }
                      var _final_total9 = get_empty_cart_total();
                      var cart = {
                        list: "",
                        isFetching: 1,
                        total: _final_total9
                      };
                    }
                    dispatch(setCartProducts(cart));
                  });
                }
              });
            }
          }
        }
      });
    }
  };
};
function Update_Cart(final_object, current_cart) {
  return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").where("cart_id").equals(current_cart).modify({
    cart: final_object
  });
}
var ModifyHoldCart = function ModifyHoldCart(current_cart) {
  return function (dispatch, getState) {
    var cart_obj = {
      id: current_cart,
      cart_id: current_cart,
      cart: ""
    };
    _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_cart").add(cart_obj).then(function (res) {
      if (res) {
        var final_total = get_empty_cart_total();
        var cart = {
          list: "",
          isFetching: 1,
          total: final_total
        };
        dispatch(setCartProducts(cart));
      }
    });
  };
};
var ModifyCart = function ModifyCart(qty, current_cart, product_id) {
  var var_id = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
  var modifiedPrice = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : "";
  var modifiedWeight = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : "";
  var product_name = arguments.length > 6 && arguments[6] !== undefined ? arguments[6] : "";
  var modifiedQuantity = arguments.length > 7 && arguments[7] !== undefined ? arguments[7] : "";
  var note = arguments.length > 8 && arguments[8] !== undefined ? arguments[8] : "";
  var cartItemId = arguments.length > 9 && arguments[9] !== undefined ? arguments[9] : '';
  return function (dispatch, getState) {
    if (product_id) {
      _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].table("pos_products").where("product_id").equals(product_id).toArray().then(function (dbproducts) {
        if (dbproducts && typeof dbproducts[0] !== "undefined") {
          loadCartProducts(current_cart).then(function (data) {
            if (data.length <= 0) {
              var send_data = [];
            } else {
              var send_data = data;
            }
            var product_data = {
              send_data: send_data,
              current_cart: current_cart,
              virtual_product: dbproducts[0],
              quantity: qty,
              var_id: var_id,
              modifiedPrice: modifiedPrice,
              modifiedWeight: modifiedWeight,
              product_name: product_name,
              modifiedQuantity: modifiedQuantity,
              dispatch: dispatch,
              state: getState,
              note: note,
              cartItemId: cartItemId
            };
            product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
            product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(ADD_ADDITIONAL_KEY_IN_PRODUCT_DATA, product_data, dbproducts);
            var result = ModifyProductToIndexDb(product_data);
            if (result) {
              loadCartProducts(current_cart).then(function (cdata) {
                if (cdata) {
                  var final_total = get_cart_total(cdata, getState());
                  var cart = {
                    list: cdata,
                    isFetching: 1,
                    total: final_total
                  };
                } else {
                  var _final_total10 = get_empty_cart_total();
                  var cart = {
                    list: cdata,
                    isFetching: 1,
                    total: _final_total10
                  };
                }
                dispatch(setCartProducts(cart));
              });
            }
          });
        } else {
          loadCartProducts(current_cart).then(function (data) {
            if (data.length <= 0) {
              var send_data = [];
            } else {
              var send_data = data;
            }
            var product_data = {
              send_data: send_data,
              current_cart: current_cart,
              virtual_product: product_id,
              quantity: qty,
              var_id: var_id,
              modifiedPrice: modifiedPrice,
              modifiedWeight: modifiedWeight,
              product_name: product_name,
              modifiedQuantity: modifiedQuantity,
              dispatch: dispatch,
              state: getState,
              cartItemId: cartItemId
            };
            product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MANAGE_PRODUCT_META_IN_CART, product_data);
            var result = ModifyProductToIndexDb(product_data);
            if (result) {
              loadCartProducts(current_cart).then(function (cdata) {
                if (cdata) {
                  var final_total = get_cart_total(cdata, getState());
                  var cart = {
                    list: cdata,
                    isFetching: 1,
                    total: final_total
                  };
                } else {
                  var _final_total11 = get_empty_cart_total();
                  var cart = {
                    list: cdata,
                    isFetching: 1,
                    total: _final_total11
                  };
                }
                dispatch(setCartProducts(cart));
              });
            }
          });
        }
      });
    }
  };
};
function ModifyProductToIndexDb(pro_data) {
  var products = pro_data.send_data;
  var current_cart = pro_data.current_cart;
  var product = pro_data.virtual_product;
  var qty = pro_data.quantity ? parseInt(pro_data.quantity) : "";
  var var_id = pro_data.var_id ? pro_data.var_id : "";
  var modifiedPrice = pro_data.modifiedPrice || 0 === pro_data.modifiedPrice ? pro_data.modifiedPrice : "";
  var modifiedWeight = pro_data.modifiedWeight ? pro_data.modifiedWeight : "";
  var product_name = pro_data.product_name ? pro_data.product_name : "";
  var modifiedQuantity = pro_data.modifiedQuantity ? pro_data.modifiedQuantity : "";
  var current_cart_length = Object.keys(products[0].cart).length;
  var product_data = products[0].cart;
  var product_index = product;
  var discount_percentage = 0;
  var productWeight = 0;
  var weight_discount_percentage = 0;
  var single_tax = 0;
  var remove_id = "";
  var cartItemId = pro_data.cartItemId;
  if ((0,_babel_runtime_helpers_typeof__WEBPACK_IMPORTED_MODULE_0__["default"])(product) === "object") {
    product_index = product.product_id;
  }
  var symbol_position = "L";
  if (products.length <= 0) {
    product_data = [];
  } else {
    product_data = Array.from(products[0].cart);
  }
  if (current_cart_length) {
    for (var l = 0; l < products[0].cart.length; l++) {
      remove_id = product_data[l]["remove"];
      (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.doAction)(ADD_ADDITIONAL_KEY_IN_DB, pro_data, remove_id, cartItemId);
      if (product_data[l]["virtual"] == true && cartItemId == product_data[l]["cartItemId"]) {
        if (modifiedQuantity) {
          product_data[l]["quantity"] = modifiedQuantity;
        } else {
          product_data[l]["quantity"] = qty;
        }
        if (product_data[l]["quantity"] < 1) {
          var final_object = product_data.filter(function (item) {
            return item.product_id != product_index;
          });
          Update_Cart(final_object, current_cart);
          break;
        }
        if (!!modifiedPrice || 0 <= parseFloat(modifiedPrice)) {
          product_data[l]["uf"] = modifiedPrice;
        }
        product_data[l]["uf_total"] = parseFloat(product_data[l]["quantity"] * product_data[l]["uf"]).toFixed(2);
        discount_percentage = (product_data[l]["special"] - product_data[l]["uf"]) * 100 / product_data[l]["special"];
        single_tax = parseFloat(product_data[l]["originalTax"]);
        single_tax -= discount_percentage * single_tax / 100;
        product_data[l]["price"] = product_data[l]["uf"] - single_tax;
        product_data[l]["tax"] = product_data[l]["quantity"] * single_tax;
        if (symbol_position == "L") {
          product_data[l]["total"] = product_data[l]["uf_total"];
        } else {
          product_data[l]["total"] = product_data[l]["uf_total"];
        }
        break;
      } else {
        if (cartItemId == product_data[l]["cartItemId"]) {
          single_tax = parseFloat(product.originalTax);
          if (modifiedWeight) {
            productWeight = product.weight;
            weight_discount_percentage = (productWeight - modifiedWeight) * 100 / productWeight;
            product.special -= weight_discount_percentage * product.special / 100;
            single_tax -= weight_discount_percentage * single_tax / 100;
          }
          if (!!modifiedPrice || 0 <= parseFloat(modifiedPrice)) {
            product_data[l]["uf"] = modifiedPrice;
          }
          discount_percentage = (product_data[l]["special"] - product_data[l]["uf"]) * 100 / product_data[l]["special"];
          single_tax -= discount_percentage * single_tax / 100;
          if (var_id) {
            single_tax = product_data[l]["options"]["originalTax"];
            if (modifiedPrice) {
              product_data[l]["uf"] = modifiedPrice;
            }
            discount_percentage = (product_data[l]["special"] - product_data[l]["uf"]) * 100 / product_data[l]["special"];
            single_tax -= discount_percentage * single_tax / 100;
            if (product_data[l]["options"].var_id == var_id) {
              var option_stock = 0;
              jQuery.each(product.variations.variation, function (i, val) {
                if (val.var_id == var_id) {
                  option_stock = val.stock;
                }
              });
              if (modifiedQuantity) {
                if (option_stock < modifiedQuantity) {
                  react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error("".concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, " ").concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.for, " - ").concat(product.title, " one"), {
                    id: "wkwcpos-no-stock-available-for-product",
                    duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
                  });
                  break;
                }
                product_data[l]["quantity"] = modifiedQuantity;
              } else {
                if (option_stock < qty) {
                  react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error("".concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, " ").concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.for, " - ").concat(product.title, " two"), {
                    id: "wkwcpos-no-stock-available-for-product",
                    duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
                  });
                  break;
                }
                product_data[l]["quantity"] = qty;
              }
              product_data[l]["tax"] = product_data[l]["quantity"] * single_tax;
              if (product_data[l]["quantity"] < 1) {
                var _final_object = product_data.filter(function (item) {
                  return item.product_id != product_index;
                });
                Update_Cart(_final_object, current_cart);
                break;
              }
            }
            if (modifiedWeight) {
              productWeight = product_data[l]["options"]["weight"];
              weight_discount_percentage = (productWeight - modifiedWeight) * 100 / productWeight;
              single_tax -= weight_discount_percentage * single_tax / 100;
            }
            product_data[l]["options"]["tax"] = product_data[l]["quantity"] * single_tax;
          } else {
            if (modifiedQuantity) {
              if (product.stock < modifiedQuantity && product.stock != -1) {
                react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error("".concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, " ").concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.for, " - ").concat(product.title, " three"), {
                  id: "wkwcpos-no-stock-available-for-product",
                  duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
                });
                break;
              }
              product_data[l]["quantity"] = modifiedQuantity;
            } else {
              if (product.stock < qty && product.stock != -1) {
                react_hot_toast__WEBPACK_IMPORTED_MODULE_7__["default"].error("".concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.no_stock_available, " ").concat(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.for, " - ").concat(product.title, " four"), {
                  id: "wkwcpos-no-stock-available-for-product",
                  duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_4__.getToastDuration)()
                });
                break;
              }
              product_data[l]["quantity"] = qty;
            }
            if (product_data[l]["quantity"] < 1) {
              var _final_object2 = product_data.filter(function (item) {
                return item.product_id != product_index;
              });
              Update_Cart(_final_object2, current_cart);
              break;
            }
            product_data[l]["tax"] = product_data[l]["quantity"] * single_tax;
          }
          product_data[l]["uf_total"] = parseFloat(product_data[l]["quantity"] * product_data[l]["uf"]).toFixed(2);
          if (symbol_position == "L") {
            product_data[l]["total"] = product_data[l]["uf_total"];
          } else {
            product_data[l]["total"] = product_data[l]["uf_total"];
          }
        }
      }
    }
  }
  product_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(ADD_META_DATA_IN_POS_RE_CART, product_data, product, pro_data);
  (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.doAction)(PERFORM_ACTION_IN_POS_RE_CART, product_data, product, pro_data, remove_id);
  var cart_data = {
    id: current_cart,
    cart_id: current_cart,
    cart: product_data
  };
  var is_cart_put = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_PERFORM_IS_CART_PUT, true);
  if (is_cart_put) {
    cart_data = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(WKWCPOS_MODIFY_CART_DATA_BEFORE_PUT_ON_RE_CART, cart_data, product_data, product, pro_data, remove_id);
    _wkwcpos_database__WEBPACK_IMPORTED_MODULE_3__["default"].pos_cart.put(cart_data).catch("DataError", function (e) {
      // Failed with DataError
      console.error("Data error: " + e.message);
    }).catch(Error, function (e) {
      // Any other error derived from standard Error
      console.error("Error: " + e.message);
    }).catch(function (e) {
      // Other error such as a string was thrown
      console.error(e);
    });
    return true;
  }
}
function get_empty_cart_total() {
  var cart_total = parseFloat(0).toFixed(2);
  var cart_subtotal = parseFloat(0).toFixed(2);
  var total_discount = parseFloat(0).toFixed(2);
  var tax_total = parseFloat(0).toFixed(2);
  var total = {
    cart_subtotal: cart_subtotal,
    tax_total: tax_total,
    total_discount: total_discount,
    cart_total: cart_total
  };
  return total;
}
function get_cart_total() {
  var dbcart = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
  var state = arguments.length > 1 ? arguments[1] : undefined;
  var state_cart = "";
  var cart_products = "";
  if (dbcart) {
    cart_products = dbcart;
  } else {
    state_cart = state.cart;
    cart_products = state_cart.list;
  }
  var state_discount = state.discount.list;
  var state_tax = state.tax.list;
  var state_coupon = state.coupon.list;
  var state_products = state.products.list;
  var current_cart = state.current_cart;
  var cart_total = 0;
  var tax_total = 0;
  var total_discount = 0;
  var tax = {};
  var pos_cart = "";
  var uf_cart_total = 0;
  var uf_cart_uf_total = 0;
  var cart_subtotal = 0;
  var tax_amt = 0;
  var discount_tax = 0;
  var coupon_tax = 0;
  var coupon_amount = 0;
  var symbol_position = "L";
  var final_amount = 0;
  if (cart_products.length) {
    cart_products = cart_products.filter(function (obj) {
      return obj.cart_id == current_cart;
    });
    pos_cart = cart_products[0].cart;
    if (pos_cart != undefined && pos_cart.length > 0) {
      var uf_total = pos_cart.map(function (val, i) {
        return !!parseFloat(val.uf_total) ? parseFloat(val.uf_total) : 0;
      });
      var cart_uf_total = pos_cart.map(function (val, i) {
        var ufTotal = !!parseFloat(val.uf_total) ? parseFloat(val.uf_total) : 0;
        var tax = !!parseFloat(val.tax) ? parseFloat(val.tax) : 0;
        return ufTotal + tax;
      });
      tax_amt = pos_cart.map(function (val, i) {
        if (val.options == "false") {
          var Ttax = parseFloat(tax_amt) + parseFloat(val.tax).toFixed(2);
          return Ttax; //tax calculation
        } else {
          var _Ttax = parseFloat(tax_amt) + parseFloat(val.options.tax).toFixed(2);
          return _Ttax; //tax calculation
        }
      });
      tax_amt = tax_amt.reduce(function (k, l) {
        return parseFloat(k) + parseFloat(l);
      }, 0);
      if (uf_total) {
        uf_cart_total = uf_total.reduce(function (a, b) {
          return parseFloat(a) + parseFloat(b);
        }, 0);
        uf_cart_uf_total = cart_uf_total.reduce(function (a, b) {
          return parseFloat(a) + parseFloat(b);
        }, 0);
        cart_subtotal = uf_cart_total.toFixed(2);
        tax_reduce = 0;
        if (state_coupon.length > 0) {
          coupon_amount = get_coupon_amt(state_coupon, pos_cart, current_cart, uf_cart_total, state_products);
          if (tax_amt > 0) {
            tax_reduce += get_reduce_tax_amt(state_coupon, pos_cart, current_cart, tax_amt, state_products, state_tax);
          }
        }
        if (state_discount.length > 0) {
          var testBool = cart_final_total(uf_cart_uf_total, current_cart, state_discount);
          var testBool1 = cart_final_total(uf_cart_total, current_cart, state_discount);
          if (tax_amt > 0) {
            tax_reduce += testBool.discount - testBool1.discount;
          }
          uf_cart_total = parseFloat(testBool1.total);
          total_discount = testBool1.discount;
        }
        tax_amt = tax_reduce > 0 ? tax_amt - tax_reduce : tax_amt;
        if (coupon_amount > 0) {
          if (uf_cart_total > 0) {
            final_amount = uf_cart_total - coupon_amount;
          } else {
            final_amount = 0;
          }
          final_amount = final_amount.toFixed(2);
        } else {
          final_amount = uf_cart_total;
        }
        state_tax = Object.values(state_tax);
        if (state_tax.length > 0) {
          tax = calculate_tax(state_tax, state_discount, state_coupon, cart_subtotal, pos_cart, state_products);
          coupon_tax = tax.coupon_tax;
          discount_tax = tax.discount_tax;
        }
        if (final_amount > 0) {
          if (state_discount.length > 0) {
            cart_total = parseFloat(final_amount) - parseFloat(discount_tax) - parseFloat(coupon_tax) + parseFloat(tax_amt);
          } else {
            cart_total = parseFloat(tax_amt) + parseFloat(final_amount) - parseFloat(discount_tax) - parseFloat(coupon_tax);
          }
          tax_amt = parseFloat(tax_amt) - parseFloat(discount_tax) - parseFloat(coupon_tax);
          if (tax_amt < 0) {
            tax_amt = parseFloat(0).toFixed(2);
            cart_total = parseFloat(tax_amt) + parseFloat(final_amount);
          }
        } else {
          cart_total = parseFloat(final_amount);
        }
        tax_total = parseFloat(tax_amt).toFixed(2);
        if (final_amount < 0) {
          cart_total = parseInt(0).toFixed(2);
          total_discount = parseInt(0).toFixed(2);
          tax_total = parseFloat(tax_amt).toFixed(2);
        }
        if (parseFloat(tax_total) < 0) {
          tax_total = 0;
        }
        var total = {
          cart_subtotal: cart_subtotal,
          tax_total: tax_total,
          total_discount: total_discount,
          cart_total: cart_total
        };
      }
    } else {
      var total = get_empty_cart_total();
    }
  } else {
    var total = get_empty_cart_total();
  }
  return total;
}
function calculate_tax(taxes, state_discount, state_coupon, uf_cart_total, pos_cart, pos_products) {
  var return_tax = {};
  var coupon_tax = 0;
  var discount_tax = 0;
  var category_array = [];
  if (taxes !== undefined && taxes !== "undefined" && Object.keys(taxes).length != 0) {
    taxes.forEach(function (tax) {
      if (state_discount.length > 0) {
        var discount = state_discount[0].discount;
        if (discount.type == "percentage") {
          var amt = uf_cart_total * (discount.amount / 100);

          // discount_tax = discount_tax + (tax.rate) * (amt / 100);
        }
      }
      if (state_coupon.length > 0) {
        var pos_coupon = state_coupon[0].coupon;
        jQuery.each(pos_coupon, function (key, value) {
          for (var i = 0; i < pos_cart.length; i++) {
            var one_time = true;
            jQuery.each(pos_products, function (key, value) {
              if (value.product_id == pos_cart[i]["product_id"]) {
                category_array = value.categories;
              }
            });
            value.product_categories.forEach(function (element) {
              category_array.forEach(function (cat_id) {
                if (element == cat_id && one_time) {
                  if (value.price != undefined) {
                    if (value.type == "percent") {
                      one_time = false;
                      var _amt = uf_cart_total * (value.price / 100);
                      coupon_tax = coupon_tax + tax.rate * (_amt / 100);
                    } else if (value.type == "fixed_cart") {
                      coupon_tax = value.coup_tax;
                      one_time = false;
                    }
                  }
                }
              });
            });
          }
        });
      }
    });
    var return_tax = {
      coupon_tax: coupon_tax,
      discount_tax: discount_tax
    };
  }
  return return_tax;
}
function cart_final_total(cart_total, current_cart, disc) {
  var gcart_total = cart_total;
  var uf_total_discount = 0;
  if (disc[0].cart_id == current_cart) {
    var discount = disc[0].discount;
    if (!jQuery.isEmptyObject(discount)) {
      if (discount.type == "percentage") {
        var amt = discount.amount;
        var uf_total_discount = amt / 100 * cart_total;
        if (cart_total - uf_total_discount > 0) {
          gcart_total = cart_total - uf_total_discount;
        } else {
          gcart_total = parseFloat(0);
        }
        gcart_total = gcart_total.toFixed(2);
      } else {
        var uf_total_discount = discount.amount;
        if (cart_total - uf_total_discount > 0) {
          gcart_total = cart_total - uf_total_discount;
        } else {
          gcart_total = parseFloat(0);
        }
        gcart_total = gcart_total.toFixed(2);
      }
    }
  } else {
    var uf_total_discount = 0;
    if (cart_total - uf_total_discount > 0) {
      gcart_total = cart_total - uf_total_discount;
    } else {
      gcart_total = parseFloat(0);
    }
    gcart_total = gcart_total.toFixed(2);
  }
  var temObj = {
    total: gcart_total,
    discount: uf_total_discount
  };
  temObj = (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(UPDATE_DISCOUNT_IN_CART_TOTAL, temObj, cart_total, current_cart, disc);
  return temObj;
}
function get_coupon_amt(coupons, pos_cart, current_cart, uf_cart_total, pos_products) {
  var coupon_amount = 0;
  var fake_cart = coupons[0].cart_id;
  if (fake_cart == current_cart) {
    var pos_coupon = coupons[0].coupon;
    pos_coupon.forEach(function (coupon) {
      var validCart = false;
      pos_cart.forEach(function (product) {
        if ((!!coupon.product_ids.length || !!coupon.product_categories.length) && !product.virtual) {
          if (coupon.product_ids.includes(parseInt(product.product_id)) || intersect(coupon.product_categories, product.categories)) {
            validCart = true;
          }
        } else {
          validCart = true;
        }
      });
      if (validCart) {
        if ("fixed_cart" === coupon.type) {
          coupon_amount += parseFloat(coupon.price);
        } else {
          coupon_amount += parseFloat(coupon.price * uf_cart_total / 100);
        }
      }
    });
  }
  return (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(MODIFY_GET_COUPON_AMOUNT_DATA, coupon_amount, coupons, pos_cart, current_cart, uf_cart_total);
}
function get_reduce_tax_amt(coupons, pos_cart, current_cart, uf_cart_total, pos_products, taxes) {
  var tax_amount = 0;
  var fake_cart = coupons[0].cart_id;
  if (fake_cart == current_cart) {
    var pos_coupon = coupons[0].coupon;
    pos_coupon.forEach(function (coupon, key) {
      var totalItems = pos_cart.reduce(function (totalItem, product) {
        if ((!!coupon.product_ids.length || !!coupon.product_categories.length) && !product.virtual) {
          if (coupon.product_ids.includes(parseInt(product.product_id)) || intersect(coupon.product_categories, product.categories)) {
            totalItem += parseInt(product.quantity);
          }
        } else {
          totalItem += parseInt(product.quantity);
        }
        return totalItem;
      }, 0);
      pos_cart.forEach(function (product) {
        var rTax = 0;
        var couponAmount = "fixed_cart" === coupon.type ? parseFloat(coupon.price) / totalItems * parseInt(product.quantity) : uf_cart_total * parseFloat(coupon.price) / 100;
        var taxData = !!taxes.length && taxes.filter(function (tax) {
          return tax.tax_class === product.tax_class;
        });
        if (!!taxData && !!taxData.length) {
          taxData = taxData.at(0);
          if ((!!coupon.product_ids.length || !!coupon.product_categories.length) && !product.virtual) {
            if (coupon.product_ids.includes(parseInt(product.product_id)) || !!intersect(coupon.product_categories, product.categories).length) {
              if ("fixed_cart" === coupon.type) {
                rTax += couponAmount * taxData.rate / 100;
              } else {
                rTax += couponAmount / totalItems * parseInt(product.quantity);
              }
            }
          } else {
            if ("fixed_cart" === coupon.type) {
              rTax += couponAmount * taxData.rate / 100;
            } else {
              rTax += couponAmount / totalItems * parseInt(product.quantity);
            }
          }
          tax_amount += rTax;
        }
      });
    });
  }
  return (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_5__.applyFilters)(MODIFY_GET_COUPON_TAX_AMOUNT_DATA, tax_amount, coupons, pos_cart, current_cart, uf_cart_total, taxes);
}

/***/ }),

/***/ "../woo-point-of-sale/src/js/actions/coupon/index.js":
/*!***********************************************************!*\
  !*** ../woo-point-of-sale/src/js/actions/coupon/index.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ApplyCoupon: () => (/* binding */ ApplyCoupon),
/* harmony export */   ApplyCustomerCoupon: () => (/* binding */ ApplyCustomerCoupon),
/* harmony export */   POS_COUPON: () => (/* binding */ POS_COUPON),
/* harmony export */   RemoveCoupon: () => (/* binding */ RemoveCoupon),
/* harmony export */   getAllCouponWC: () => (/* binding */ getAllCouponWC),
/* harmony export */   setCoupon: () => (/* binding */ setCoupon)
/* harmony export */ });
/* harmony import */ var _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wkwcpos-database */ "../woo-point-of-sale/src/js/database.js");
/* harmony import */ var _wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wkwcpos-translation */ "../woo-point-of-sale/src/js/translation.js");
/* harmony import */ var _cart__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../cart */ "../woo-point-of-sale/src/js/actions/cart/index.js");
/* harmony import */ var _wkwcpos_hash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wkwcpos-hash */ "../woo-point-of-sale/src/js/hash.js");
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-hot-toast */ "../woo-point-of-sale/node_modules/react-hot-toast/dist/index.mjs");





var POS_COUPON = 'POS_COUPON';
var setCoupon = function setCoupon(coupon) {
  return {
    type: POS_COUPON,
    coupon: coupon
  };
};
var getAllCouponWC = function getAllCouponWC() {
  return function (dispatch) {
    LoadCouponsIndexDB().then(function (result) {
      if (result.length > 0) {
        var coupon = {
          list: result,
          isFetching: 1
        };
      } else {
        var coupon = {
          list: '',
          isFetching: 1
        };
      }
      dispatch(setCoupon(coupon));
    });
  };
};
function LoadCouponsIndexDB() {
  return new Promise(function (resolve, reject) {
    _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__["default"].table('pos_coupon').toArray().then(function (coData) {
      resolve(coData);
    });
  });
}
var ApplyCoupon = function ApplyCoupon(coupon) {
  return function (dispatch, getState) {
    var current_cart = getState().current_cart;
    LoadCouponsIndexDB().then(function (res) {
      if (res.length > 0) {
        var checkCouponAlreadyApplied = res[0].coupon.filter(function (obj) {
          return coupon.code == obj.code;
        });
        if (checkCouponAlreadyApplied.length == 0) {
          res[0].coupon.push(coupon);
          return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__["default"].table('pos_coupon').where("cart_id").equals(current_cart).modify({
            coupon: res[0].coupon
          }).then(function (coData) {
            if (coData) {
              var coup = {
                list: res,
                isFetching: 1
              };
              react_hot_toast__WEBPACK_IMPORTED_MODULE_4__["default"].success(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.coupon_applied_text, {
                id: 'wkwcpos-no-stock-available',
                duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_3__.getToastDuration)()
              });
              dispatch(setCoupon(coup));
              dispatch((0,_cart__WEBPACK_IMPORTED_MODULE_2__.getAllCartProducts)());
            }
          });
        } else {
          react_hot_toast__WEBPACK_IMPORTED_MODULE_4__["default"].error(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.coupon_already_applied, {
            id: 'wkwcpos-coupon-already-applied',
            duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_3__.getToastDuration)()
          });
        }
      } else {
        var letDbData = {
          id: current_cart,
          cart_id: current_cart,
          coupon: [coupon]
        };
        return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__["default"].table('pos_coupon').put(letDbData).then(function (coData) {
          var coup = {
            list: [letDbData],
            isFetching: 1
          };
          react_hot_toast__WEBPACK_IMPORTED_MODULE_4__["default"].success(_wkwcpos_translation__WEBPACK_IMPORTED_MODULE_1__.translation.coupon_applied_text, {
            id: 'wkwcpos-no-stock-available',
            duration: (0,_wkwcpos_hash__WEBPACK_IMPORTED_MODULE_3__.getToastDuration)()
          });
          dispatch(setCoupon(coup));
          dispatch((0,_cart__WEBPACK_IMPORTED_MODULE_2__.getAllCartProducts)());
        });
      }
    });
  };
};
var RemoveCoupon = function RemoveCoupon(current_cart, couponcode) {
  return function (dispatch) {
    LoadCouponsIndexDB().then(function (res) {
      if (res.length > 0) {
        var latest_coupon = res[0].coupon.filter(function (coup) {
          return coup.code != couponcode;
        });
        return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__["default"].table('pos_coupon').where("cart_id").equals(current_cart).modify({
          coupon: latest_coupon
        }).then(function (coData) {
          if (coData) {
            res[0].coupon = latest_coupon;
            var coup = {
              list: res,
              isFetching: 1
            };
            dispatch(setCoupon(coup));
            dispatch((0,_cart__WEBPACK_IMPORTED_MODULE_2__.getAllCartProducts)());
          }
        });
      }
    });
  };
};
var ApplyCustomerCoupon = function ApplyCustomerCoupon(coupon) {
  return function (dispatch, getState) {
    return new Promise(function (resolve, reject) {
      var current_cart = getState().current_cart;
      var result = LoadCouponsIndexDB().then(function (res) {
        if (!coupon) {
          return false;
        }
        if (res.length > 0) {
          var checkCouponAlreadyApplied = res[0].coupon.filter(function (obj) {
            return coupon.code == obj.code;
          });
          if (checkCouponAlreadyApplied.length == 0) {
            res[0].coupon.push(coupon);
            return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__["default"].table('pos_coupon').where("cart_id").equals(current_cart).modify({
              coupon: res[0].coupon
            }).then(function (coData) {
              if (coData) {
                var coup = {
                  list: res,
                  isFetching: 1
                };
                dispatch(setCoupon(coup));
                dispatch((0,_cart__WEBPACK_IMPORTED_MODULE_2__.getAllCartProducts)());
              }
            });
          }
        } else {
          var letDbData = {
            id: current_cart,
            cart_id: current_cart,
            coupon: [coupon]
          };
          return _wkwcpos_database__WEBPACK_IMPORTED_MODULE_0__["default"].table('pos_coupon').put(letDbData).then(function (coData) {
            var coup = {
              list: [letDbData],
              isFetching: 1
            };
            dispatch(setCoupon(coup));
            dispatch((0,_cart__WEBPACK_IMPORTED_MODULE_2__.getAllCartProducts)());
          });
        }
        return false;
      });
      resolve(result);
    });
  };
};

/***/ }),

/***/ "../woo-point-of-sale/src/js/actions/loader/index.js":
/*!***********************************************************!*\
  !*** ../woo-point-of-sale/src/js/actions/loader/index.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   setLoader: () => (/* binding */ setLoader)
/* harmony export */ });
var POS_LOADER = 'POS_LOADER';
/**
 * Handle loader.
 * 
 * @param  {status} bool Status.
 * @param  {fullscreen} bool fullscreen status.
 * @param  {text} string Loading text.
 * @returns 
 */
var setLoader = function setLoader() {
  var status = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  var fullscreen = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var text = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  return function (dispatch) {
    var loader = {
      status: status,
      fullscreen: fullscreen,
      text: text
    };
    dispatch({
      type: POS_LOADER,
      loader: loader
    });
  };
};

/***/ }),

/***/ "../woo-point-of-sale/src/js/config/index.js":
/*!***************************************************!*\
  !*** ../woo-point-of-sale/src/js/config/index.js ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
var GLOBAL_VARIABLES = window.wkwcpos_variables;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (GLOBAL_VARIABLES);

/***/ }),

/***/ "../woo-point-of-sale/src/js/database.js":
/*!***********************************************!*\
  !*** ../woo-point-of-sale/src/js/database.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DATABASE_MODIFY_TABLES_FILTER: () => (/* binding */ DATABASE_MODIFY_TABLES_FILTER),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var dexie__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! dexie */ "../woo-point-of-sale/node_modules/dexie/dist/modern/dexie.mjs");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__);


var DATABASE_MODIFY_TABLES_FILTER = 'wkwcpos_modify_database_tables';
var database = new dexie__WEBPACK_IMPORTED_MODULE_0__["default"]('pos');
var tables = apif_script.index_tables;
database.version(1).stores(tables);
(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_1__.applyFilters)(DATABASE_MODIFY_TABLES_FILTER, database);

// Put some data into it
database.pos_temp.put({
  id: 0
}).then(function () {
  // Then when data is stored, read from it
  return database.pos_temp.get(0);
}).then(function (current_cart) {}).catch(function (error) {
  // Finally don't forget to catch any error
  // that could have happened anywhere in the
  // code blocks above.
  alert("Ooops: " + error);
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (database);

/***/ }),

/***/ "../woo-point-of-sale/src/js/hash.js":
/*!*******************************************!*\
  !*** ../woo-point-of-sale/src/js/hash.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GenerateHash: () => (/* binding */ GenerateHash),
/* harmony export */   GetSessionId: () => (/* binding */ GetSessionId),
/* harmony export */   POSGetRequest: () => (/* binding */ POSGetRequest),
/* harmony export */   POSGetSessionIDRequest: () => (/* binding */ POSGetSessionIDRequest),
/* harmony export */   POSPostRequest: () => (/* binding */ POSPostRequest),
/* harmony export */   POSPostRequestWithFileUploader: () => (/* binding */ POSPostRequestWithFileUploader),
/* harmony export */   getToastDuration: () => (/* binding */ getToastDuration),
/* harmony export */   getToken: () => (/* binding */ getToken),
/* harmony export */   getTokenData: () => (/* binding */ getTokenData)
/* harmony export */ });
/* harmony import */ var _babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @babel/runtime/helpers/defineProperty */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/defineProperty.js");
/* harmony import */ var _babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @babel/runtime/helpers/asyncToGenerator */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _config__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./config */ "../woo-point-of-sale/src/js/config/index.js");


function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0,_babel_runtime_helpers_defineProperty__WEBPACK_IMPORTED_MODULE_0__["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }


var MODIFY_TOAST_SHOW_DURATION = "wkwcpos_modify_toast_show_duration";
var GenerateHash = function GenerateHash(session_id) {
  var APIDATA = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
  return !!session_id ? session_id : GetSessionId();
};
var GetSessionId = function GetSessionId() {
  if (localStorage) {
    return localStorage.getItem("WKWCPOS_API_SESSION_ID");
  } else {
    return "";
  }
};
var POSGetRequest = function POSGetRequest(url) {
  var APIDATA = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
  return new Promise(function (resolve, reject) {
    var session_id = GetSessionId();
    var hash = session_id ? GenerateHash(session_id, APIDATA) : "";
    fetch(url, {
      method: "GET",
      headers: new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        authkey: hash
      })
    }).then(function (response) {
      return response.json();
    }).then(function (json) {
      if (Object.keys(json).length > 0) {
        if (json.success === false && !!(json !== null && json !== void 0 && json.session_id) && json.status === 401) {
          _setSession(json.session_id);
          POSGetRequest(url, APIDATA).then(function (res) {
            resolve(res);
          });
        } else {
          resolve(json);
        }
      }
    }).catch(function () {
      resolve([]);
    });
  });
};
var POSPostRequest = function POSPostRequest(url, post) {
  var APIDATA = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
  post.logged_in_user_id = apif_script.logged_in.user_id;
  return new Promise(function (resolve, reject) {
    var session_id = GetSessionId();
    var hash = session_id ? GenerateHash(session_id, APIDATA) : "";
    fetch(url, {
      method: "POST",
      headers: new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        authkey: hash
      }),
      body: JSON.stringify(post)
    }).then(function (response) {
      return response.json();
    }).then(function (json) {
      if (Object.keys(json).length > 0) {
        if (json.success === false && !!(json !== null && json !== void 0 && json.session_id) && json.status === 401) {
          _setSession(json.session_id);
          POSPostRequest(url, post, APIDATA).then(function (res) {
            resolve(res);
          });
        } else {
          resolve(json);
        }
      }
      resolve(json);
    }).catch(function () {
      resolve([]);
    });
  });
};

/**
 *
 * @param string url Request URL.
 * @param object formData FormData Object
 * @returns
 */
var POSPostRequestWithFileUploader = function POSPostRequestWithFileUploader(url, formData) {
  formData.append("logged_in_user_id", apif_script.logged_in.user_id);
  return new Promise(function (resolve, reject) {
    var session_id = GetSessionId();
    var hash = session_id ? GenerateHash(session_id) : "";
    fetch(url, {
      method: "POST",
      contentType: false,
      processData: false,
      headers: new Headers({
        authkey: hash
      }),
      body: formData
    }).then(function (response) {
      return response.json();
    }).then(function (json) {
      resolve(json);
    }).catch(function () {
      resolve([]);
    });
  });
};
var POSGetSessionIDRequest = function POSGetSessionIDRequest(url) {
  var post = {
    logged_in_user_id: apif_script.logged_in.user_id
  };
  return new Promise(function (resolve, reject) {
    var session_id = GetSessionId();
    var hash = session_id ? GenerateHash(session_id) : "";
    fetch(url, {
      method: "POST",
      headers: new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        authkey: hash
      }),
      body: JSON.stringify(post)
    }).then(function (response) {
      return response.json();
    }).then(function (json) {
      if (json.success === false && !!(json !== null && json !== void 0 && json.session_id) && json.status === 401) {
        _setSession(json.session_id);
        resolve([]);
      } else {
        resolve([]);
      }
    }).catch(function () {
      resolve([]);
    });
  });
};
var getToastDuration = function getToastDuration() {
  var duration = apif_script.wkwcpos_toast_duration;
  duration = parseInt(duration) ? parseInt(duration) : 2000;
  return (0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_2__.applyFilters)(MODIFY_TOAST_SHOW_DURATION, duration);
};
var _setSession = function _setSession(session_id) {
  if (localStorage) {
    localStorage.setItem("WKWCPOS_API_SESSION_ID", session_id);
  }
};

/**
 * Get jwt token to connect socket.
 *
 * @returns Jwt token or false if token not found.
 */
var getToken = /*#__PURE__*/function () {
  var _ref = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__["default"])(function () {
    var API = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "";
    return /*#__PURE__*/regeneratorRuntime.mark(function _callee() {
      var token, APIDATA;
      return regeneratorRuntime.wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            token = false;
            APIDATA = _config__WEBPACK_IMPORTED_MODULE_3__["default"];
            if (API !== "") {
              APIDATA = API;
            }
            _context.next = 5;
            return POSPostRequest(APIDATA.WK_GET_JWT_TOKEN_ENDPOINT, {}, APIDATA).then(function (response) {
              token = !!response && !(response !== null && response !== void 0 && response.error) && !!(response !== null && response !== void 0 && response.token) ? response.token : false;
            });
          case 5:
            return _context.abrupt("return", token);
          case 6:
          case "end":
            return _context.stop();
        }
      }, _callee);
    })();
  });
  return function getToken() {
    return _ref.apply(this, arguments);
  };
}();

/**
 * Get token data.
 *
 * @param {string} token JWT token.
 *
 * @returns {object|bool} tokenData Token data or false.
 */
var getTokenData = function getTokenData(token) {
  var _payload;
  var tokenData = false;
  var payload = token.split(".");
  payload = !!((_payload = payload) !== null && _payload !== void 0 && _payload.length) && payload.length > 2 ? payload[1] : false;
  if (payload) {
    tokenData = JSON.parse(atob(payload));
  }
  return tokenData;
};

/**
 *  Fetch request.
 *
 * @param {string} method Request method.
 * @param {string} url Request url.
 * @param {object} body Request object.
 * @param {object} headers Request headers.
 *
 * @returns {object | error } Response.
 */
var fetchRequest = /*#__PURE__*/function () {
  var _ref2 = (0,_babel_runtime_helpers_asyncToGenerator__WEBPACK_IMPORTED_MODULE_1__["default"])(function () {
    var method = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : "POST";
    var url = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "";
    var body = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var headers = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
    return /*#__PURE__*/regeneratorRuntime.mark(function _callee2() {
      var requestData, response;
      return regeneratorRuntime.wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.prev = 0;
            requestData = {
              method: method,
              headers: _objectSpread({
                "Content-Type": "application/x-www-form-urlencoded",
                "Cache-Control": "no-cache"
              }, headers),
              body: new URLSearchParams(body)
            };
            _context2.next = 4;
            return fetch(url, requestData).then(function (response) {
              return response.ok ? response.json() : false;
            });
          case 4:
            response = _context2.sent;
            return _context2.abrupt("return", response);
          case 8:
            _context2.prev = 8;
            _context2.t0 = _context2["catch"](0);
            throw _context2.t0;
          case 11:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[0, 8]]);
    })();
  });
  return function fetchRequest() {
    return _ref2.apply(this, arguments);
  };
}();

/***/ }),

/***/ "../woo-point-of-sale/src/js/translation.js":
/*!**************************************************!*\
  !*** ../woo-point-of-sale/src/js/translation.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   translation: () => (/* binding */ translation)
/* harmony export */ });
var variable_array = apif_script.pos_tr;
var translations = variable_array;
translations.currency_code = "";
translations.user_login = 0;
translations.page = 0;
var translation = translations;

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

module.exports = (function() { return this["React"]; }());

/***/ }),

/***/ "@wordpress/hooks":
/*!****************************************!*\
  !*** external {"this":["wp","hooks"]} ***!
  \****************************************/
/***/ ((module) => {

module.exports = (function() { return this["wp"]["hooks"]; }());

/***/ }),

/***/ "@wordpress/i18n":
/*!***************************************!*\
  !*** external {"this":["wp","i18n"]} ***!
  \***************************************/
/***/ ((module) => {

module.exports = (function() { return this["wp"]["i18n"]; }());

/***/ }),

/***/ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js":
/*!****************************************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ _asyncToGenerator)
/* harmony export */ });
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c),
      u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function () {
    var t = this,
      e = arguments;
    return new Promise(function (r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
      }
      _next(void 0);
    });
  };
}


/***/ }),

/***/ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/defineProperty.js":
/*!**************************************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/defineProperty.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ _defineProperty)
/* harmony export */ });
/* harmony import */ var _toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./toPropertyKey.js */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js");

function _defineProperty(e, r, t) {
  return (r = (0,_toPropertyKey_js__WEBPACK_IMPORTED_MODULE_0__["default"])(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}


/***/ }),

/***/ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/toPrimitive.js":
/*!***********************************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/toPrimitive.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ toPrimitive)
/* harmony export */ });
/* harmony import */ var _typeof_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./typeof.js */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/typeof.js");

function toPrimitive(t, r) {
  if ("object" != (0,_typeof_js__WEBPACK_IMPORTED_MODULE_0__["default"])(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != (0,_typeof_js__WEBPACK_IMPORTED_MODULE_0__["default"])(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}


/***/ }),

/***/ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js":
/*!*************************************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/toPropertyKey.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ toPropertyKey)
/* harmony export */ });
/* harmony import */ var _typeof_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./typeof.js */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/typeof.js");
/* harmony import */ var _toPrimitive_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./toPrimitive.js */ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/toPrimitive.js");


function toPropertyKey(t) {
  var i = (0,_toPrimitive_js__WEBPACK_IMPORTED_MODULE_1__["default"])(t, "string");
  return "symbol" == (0,_typeof_js__WEBPACK_IMPORTED_MODULE_0__["default"])(i) ? i : i + "";
}


/***/ }),

/***/ "../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/typeof.js":
/*!******************************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/@babel/runtime/helpers/esm/typeof.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ _typeof)
/* harmony export */ });
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}


/***/ }),

/***/ "../woo-point-of-sale/node_modules/dexie/dist/modern/dexie.mjs":
/*!*********************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/dexie/dist/modern/dexie.mjs ***!
  \*********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dexie: () => (/* binding */ Dexie$1),
/* harmony export */   RangeSet: () => (/* binding */ RangeSet),
/* harmony export */   "default": () => (/* binding */ Dexie$1),
/* harmony export */   liveQuery: () => (/* binding */ liveQuery),
/* harmony export */   mergeRanges: () => (/* binding */ mergeRanges),
/* harmony export */   rangesOverlap: () => (/* binding */ rangesOverlap)
/* harmony export */ });
/*
 * Dexie.js - a minimalistic wrapper for IndexedDB
 * ===============================================
 *
 * By David Fahlander, david.fahlander@gmail.com
 *
 * Version 3.2.7, Wed Mar 20 2024
 *
 * https://dexie.org
 *
 * Apache License Version 2.0, January 2004, http://www.apache.org/licenses/
 */
 
const _global = typeof globalThis !== 'undefined' ? globalThis :
    typeof self !== 'undefined' ? self :
        typeof window !== 'undefined' ? window :
            global;

const keys = Object.keys;
const isArray = Array.isArray;
if (typeof Promise !== 'undefined' && !_global.Promise) {
    _global.Promise = Promise;
}
function extend(obj, extension) {
    if (typeof extension !== 'object')
        return obj;
    keys(extension).forEach(function (key) {
        obj[key] = extension[key];
    });
    return obj;
}
const getProto = Object.getPrototypeOf;
const _hasOwn = {}.hasOwnProperty;
function hasOwn(obj, prop) {
    return _hasOwn.call(obj, prop);
}
function props(proto, extension) {
    if (typeof extension === 'function')
        extension = extension(getProto(proto));
    (typeof Reflect === "undefined" ? keys : Reflect.ownKeys)(extension).forEach(key => {
        setProp(proto, key, extension[key]);
    });
}
const defineProperty = Object.defineProperty;
function setProp(obj, prop, functionOrGetSet, options) {
    defineProperty(obj, prop, extend(functionOrGetSet && hasOwn(functionOrGetSet, "get") && typeof functionOrGetSet.get === 'function' ?
        { get: functionOrGetSet.get, set: functionOrGetSet.set, configurable: true } :
        { value: functionOrGetSet, configurable: true, writable: true }, options));
}
function derive(Child) {
    return {
        from: function (Parent) {
            Child.prototype = Object.create(Parent.prototype);
            setProp(Child.prototype, "constructor", Child);
            return {
                extend: props.bind(null, Child.prototype)
            };
        }
    };
}
const getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
function getPropertyDescriptor(obj, prop) {
    const pd = getOwnPropertyDescriptor(obj, prop);
    let proto;
    return pd || (proto = getProto(obj)) && getPropertyDescriptor(proto, prop);
}
const _slice = [].slice;
function slice(args, start, end) {
    return _slice.call(args, start, end);
}
function override(origFunc, overridedFactory) {
    return overridedFactory(origFunc);
}
function assert(b) {
    if (!b)
        throw new Error("Assertion Failed");
}
function asap$1(fn) {
    if (_global.setImmediate)
        setImmediate(fn);
    else
        setTimeout(fn, 0);
}
function arrayToObject(array, extractor) {
    return array.reduce((result, item, i) => {
        var nameAndValue = extractor(item, i);
        if (nameAndValue)
            result[nameAndValue[0]] = nameAndValue[1];
        return result;
    }, {});
}
function tryCatch(fn, onerror, args) {
    try {
        fn.apply(null, args);
    }
    catch (ex) {
        onerror && onerror(ex);
    }
}
function getByKeyPath(obj, keyPath) {
    if (typeof keyPath === 'string' && hasOwn(obj, keyPath))
        return obj[keyPath];
    if (!keyPath)
        return obj;
    if (typeof keyPath !== 'string') {
        var rv = [];
        for (var i = 0, l = keyPath.length; i < l; ++i) {
            var val = getByKeyPath(obj, keyPath[i]);
            rv.push(val);
        }
        return rv;
    }
    var period = keyPath.indexOf('.');
    if (period !== -1) {
        var innerObj = obj[keyPath.substr(0, period)];
        return innerObj == null ? undefined : getByKeyPath(innerObj, keyPath.substr(period + 1));
    }
    return undefined;
}
function setByKeyPath(obj, keyPath, value) {
    if (!obj || keyPath === undefined)
        return;
    if ('isFrozen' in Object && Object.isFrozen(obj))
        return;
    if (typeof keyPath !== 'string' && 'length' in keyPath) {
        assert(typeof value !== 'string' && 'length' in value);
        for (var i = 0, l = keyPath.length; i < l; ++i) {
            setByKeyPath(obj, keyPath[i], value[i]);
        }
    }
    else {
        var period = keyPath.indexOf('.');
        if (period !== -1) {
            var currentKeyPath = keyPath.substr(0, period);
            var remainingKeyPath = keyPath.substr(period + 1);
            if (remainingKeyPath === "")
                if (value === undefined) {
                    if (isArray(obj) && !isNaN(parseInt(currentKeyPath)))
                        obj.splice(currentKeyPath, 1);
                    else
                        delete obj[currentKeyPath];
                }
                else
                    obj[currentKeyPath] = value;
            else {
                var innerObj = obj[currentKeyPath];
                if (!innerObj || !hasOwn(obj, currentKeyPath))
                    innerObj = (obj[currentKeyPath] = {});
                setByKeyPath(innerObj, remainingKeyPath, value);
            }
        }
        else {
            if (value === undefined) {
                if (isArray(obj) && !isNaN(parseInt(keyPath)))
                    obj.splice(keyPath, 1);
                else
                    delete obj[keyPath];
            }
            else
                obj[keyPath] = value;
        }
    }
}
function delByKeyPath(obj, keyPath) {
    if (typeof keyPath === 'string')
        setByKeyPath(obj, keyPath, undefined);
    else if ('length' in keyPath)
        [].map.call(keyPath, function (kp) {
            setByKeyPath(obj, kp, undefined);
        });
}
function shallowClone(obj) {
    var rv = {};
    for (var m in obj) {
        if (hasOwn(obj, m))
            rv[m] = obj[m];
    }
    return rv;
}
const concat = [].concat;
function flatten(a) {
    return concat.apply([], a);
}
const intrinsicTypeNames = "BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey"
    .split(',').concat(flatten([8, 16, 32, 64].map(num => ["Int", "Uint", "Float"].map(t => t + num + "Array")))).filter(t => _global[t]);
const intrinsicTypes = intrinsicTypeNames.map(t => _global[t]);
arrayToObject(intrinsicTypeNames, x => [x, true]);
let circularRefs = null;
function deepClone(any) {
    circularRefs = typeof WeakMap !== 'undefined' && new WeakMap();
    const rv = innerDeepClone(any);
    circularRefs = null;
    return rv;
}
function innerDeepClone(any) {
    if (!any || typeof any !== 'object')
        return any;
    let rv = circularRefs && circularRefs.get(any);
    if (rv)
        return rv;
    if (isArray(any)) {
        rv = [];
        circularRefs && circularRefs.set(any, rv);
        for (var i = 0, l = any.length; i < l; ++i) {
            rv.push(innerDeepClone(any[i]));
        }
    }
    else if (intrinsicTypes.indexOf(any.constructor) >= 0) {
        rv = any;
    }
    else {
        const proto = getProto(any);
        rv = proto === Object.prototype ? {} : Object.create(proto);
        circularRefs && circularRefs.set(any, rv);
        for (var prop in any) {
            if (hasOwn(any, prop)) {
                rv[prop] = innerDeepClone(any[prop]);
            }
        }
    }
    return rv;
}
const { toString } = {};
function toStringTag(o) {
    return toString.call(o).slice(8, -1);
}
const iteratorSymbol = typeof Symbol !== 'undefined' ?
    Symbol.iterator :
    '@@iterator';
const getIteratorOf = typeof iteratorSymbol === "symbol" ? function (x) {
    var i;
    return x != null && (i = x[iteratorSymbol]) && i.apply(x);
} : function () { return null; };
const NO_CHAR_ARRAY = {};
function getArrayOf(arrayLike) {
    var i, a, x, it;
    if (arguments.length === 1) {
        if (isArray(arrayLike))
            return arrayLike.slice();
        if (this === NO_CHAR_ARRAY && typeof arrayLike === 'string')
            return [arrayLike];
        if ((it = getIteratorOf(arrayLike))) {
            a = [];
            while ((x = it.next()), !x.done)
                a.push(x.value);
            return a;
        }
        if (arrayLike == null)
            return [arrayLike];
        i = arrayLike.length;
        if (typeof i === 'number') {
            a = new Array(i);
            while (i--)
                a[i] = arrayLike[i];
            return a;
        }
        return [arrayLike];
    }
    i = arguments.length;
    a = new Array(i);
    while (i--)
        a[i] = arguments[i];
    return a;
}
const isAsyncFunction = typeof Symbol !== 'undefined'
    ? (fn) => fn[Symbol.toStringTag] === 'AsyncFunction'
    : () => false;

var debug = typeof location !== 'undefined' &&
    /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
function setDebug(value, filter) {
    debug = value;
    libraryFilter = filter;
}
var libraryFilter = () => true;
const NEEDS_THROW_FOR_STACK = !new Error("").stack;
function getErrorWithStack() {
    if (NEEDS_THROW_FOR_STACK)
        try {
            getErrorWithStack.arguments;
            throw new Error();
        }
        catch (e) {
            return e;
        }
    return new Error();
}
function prettyStack(exception, numIgnoredFrames) {
    var stack = exception.stack;
    if (!stack)
        return "";
    numIgnoredFrames = (numIgnoredFrames || 0);
    if (stack.indexOf(exception.name) === 0)
        numIgnoredFrames += (exception.name + exception.message).split('\n').length;
    return stack.split('\n')
        .slice(numIgnoredFrames)
        .filter(libraryFilter)
        .map(frame => "\n" + frame)
        .join('');
}

var dexieErrorNames = [
    'Modify',
    'Bulk',
    'OpenFailed',
    'VersionChange',
    'Schema',
    'Upgrade',
    'InvalidTable',
    'MissingAPI',
    'NoSuchDatabase',
    'InvalidArgument',
    'SubTransaction',
    'Unsupported',
    'Internal',
    'DatabaseClosed',
    'PrematureCommit',
    'ForeignAwait'
];
var idbDomErrorNames = [
    'Unknown',
    'Constraint',
    'Data',
    'TransactionInactive',
    'ReadOnly',
    'Version',
    'NotFound',
    'InvalidState',
    'InvalidAccess',
    'Abort',
    'Timeout',
    'QuotaExceeded',
    'Syntax',
    'DataClone'
];
var errorList = dexieErrorNames.concat(idbDomErrorNames);
var defaultTexts = {
    VersionChanged: "Database version changed by other database connection",
    DatabaseClosed: "Database has been closed",
    Abort: "Transaction aborted",
    TransactionInactive: "Transaction has already completed or failed",
    MissingAPI: "IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"
};
function DexieError(name, msg) {
    this._e = getErrorWithStack();
    this.name = name;
    this.message = msg;
}
derive(DexieError).from(Error).extend({
    stack: {
        get: function () {
            return this._stack ||
                (this._stack = this.name + ": " + this.message + prettyStack(this._e, 2));
        }
    },
    toString: function () { return this.name + ": " + this.message; }
});
function getMultiErrorMessage(msg, failures) {
    return msg + ". Errors: " + Object.keys(failures)
        .map(key => failures[key].toString())
        .filter((v, i, s) => s.indexOf(v) === i)
        .join('\n');
}
function ModifyError(msg, failures, successCount, failedKeys) {
    this._e = getErrorWithStack();
    this.failures = failures;
    this.failedKeys = failedKeys;
    this.successCount = successCount;
    this.message = getMultiErrorMessage(msg, failures);
}
derive(ModifyError).from(DexieError);
function BulkError(msg, failures) {
    this._e = getErrorWithStack();
    this.name = "BulkError";
    this.failures = Object.keys(failures).map(pos => failures[pos]);
    this.failuresByPos = failures;
    this.message = getMultiErrorMessage(msg, failures);
}
derive(BulkError).from(DexieError);
var errnames = errorList.reduce((obj, name) => (obj[name] = name + "Error", obj), {});
const BaseException = DexieError;
var exceptions = errorList.reduce((obj, name) => {
    var fullName = name + "Error";
    function DexieError(msgOrInner, inner) {
        this._e = getErrorWithStack();
        this.name = fullName;
        if (!msgOrInner) {
            this.message = defaultTexts[name] || fullName;
            this.inner = null;
        }
        else if (typeof msgOrInner === 'string') {
            this.message = `${msgOrInner}${!inner ? '' : '\n ' + inner}`;
            this.inner = inner || null;
        }
        else if (typeof msgOrInner === 'object') {
            this.message = `${msgOrInner.name} ${msgOrInner.message}`;
            this.inner = msgOrInner;
        }
    }
    derive(DexieError).from(BaseException);
    obj[name] = DexieError;
    return obj;
}, {});
exceptions.Syntax = SyntaxError;
exceptions.Type = TypeError;
exceptions.Range = RangeError;
var exceptionMap = idbDomErrorNames.reduce((obj, name) => {
    obj[name + "Error"] = exceptions[name];
    return obj;
}, {});
function mapError(domError, message) {
    if (!domError || domError instanceof DexieError || domError instanceof TypeError || domError instanceof SyntaxError || !domError.name || !exceptionMap[domError.name])
        return domError;
    var rv = new exceptionMap[domError.name](message || domError.message, domError);
    if ("stack" in domError) {
        setProp(rv, "stack", { get: function () {
                return this.inner.stack;
            } });
    }
    return rv;
}
var fullNameExceptions = errorList.reduce((obj, name) => {
    if (["Syntax", "Type", "Range"].indexOf(name) === -1)
        obj[name + "Error"] = exceptions[name];
    return obj;
}, {});
fullNameExceptions.ModifyError = ModifyError;
fullNameExceptions.DexieError = DexieError;
fullNameExceptions.BulkError = BulkError;

function nop() { }
function mirror(val) { return val; }
function pureFunctionChain(f1, f2) {
    if (f1 == null || f1 === mirror)
        return f2;
    return function (val) {
        return f2(f1(val));
    };
}
function callBoth(on1, on2) {
    return function () {
        on1.apply(this, arguments);
        on2.apply(this, arguments);
    };
}
function hookCreatingChain(f1, f2) {
    if (f1 === nop)
        return f2;
    return function () {
        var res = f1.apply(this, arguments);
        if (res !== undefined)
            arguments[0] = res;
        var onsuccess = this.onsuccess,
        onerror = this.onerror;
        this.onsuccess = null;
        this.onerror = null;
        var res2 = f2.apply(this, arguments);
        if (onsuccess)
            this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
        if (onerror)
            this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
        return res2 !== undefined ? res2 : res;
    };
}
function hookDeletingChain(f1, f2) {
    if (f1 === nop)
        return f2;
    return function () {
        f1.apply(this, arguments);
        var onsuccess = this.onsuccess,
        onerror = this.onerror;
        this.onsuccess = this.onerror = null;
        f2.apply(this, arguments);
        if (onsuccess)
            this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
        if (onerror)
            this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
    };
}
function hookUpdatingChain(f1, f2) {
    if (f1 === nop)
        return f2;
    return function (modifications) {
        var res = f1.apply(this, arguments);
        extend(modifications, res);
        var onsuccess = this.onsuccess,
        onerror = this.onerror;
        this.onsuccess = null;
        this.onerror = null;
        var res2 = f2.apply(this, arguments);
        if (onsuccess)
            this.onsuccess = this.onsuccess ? callBoth(onsuccess, this.onsuccess) : onsuccess;
        if (onerror)
            this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
        return res === undefined ?
            (res2 === undefined ? undefined : res2) :
            (extend(res, res2));
    };
}
function reverseStoppableEventChain(f1, f2) {
    if (f1 === nop)
        return f2;
    return function () {
        if (f2.apply(this, arguments) === false)
            return false;
        return f1.apply(this, arguments);
    };
}
function promisableChain(f1, f2) {
    if (f1 === nop)
        return f2;
    return function () {
        var res = f1.apply(this, arguments);
        if (res && typeof res.then === 'function') {
            var thiz = this, i = arguments.length, args = new Array(i);
            while (i--)
                args[i] = arguments[i];
            return res.then(function () {
                return f2.apply(thiz, args);
            });
        }
        return f2.apply(this, arguments);
    };
}

var INTERNAL = {};
const LONG_STACKS_CLIP_LIMIT = 100,
MAX_LONG_STACKS = 20, ZONE_ECHO_LIMIT = 100, [resolvedNativePromise, nativePromiseProto, resolvedGlobalPromise] = typeof Promise === 'undefined' ?
    [] :
    (() => {
        let globalP = Promise.resolve();
        if (typeof crypto === 'undefined' || !crypto.subtle)
            return [globalP, getProto(globalP), globalP];
        const nativeP = crypto.subtle.digest("SHA-512", new Uint8Array([0]));
        return [
            nativeP,
            getProto(nativeP),
            globalP
        ];
    })(), nativePromiseThen = nativePromiseProto && nativePromiseProto.then;
const NativePromise = resolvedNativePromise && resolvedNativePromise.constructor;
const patchGlobalPromise = !!resolvedGlobalPromise;
var stack_being_generated = false;
var schedulePhysicalTick = resolvedGlobalPromise ?
    () => { resolvedGlobalPromise.then(physicalTick); }
    :
        _global.setImmediate ?
            setImmediate.bind(null, physicalTick) :
            _global.MutationObserver ?
                () => {
                    var hiddenDiv = document.createElement("div");
                    (new MutationObserver(() => {
                        physicalTick();
                        hiddenDiv = null;
                    })).observe(hiddenDiv, { attributes: true });
                    hiddenDiv.setAttribute('i', '1');
                } :
                () => { setTimeout(physicalTick, 0); };
var asap = function (callback, args) {
    microtickQueue.push([callback, args]);
    if (needsNewPhysicalTick) {
        schedulePhysicalTick();
        needsNewPhysicalTick = false;
    }
};
var isOutsideMicroTick = true,
needsNewPhysicalTick = true,
unhandledErrors = [],
rejectingErrors = [],
currentFulfiller = null, rejectionMapper = mirror;
var globalPSD = {
    id: 'global',
    global: true,
    ref: 0,
    unhandleds: [],
    onunhandled: globalError,
    pgp: false,
    env: {},
    finalize: function () {
        this.unhandleds.forEach(uh => {
            try {
                globalError(uh[0], uh[1]);
            }
            catch (e) { }
        });
    }
};
var PSD = globalPSD;
var microtickQueue = [];
var numScheduledCalls = 0;
var tickFinalizers = [];
function DexiePromise(fn) {
    if (typeof this !== 'object')
        throw new TypeError('Promises must be constructed via new');
    this._listeners = [];
    this.onuncatched = nop;
    this._lib = false;
    var psd = (this._PSD = PSD);
    if (debug) {
        this._stackHolder = getErrorWithStack();
        this._prev = null;
        this._numPrev = 0;
    }
    if (typeof fn !== 'function') {
        if (fn !== INTERNAL)
            throw new TypeError('Not a function');
        this._state = arguments[1];
        this._value = arguments[2];
        if (this._state === false)
            handleRejection(this, this._value);
        return;
    }
    this._state = null;
    this._value = null;
    ++psd.ref;
    executePromiseTask(this, fn);
}
const thenProp = {
    get: function () {
        var psd = PSD, microTaskId = totalEchoes;
        function then(onFulfilled, onRejected) {
            var possibleAwait = !psd.global && (psd !== PSD || microTaskId !== totalEchoes);
            const cleanup = possibleAwait && !decrementExpectedAwaits();
            var rv = new DexiePromise((resolve, reject) => {
                propagateToListener(this, new Listener(nativeAwaitCompatibleWrap(onFulfilled, psd, possibleAwait, cleanup), nativeAwaitCompatibleWrap(onRejected, psd, possibleAwait, cleanup), resolve, reject, psd));
            });
            debug && linkToPreviousPromise(rv, this);
            return rv;
        }
        then.prototype = INTERNAL;
        return then;
    },
    set: function (value) {
        setProp(this, 'then', value && value.prototype === INTERNAL ?
            thenProp :
            {
                get: function () {
                    return value;
                },
                set: thenProp.set
            });
    }
};
props(DexiePromise.prototype, {
    then: thenProp,
    _then: function (onFulfilled, onRejected) {
        propagateToListener(this, new Listener(null, null, onFulfilled, onRejected, PSD));
    },
    catch: function (onRejected) {
        if (arguments.length === 1)
            return this.then(null, onRejected);
        var type = arguments[0], handler = arguments[1];
        return typeof type === 'function' ? this.then(null, err =>
        err instanceof type ? handler(err) : PromiseReject(err))
            : this.then(null, err =>
            err && err.name === type ? handler(err) : PromiseReject(err));
    },
    finally: function (onFinally) {
        return this.then(value => {
            onFinally();
            return value;
        }, err => {
            onFinally();
            return PromiseReject(err);
        });
    },
    stack: {
        get: function () {
            if (this._stack)
                return this._stack;
            try {
                stack_being_generated = true;
                var stacks = getStack(this, [], MAX_LONG_STACKS);
                var stack = stacks.join("\nFrom previous: ");
                if (this._state !== null)
                    this._stack = stack;
                return stack;
            }
            finally {
                stack_being_generated = false;
            }
        }
    },
    timeout: function (ms, msg) {
        return ms < Infinity ?
            new DexiePromise((resolve, reject) => {
                var handle = setTimeout(() => reject(new exceptions.Timeout(msg)), ms);
                this.then(resolve, reject).finally(clearTimeout.bind(null, handle));
            }) : this;
    }
});
if (typeof Symbol !== 'undefined' && Symbol.toStringTag)
    setProp(DexiePromise.prototype, Symbol.toStringTag, 'Dexie.Promise');
globalPSD.env = snapShot();
function Listener(onFulfilled, onRejected, resolve, reject, zone) {
    this.onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : null;
    this.onRejected = typeof onRejected === 'function' ? onRejected : null;
    this.resolve = resolve;
    this.reject = reject;
    this.psd = zone;
}
props(DexiePromise, {
    all: function () {
        var values = getArrayOf.apply(null, arguments)
            .map(onPossibleParallellAsync);
        return new DexiePromise(function (resolve, reject) {
            if (values.length === 0)
                resolve([]);
            var remaining = values.length;
            values.forEach((a, i) => DexiePromise.resolve(a).then(x => {
                values[i] = x;
                if (!--remaining)
                    resolve(values);
            }, reject));
        });
    },
    resolve: value => {
        if (value instanceof DexiePromise)
            return value;
        if (value && typeof value.then === 'function')
            return new DexiePromise((resolve, reject) => {
                value.then(resolve, reject);
            });
        var rv = new DexiePromise(INTERNAL, true, value);
        linkToPreviousPromise(rv, currentFulfiller);
        return rv;
    },
    reject: PromiseReject,
    race: function () {
        var values = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
        return new DexiePromise((resolve, reject) => {
            values.map(value => DexiePromise.resolve(value).then(resolve, reject));
        });
    },
    PSD: {
        get: () => PSD,
        set: value => PSD = value
    },
    totalEchoes: { get: () => totalEchoes },
    newPSD: newScope,
    usePSD: usePSD,
    scheduler: {
        get: () => asap,
        set: value => { asap = value; }
    },
    rejectionMapper: {
        get: () => rejectionMapper,
        set: value => { rejectionMapper = value; }
    },
    follow: (fn, zoneProps) => {
        return new DexiePromise((resolve, reject) => {
            return newScope((resolve, reject) => {
                var psd = PSD;
                psd.unhandleds = [];
                psd.onunhandled = reject;
                psd.finalize = callBoth(function () {
                    run_at_end_of_this_or_next_physical_tick(() => {
                        this.unhandleds.length === 0 ? resolve() : reject(this.unhandleds[0]);
                    });
                }, psd.finalize);
                fn();
            }, zoneProps, resolve, reject);
        });
    }
});
if (NativePromise) {
    if (NativePromise.allSettled)
        setProp(DexiePromise, "allSettled", function () {
            const possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
            return new DexiePromise(resolve => {
                if (possiblePromises.length === 0)
                    resolve([]);
                let remaining = possiblePromises.length;
                const results = new Array(remaining);
                possiblePromises.forEach((p, i) => DexiePromise.resolve(p).then(value => results[i] = { status: "fulfilled", value }, reason => results[i] = { status: "rejected", reason })
                    .then(() => --remaining || resolve(results)));
            });
        });
    if (NativePromise.any && typeof AggregateError !== 'undefined')
        setProp(DexiePromise, "any", function () {
            const possiblePromises = getArrayOf.apply(null, arguments).map(onPossibleParallellAsync);
            return new DexiePromise((resolve, reject) => {
                if (possiblePromises.length === 0)
                    reject(new AggregateError([]));
                let remaining = possiblePromises.length;
                const failures = new Array(remaining);
                possiblePromises.forEach((p, i) => DexiePromise.resolve(p).then(value => resolve(value), failure => {
                    failures[i] = failure;
                    if (!--remaining)
                        reject(new AggregateError(failures));
                }));
            });
        });
}
function executePromiseTask(promise, fn) {
    try {
        fn(value => {
            if (promise._state !== null)
                return;
            if (value === promise)
                throw new TypeError('A promise cannot be resolved with itself.');
            var shouldExecuteTick = promise._lib && beginMicroTickScope();
            if (value && typeof value.then === 'function') {
                executePromiseTask(promise, (resolve, reject) => {
                    value instanceof DexiePromise ?
                        value._then(resolve, reject) :
                        value.then(resolve, reject);
                });
            }
            else {
                promise._state = true;
                promise._value = value;
                propagateAllListeners(promise);
            }
            if (shouldExecuteTick)
                endMicroTickScope();
        }, handleRejection.bind(null, promise));
    }
    catch (ex) {
        handleRejection(promise, ex);
    }
}
function handleRejection(promise, reason) {
    rejectingErrors.push(reason);
    if (promise._state !== null)
        return;
    var shouldExecuteTick = promise._lib && beginMicroTickScope();
    reason = rejectionMapper(reason);
    promise._state = false;
    promise._value = reason;
    debug && reason !== null && typeof reason === 'object' && !reason._promise && tryCatch(() => {
        var origProp = getPropertyDescriptor(reason, "stack");
        reason._promise = promise;
        setProp(reason, "stack", {
            get: () => stack_being_generated ?
                origProp && (origProp.get ?
                    origProp.get.apply(reason) :
                    origProp.value) :
                promise.stack
        });
    });
    addPossiblyUnhandledError(promise);
    propagateAllListeners(promise);
    if (shouldExecuteTick)
        endMicroTickScope();
}
function propagateAllListeners(promise) {
    var listeners = promise._listeners;
    promise._listeners = [];
    for (var i = 0, len = listeners.length; i < len; ++i) {
        propagateToListener(promise, listeners[i]);
    }
    var psd = promise._PSD;
    --psd.ref || psd.finalize();
    if (numScheduledCalls === 0) {
        ++numScheduledCalls;
        asap(() => {
            if (--numScheduledCalls === 0)
                finalizePhysicalTick();
        }, []);
    }
}
function propagateToListener(promise, listener) {
    if (promise._state === null) {
        promise._listeners.push(listener);
        return;
    }
    var cb = promise._state ? listener.onFulfilled : listener.onRejected;
    if (cb === null) {
        return (promise._state ? listener.resolve : listener.reject)(promise._value);
    }
    ++listener.psd.ref;
    ++numScheduledCalls;
    asap(callListener, [cb, promise, listener]);
}
function callListener(cb, promise, listener) {
    try {
        currentFulfiller = promise;
        var ret, value = promise._value;
        if (promise._state) {
            ret = cb(value);
        }
        else {
            if (rejectingErrors.length)
                rejectingErrors = [];
            ret = cb(value);
            if (rejectingErrors.indexOf(value) === -1)
                markErrorAsHandled(promise);
        }
        listener.resolve(ret);
    }
    catch (e) {
        listener.reject(e);
    }
    finally {
        currentFulfiller = null;
        if (--numScheduledCalls === 0)
            finalizePhysicalTick();
        --listener.psd.ref || listener.psd.finalize();
    }
}
function getStack(promise, stacks, limit) {
    if (stacks.length === limit)
        return stacks;
    var stack = "";
    if (promise._state === false) {
        var failure = promise._value, errorName, message;
        if (failure != null) {
            errorName = failure.name || "Error";
            message = failure.message || failure;
            stack = prettyStack(failure, 0);
        }
        else {
            errorName = failure;
            message = "";
        }
        stacks.push(errorName + (message ? ": " + message : "") + stack);
    }
    if (debug) {
        stack = prettyStack(promise._stackHolder, 2);
        if (stack && stacks.indexOf(stack) === -1)
            stacks.push(stack);
        if (promise._prev)
            getStack(promise._prev, stacks, limit);
    }
    return stacks;
}
function linkToPreviousPromise(promise, prev) {
    var numPrev = prev ? prev._numPrev + 1 : 0;
    if (numPrev < LONG_STACKS_CLIP_LIMIT) {
        promise._prev = prev;
        promise._numPrev = numPrev;
    }
}
function physicalTick() {
    beginMicroTickScope() && endMicroTickScope();
}
function beginMicroTickScope() {
    var wasRootExec = isOutsideMicroTick;
    isOutsideMicroTick = false;
    needsNewPhysicalTick = false;
    return wasRootExec;
}
function endMicroTickScope() {
    var callbacks, i, l;
    do {
        while (microtickQueue.length > 0) {
            callbacks = microtickQueue;
            microtickQueue = [];
            l = callbacks.length;
            for (i = 0; i < l; ++i) {
                var item = callbacks[i];
                item[0].apply(null, item[1]);
            }
        }
    } while (microtickQueue.length > 0);
    isOutsideMicroTick = true;
    needsNewPhysicalTick = true;
}
function finalizePhysicalTick() {
    var unhandledErrs = unhandledErrors;
    unhandledErrors = [];
    unhandledErrs.forEach(p => {
        p._PSD.onunhandled.call(null, p._value, p);
    });
    var finalizers = tickFinalizers.slice(0);
    var i = finalizers.length;
    while (i)
        finalizers[--i]();
}
function run_at_end_of_this_or_next_physical_tick(fn) {
    function finalizer() {
        fn();
        tickFinalizers.splice(tickFinalizers.indexOf(finalizer), 1);
    }
    tickFinalizers.push(finalizer);
    ++numScheduledCalls;
    asap(() => {
        if (--numScheduledCalls === 0)
            finalizePhysicalTick();
    }, []);
}
function addPossiblyUnhandledError(promise) {
    if (!unhandledErrors.some(p => p._value === promise._value))
        unhandledErrors.push(promise);
}
function markErrorAsHandled(promise) {
    var i = unhandledErrors.length;
    while (i)
        if (unhandledErrors[--i]._value === promise._value) {
            unhandledErrors.splice(i, 1);
            return;
        }
}
function PromiseReject(reason) {
    return new DexiePromise(INTERNAL, false, reason);
}
function wrap(fn, errorCatcher) {
    var psd = PSD;
    return function () {
        var wasRootExec = beginMicroTickScope(), outerScope = PSD;
        try {
            switchToZone(psd, true);
            return fn.apply(this, arguments);
        }
        catch (e) {
            errorCatcher && errorCatcher(e);
        }
        finally {
            switchToZone(outerScope, false);
            if (wasRootExec)
                endMicroTickScope();
        }
    };
}
const task = { awaits: 0, echoes: 0, id: 0 };
var taskCounter = 0;
var zoneStack = [];
var zoneEchoes = 0;
var totalEchoes = 0;
var zone_id_counter = 0;
function newScope(fn, props, a1, a2) {
    var parent = PSD, psd = Object.create(parent);
    psd.parent = parent;
    psd.ref = 0;
    psd.global = false;
    psd.id = ++zone_id_counter;
    var globalEnv = globalPSD.env;
    psd.env = patchGlobalPromise ? {
        Promise: DexiePromise,
        PromiseProp: { value: DexiePromise, configurable: true, writable: true },
        all: DexiePromise.all,
        race: DexiePromise.race,
        allSettled: DexiePromise.allSettled,
        any: DexiePromise.any,
        resolve: DexiePromise.resolve,
        reject: DexiePromise.reject,
        nthen: getPatchedPromiseThen(globalEnv.nthen, psd),
        gthen: getPatchedPromiseThen(globalEnv.gthen, psd)
    } : {};
    if (props)
        extend(psd, props);
    ++parent.ref;
    psd.finalize = function () {
        --this.parent.ref || this.parent.finalize();
    };
    var rv = usePSD(psd, fn, a1, a2);
    if (psd.ref === 0)
        psd.finalize();
    return rv;
}
function incrementExpectedAwaits() {
    if (!task.id)
        task.id = ++taskCounter;
    ++task.awaits;
    task.echoes += ZONE_ECHO_LIMIT;
    return task.id;
}
function decrementExpectedAwaits() {
    if (!task.awaits)
        return false;
    if (--task.awaits === 0)
        task.id = 0;
    task.echoes = task.awaits * ZONE_ECHO_LIMIT;
    return true;
}
if (('' + nativePromiseThen).indexOf('[native code]') === -1) {
    incrementExpectedAwaits = decrementExpectedAwaits = nop;
}
function onPossibleParallellAsync(possiblePromise) {
    if (task.echoes && possiblePromise && possiblePromise.constructor === NativePromise) {
        incrementExpectedAwaits();
        return possiblePromise.then(x => {
            decrementExpectedAwaits();
            return x;
        }, e => {
            decrementExpectedAwaits();
            return rejection(e);
        });
    }
    return possiblePromise;
}
function zoneEnterEcho(targetZone) {
    ++totalEchoes;
    if (!task.echoes || --task.echoes === 0) {
        task.echoes = task.id = 0;
    }
    zoneStack.push(PSD);
    switchToZone(targetZone, true);
}
function zoneLeaveEcho() {
    var zone = zoneStack[zoneStack.length - 1];
    zoneStack.pop();
    switchToZone(zone, false);
}
function switchToZone(targetZone, bEnteringZone) {
    var currentZone = PSD;
    if (bEnteringZone ? task.echoes && (!zoneEchoes++ || targetZone !== PSD) : zoneEchoes && (!--zoneEchoes || targetZone !== PSD)) {
        enqueueNativeMicroTask(bEnteringZone ? zoneEnterEcho.bind(null, targetZone) : zoneLeaveEcho);
    }
    if (targetZone === PSD)
        return;
    PSD = targetZone;
    if (currentZone === globalPSD)
        globalPSD.env = snapShot();
    if (patchGlobalPromise) {
        var GlobalPromise = globalPSD.env.Promise;
        var targetEnv = targetZone.env;
        nativePromiseProto.then = targetEnv.nthen;
        GlobalPromise.prototype.then = targetEnv.gthen;
        if (currentZone.global || targetZone.global) {
            Object.defineProperty(_global, 'Promise', targetEnv.PromiseProp);
            GlobalPromise.all = targetEnv.all;
            GlobalPromise.race = targetEnv.race;
            GlobalPromise.resolve = targetEnv.resolve;
            GlobalPromise.reject = targetEnv.reject;
            if (targetEnv.allSettled)
                GlobalPromise.allSettled = targetEnv.allSettled;
            if (targetEnv.any)
                GlobalPromise.any = targetEnv.any;
        }
    }
}
function snapShot() {
    var GlobalPromise = _global.Promise;
    return patchGlobalPromise ? {
        Promise: GlobalPromise,
        PromiseProp: Object.getOwnPropertyDescriptor(_global, "Promise"),
        all: GlobalPromise.all,
        race: GlobalPromise.race,
        allSettled: GlobalPromise.allSettled,
        any: GlobalPromise.any,
        resolve: GlobalPromise.resolve,
        reject: GlobalPromise.reject,
        nthen: nativePromiseProto.then,
        gthen: GlobalPromise.prototype.then
    } : {};
}
function usePSD(psd, fn, a1, a2, a3) {
    var outerScope = PSD;
    try {
        switchToZone(psd, true);
        return fn(a1, a2, a3);
    }
    finally {
        switchToZone(outerScope, false);
    }
}
function enqueueNativeMicroTask(job) {
    nativePromiseThen.call(resolvedNativePromise, job);
}
function nativeAwaitCompatibleWrap(fn, zone, possibleAwait, cleanup) {
    return typeof fn !== 'function' ? fn : function () {
        var outerZone = PSD;
        if (possibleAwait)
            incrementExpectedAwaits();
        switchToZone(zone, true);
        try {
            return fn.apply(this, arguments);
        }
        finally {
            switchToZone(outerZone, false);
            if (cleanup)
                enqueueNativeMicroTask(decrementExpectedAwaits);
        }
    };
}
function getPatchedPromiseThen(origThen, zone) {
    return function (onResolved, onRejected) {
        return origThen.call(this, nativeAwaitCompatibleWrap(onResolved, zone), nativeAwaitCompatibleWrap(onRejected, zone));
    };
}
const UNHANDLEDREJECTION = "unhandledrejection";
function globalError(err, promise) {
    var rv;
    try {
        rv = promise.onuncatched(err);
    }
    catch (e) { }
    if (rv !== false)
        try {
            var event, eventData = { promise: promise, reason: err };
            if (_global.document && document.createEvent) {
                event = document.createEvent('Event');
                event.initEvent(UNHANDLEDREJECTION, true, true);
                extend(event, eventData);
            }
            else if (_global.CustomEvent) {
                event = new CustomEvent(UNHANDLEDREJECTION, { detail: eventData });
                extend(event, eventData);
            }
            if (event && _global.dispatchEvent) {
                dispatchEvent(event);
                if (!_global.PromiseRejectionEvent && _global.onunhandledrejection)
                    try {
                        _global.onunhandledrejection(event);
                    }
                    catch (_) { }
            }
            if (debug && event && !event.defaultPrevented) {
                console.warn(`Unhandled rejection: ${err.stack || err}`);
            }
        }
        catch (e) { }
}
var rejection = DexiePromise.reject;

function tempTransaction(db, mode, storeNames, fn) {
    if (!db.idbdb || (!db._state.openComplete && (!PSD.letThrough && !db._vip))) {
        if (db._state.openComplete) {
            return rejection(new exceptions.DatabaseClosed(db._state.dbOpenError));
        }
        if (!db._state.isBeingOpened) {
            if (!db._options.autoOpen)
                return rejection(new exceptions.DatabaseClosed());
            db.open().catch(nop);
        }
        return db._state.dbReadyPromise.then(() => tempTransaction(db, mode, storeNames, fn));
    }
    else {
        var trans = db._createTransaction(mode, storeNames, db._dbSchema);
        try {
            trans.create();
            db._state.PR1398_maxLoop = 3;
        }
        catch (ex) {
            if (ex.name === errnames.InvalidState && db.isOpen() && --db._state.PR1398_maxLoop > 0) {
                console.warn('Dexie: Need to reopen db');
                db._close();
                return db.open().then(() => tempTransaction(db, mode, storeNames, fn));
            }
            return rejection(ex);
        }
        return trans._promise(mode, (resolve, reject) => {
            return newScope(() => {
                PSD.trans = trans;
                return fn(resolve, reject, trans);
            });
        }).then(result => {
            return trans._completion.then(() => result);
        });
    }
}

const DEXIE_VERSION = '3.2.7';
const maxString = String.fromCharCode(65535);
const minKey = -Infinity;
const INVALID_KEY_ARGUMENT = "Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.";
const STRING_EXPECTED = "String expected.";
const connections = [];
const isIEOrEdge = typeof navigator !== 'undefined' && /(MSIE|Trident|Edge)/.test(navigator.userAgent);
const hasIEDeleteObjectStoreBug = isIEOrEdge;
const hangsOnDeleteLargeKeyRange = isIEOrEdge;
const dexieStackFrameFilter = frame => !/(dexie\.js|dexie\.min\.js)/.test(frame);
const DBNAMES_DB = '__dbnames';
const READONLY = 'readonly';
const READWRITE = 'readwrite';

function combine(filter1, filter2) {
    return filter1 ?
        filter2 ?
            function () { return filter1.apply(this, arguments) && filter2.apply(this, arguments); } :
            filter1 :
        filter2;
}

const AnyRange = {
    type: 3 ,
    lower: -Infinity,
    lowerOpen: false,
    upper: [[]],
    upperOpen: false
};

function workaroundForUndefinedPrimKey(keyPath) {
    return typeof keyPath === "string" && !/\./.test(keyPath)
        ? (obj) => {
            if (obj[keyPath] === undefined && (keyPath in obj)) {
                obj = deepClone(obj);
                delete obj[keyPath];
            }
            return obj;
        }
        : (obj) => obj;
}

class Table {
    _trans(mode, fn, writeLocked) {
        const trans = this._tx || PSD.trans;
        const tableName = this.name;
        function checkTableInTransaction(resolve, reject, trans) {
            if (!trans.schema[tableName])
                throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
            return fn(trans.idbtrans, trans);
        }
        const wasRootExec = beginMicroTickScope();
        try {
            return trans && trans.db === this.db ?
                trans === PSD.trans ?
                    trans._promise(mode, checkTableInTransaction, writeLocked) :
                    newScope(() => trans._promise(mode, checkTableInTransaction, writeLocked), { trans: trans, transless: PSD.transless || PSD }) :
                tempTransaction(this.db, mode, [this.name], checkTableInTransaction);
        }
        finally {
            if (wasRootExec)
                endMicroTickScope();
        }
    }
    get(keyOrCrit, cb) {
        if (keyOrCrit && keyOrCrit.constructor === Object)
            return this.where(keyOrCrit).first(cb);
        return this._trans('readonly', (trans) => {
            return this.core.get({ trans, key: keyOrCrit })
                .then(res => this.hook.reading.fire(res));
        }).then(cb);
    }
    where(indexOrCrit) {
        if (typeof indexOrCrit === 'string')
            return new this.db.WhereClause(this, indexOrCrit);
        if (isArray(indexOrCrit))
            return new this.db.WhereClause(this, `[${indexOrCrit.join('+')}]`);
        const keyPaths = keys(indexOrCrit);
        if (keyPaths.length === 1)
            return this
                .where(keyPaths[0])
                .equals(indexOrCrit[keyPaths[0]]);
        const compoundIndex = this.schema.indexes.concat(this.schema.primKey).filter(ix => {
            if (ix.compound &&
                keyPaths.every(keyPath => ix.keyPath.indexOf(keyPath) >= 0)) {
                for (let i = 0; i < keyPaths.length; ++i) {
                    if (keyPaths.indexOf(ix.keyPath[i]) === -1)
                        return false;
                }
                return true;
            }
            return false;
        }).sort((a, b) => a.keyPath.length - b.keyPath.length)[0];
        if (compoundIndex && this.db._maxKey !== maxString) {
            const keyPathsInValidOrder = compoundIndex.keyPath.slice(0, keyPaths.length);
            return this
                .where(keyPathsInValidOrder)
                .equals(keyPathsInValidOrder.map(kp => indexOrCrit[kp]));
        }
        if (!compoundIndex && debug)
            console.warn(`The query ${JSON.stringify(indexOrCrit)} on ${this.name} would benefit of a ` +
                `compound index [${keyPaths.join('+')}]`);
        const { idxByName } = this.schema;
        const idb = this.db._deps.indexedDB;
        function equals(a, b) {
            try {
                return idb.cmp(a, b) === 0;
            }
            catch (e) {
                return false;
            }
        }
        const [idx, filterFunction] = keyPaths.reduce(([prevIndex, prevFilterFn], keyPath) => {
            const index = idxByName[keyPath];
            const value = indexOrCrit[keyPath];
            return [
                prevIndex || index,
                prevIndex || !index ?
                    combine(prevFilterFn, index && index.multi ?
                        x => {
                            const prop = getByKeyPath(x, keyPath);
                            return isArray(prop) && prop.some(item => equals(value, item));
                        } : x => equals(value, getByKeyPath(x, keyPath)))
                    : prevFilterFn
            ];
        }, [null, null]);
        return idx ?
            this.where(idx.name).equals(indexOrCrit[idx.keyPath])
                .filter(filterFunction) :
            compoundIndex ?
                this.filter(filterFunction) :
                this.where(keyPaths).equals('');
    }
    filter(filterFunction) {
        return this.toCollection().and(filterFunction);
    }
    count(thenShortcut) {
        return this.toCollection().count(thenShortcut);
    }
    offset(offset) {
        return this.toCollection().offset(offset);
    }
    limit(numRows) {
        return this.toCollection().limit(numRows);
    }
    each(callback) {
        return this.toCollection().each(callback);
    }
    toArray(thenShortcut) {
        return this.toCollection().toArray(thenShortcut);
    }
    toCollection() {
        return new this.db.Collection(new this.db.WhereClause(this));
    }
    orderBy(index) {
        return new this.db.Collection(new this.db.WhereClause(this, isArray(index) ?
            `[${index.join('+')}]` :
            index));
    }
    reverse() {
        return this.toCollection().reverse();
    }
    mapToClass(constructor) {
        this.schema.mappedClass = constructor;
        const readHook = obj => {
            if (!obj)
                return obj;
            const res = Object.create(constructor.prototype);
            for (var m in obj)
                if (hasOwn(obj, m))
                    try {
                        res[m] = obj[m];
                    }
                    catch (_) { }
            return res;
        };
        if (this.schema.readHook) {
            this.hook.reading.unsubscribe(this.schema.readHook);
        }
        this.schema.readHook = readHook;
        this.hook("reading", readHook);
        return constructor;
    }
    defineClass() {
        function Class(content) {
            extend(this, content);
        }
        return this.mapToClass(Class);
    }
    add(obj, key) {
        const { auto, keyPath } = this.schema.primKey;
        let objToAdd = obj;
        if (keyPath && auto) {
            objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
        }
        return this._trans('readwrite', trans => {
            return this.core.mutate({ trans, type: 'add', keys: key != null ? [key] : null, values: [objToAdd] });
        }).then(res => res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult)
            .then(lastResult => {
            if (keyPath) {
                try {
                    setByKeyPath(obj, keyPath, lastResult);
                }
                catch (_) { }
            }
            return lastResult;
        });
    }
    update(keyOrObject, modifications) {
        if (typeof keyOrObject === 'object' && !isArray(keyOrObject)) {
            const key = getByKeyPath(keyOrObject, this.schema.primKey.keyPath);
            if (key === undefined)
                return rejection(new exceptions.InvalidArgument("Given object does not contain its primary key"));
            try {
                if (typeof modifications !== "function") {
                    keys(modifications).forEach(keyPath => {
                        setByKeyPath(keyOrObject, keyPath, modifications[keyPath]);
                    });
                }
                else {
                    modifications(keyOrObject, { value: keyOrObject, primKey: key });
                }
            }
            catch (_a) {
            }
            return this.where(":id").equals(key).modify(modifications);
        }
        else {
            return this.where(":id").equals(keyOrObject).modify(modifications);
        }
    }
    put(obj, key) {
        const { auto, keyPath } = this.schema.primKey;
        let objToAdd = obj;
        if (keyPath && auto) {
            objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
        }
        return this._trans('readwrite', trans => this.core.mutate({ trans, type: 'put', values: [objToAdd], keys: key != null ? [key] : null }))
            .then(res => res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult)
            .then(lastResult => {
            if (keyPath) {
                try {
                    setByKeyPath(obj, keyPath, lastResult);
                }
                catch (_) { }
            }
            return lastResult;
        });
    }
    delete(key) {
        return this._trans('readwrite', trans => this.core.mutate({ trans, type: 'delete', keys: [key] }))
            .then(res => res.numFailures ? DexiePromise.reject(res.failures[0]) : undefined);
    }
    clear() {
        return this._trans('readwrite', trans => this.core.mutate({ trans, type: 'deleteRange', range: AnyRange }))
            .then(res => res.numFailures ? DexiePromise.reject(res.failures[0]) : undefined);
    }
    bulkGet(keys) {
        return this._trans('readonly', trans => {
            return this.core.getMany({
                keys,
                trans
            }).then(result => result.map(res => this.hook.reading.fire(res)));
        });
    }
    bulkAdd(objects, keysOrOptions, options) {
        const keys = Array.isArray(keysOrOptions) ? keysOrOptions : undefined;
        options = options || (keys ? undefined : keysOrOptions);
        const wantResults = options ? options.allKeys : undefined;
        return this._trans('readwrite', trans => {
            const { auto, keyPath } = this.schema.primKey;
            if (keyPath && keys)
                throw new exceptions.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");
            if (keys && keys.length !== objects.length)
                throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
            const numObjects = objects.length;
            let objectsToAdd = keyPath && auto ?
                objects.map(workaroundForUndefinedPrimKey(keyPath)) :
                objects;
            return this.core.mutate({ trans, type: 'add', keys: keys, values: objectsToAdd, wantResults })
                .then(({ numFailures, results, lastResult, failures }) => {
                const result = wantResults ? results : lastResult;
                if (numFailures === 0)
                    return result;
                throw new BulkError(`${this.name}.bulkAdd(): ${numFailures} of ${numObjects} operations failed`, failures);
            });
        });
    }
    bulkPut(objects, keysOrOptions, options) {
        const keys = Array.isArray(keysOrOptions) ? keysOrOptions : undefined;
        options = options || (keys ? undefined : keysOrOptions);
        const wantResults = options ? options.allKeys : undefined;
        return this._trans('readwrite', trans => {
            const { auto, keyPath } = this.schema.primKey;
            if (keyPath && keys)
                throw new exceptions.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");
            if (keys && keys.length !== objects.length)
                throw new exceptions.InvalidArgument("Arguments objects and keys must have the same length");
            const numObjects = objects.length;
            let objectsToPut = keyPath && auto ?
                objects.map(workaroundForUndefinedPrimKey(keyPath)) :
                objects;
            return this.core.mutate({ trans, type: 'put', keys: keys, values: objectsToPut, wantResults })
                .then(({ numFailures, results, lastResult, failures }) => {
                const result = wantResults ? results : lastResult;
                if (numFailures === 0)
                    return result;
                throw new BulkError(`${this.name}.bulkPut(): ${numFailures} of ${numObjects} operations failed`, failures);
            });
        });
    }
    bulkDelete(keys) {
        const numKeys = keys.length;
        return this._trans('readwrite', trans => {
            return this.core.mutate({ trans, type: 'delete', keys: keys });
        }).then(({ numFailures, lastResult, failures }) => {
            if (numFailures === 0)
                return lastResult;
            throw new BulkError(`${this.name}.bulkDelete(): ${numFailures} of ${numKeys} operations failed`, failures);
        });
    }
}

function Events(ctx) {
    var evs = {};
    var rv = function (eventName, subscriber) {
        if (subscriber) {
            var i = arguments.length, args = new Array(i - 1);
            while (--i)
                args[i - 1] = arguments[i];
            evs[eventName].subscribe.apply(null, args);
            return ctx;
        }
        else if (typeof (eventName) === 'string') {
            return evs[eventName];
        }
    };
    rv.addEventType = add;
    for (var i = 1, l = arguments.length; i < l; ++i) {
        add(arguments[i]);
    }
    return rv;
    function add(eventName, chainFunction, defaultFunction) {
        if (typeof eventName === 'object')
            return addConfiguredEvents(eventName);
        if (!chainFunction)
            chainFunction = reverseStoppableEventChain;
        if (!defaultFunction)
            defaultFunction = nop;
        var context = {
            subscribers: [],
            fire: defaultFunction,
            subscribe: function (cb) {
                if (context.subscribers.indexOf(cb) === -1) {
                    context.subscribers.push(cb);
                    context.fire = chainFunction(context.fire, cb);
                }
            },
            unsubscribe: function (cb) {
                context.subscribers = context.subscribers.filter(function (fn) { return fn !== cb; });
                context.fire = context.subscribers.reduce(chainFunction, defaultFunction);
            }
        };
        evs[eventName] = rv[eventName] = context;
        return context;
    }
    function addConfiguredEvents(cfg) {
        keys(cfg).forEach(function (eventName) {
            var args = cfg[eventName];
            if (isArray(args)) {
                add(eventName, cfg[eventName][0], cfg[eventName][1]);
            }
            else if (args === 'asap') {
                var context = add(eventName, mirror, function fire() {
                    var i = arguments.length, args = new Array(i);
                    while (i--)
                        args[i] = arguments[i];
                    context.subscribers.forEach(function (fn) {
                        asap$1(function fireEvent() {
                            fn.apply(null, args);
                        });
                    });
                });
            }
            else
                throw new exceptions.InvalidArgument("Invalid event config");
        });
    }
}

function makeClassConstructor(prototype, constructor) {
    derive(constructor).from({ prototype });
    return constructor;
}

function createTableConstructor(db) {
    return makeClassConstructor(Table.prototype, function Table(name, tableSchema, trans) {
        this.db = db;
        this._tx = trans;
        this.name = name;
        this.schema = tableSchema;
        this.hook = db._allTables[name] ? db._allTables[name].hook : Events(null, {
            "creating": [hookCreatingChain, nop],
            "reading": [pureFunctionChain, mirror],
            "updating": [hookUpdatingChain, nop],
            "deleting": [hookDeletingChain, nop]
        });
    });
}

function isPlainKeyRange(ctx, ignoreLimitFilter) {
    return !(ctx.filter || ctx.algorithm || ctx.or) &&
        (ignoreLimitFilter ? ctx.justLimit : !ctx.replayFilter);
}
function addFilter(ctx, fn) {
    ctx.filter = combine(ctx.filter, fn);
}
function addReplayFilter(ctx, factory, isLimitFilter) {
    var curr = ctx.replayFilter;
    ctx.replayFilter = curr ? () => combine(curr(), factory()) : factory;
    ctx.justLimit = isLimitFilter && !curr;
}
function addMatchFilter(ctx, fn) {
    ctx.isMatch = combine(ctx.isMatch, fn);
}
function getIndexOrStore(ctx, coreSchema) {
    if (ctx.isPrimKey)
        return coreSchema.primaryKey;
    const index = coreSchema.getIndexByKeyPath(ctx.index);
    if (!index)
        throw new exceptions.Schema("KeyPath " + ctx.index + " on object store " + coreSchema.name + " is not indexed");
    return index;
}
function openCursor(ctx, coreTable, trans) {
    const index = getIndexOrStore(ctx, coreTable.schema);
    return coreTable.openCursor({
        trans,
        values: !ctx.keysOnly,
        reverse: ctx.dir === 'prev',
        unique: !!ctx.unique,
        query: {
            index,
            range: ctx.range
        }
    });
}
function iter(ctx, fn, coreTrans, coreTable) {
    const filter = ctx.replayFilter ? combine(ctx.filter, ctx.replayFilter()) : ctx.filter;
    if (!ctx.or) {
        return iterate(openCursor(ctx, coreTable, coreTrans), combine(ctx.algorithm, filter), fn, !ctx.keysOnly && ctx.valueMapper);
    }
    else {
        const set = {};
        const union = (item, cursor, advance) => {
            if (!filter || filter(cursor, advance, result => cursor.stop(result), err => cursor.fail(err))) {
                var primaryKey = cursor.primaryKey;
                var key = '' + primaryKey;
                if (key === '[object ArrayBuffer]')
                    key = '' + new Uint8Array(primaryKey);
                if (!hasOwn(set, key)) {
                    set[key] = true;
                    fn(item, cursor, advance);
                }
            }
        };
        return Promise.all([
            ctx.or._iterate(union, coreTrans),
            iterate(openCursor(ctx, coreTable, coreTrans), ctx.algorithm, union, !ctx.keysOnly && ctx.valueMapper)
        ]);
    }
}
function iterate(cursorPromise, filter, fn, valueMapper) {
    var mappedFn = valueMapper ? (x, c, a) => fn(valueMapper(x), c, a) : fn;
    var wrappedFn = wrap(mappedFn);
    return cursorPromise.then(cursor => {
        if (cursor) {
            return cursor.start(() => {
                var c = () => cursor.continue();
                if (!filter || filter(cursor, advancer => c = advancer, val => { cursor.stop(val); c = nop; }, e => { cursor.fail(e); c = nop; }))
                    wrappedFn(cursor.value, cursor, advancer => c = advancer);
                c();
            });
        }
    });
}

function cmp(a, b) {
    try {
        const ta = type(a);
        const tb = type(b);
        if (ta !== tb) {
            if (ta === 'Array')
                return 1;
            if (tb === 'Array')
                return -1;
            if (ta === 'binary')
                return 1;
            if (tb === 'binary')
                return -1;
            if (ta === 'string')
                return 1;
            if (tb === 'string')
                return -1;
            if (ta === 'Date')
                return 1;
            if (tb !== 'Date')
                return NaN;
            return -1;
        }
        switch (ta) {
            case 'number':
            case 'Date':
            case 'string':
                return a > b ? 1 : a < b ? -1 : 0;
            case 'binary': {
                return compareUint8Arrays(getUint8Array(a), getUint8Array(b));
            }
            case 'Array':
                return compareArrays(a, b);
        }
    }
    catch (_a) { }
    return NaN;
}
function compareArrays(a, b) {
    const al = a.length;
    const bl = b.length;
    const l = al < bl ? al : bl;
    for (let i = 0; i < l; ++i) {
        const res = cmp(a[i], b[i]);
        if (res !== 0)
            return res;
    }
    return al === bl ? 0 : al < bl ? -1 : 1;
}
function compareUint8Arrays(a, b) {
    const al = a.length;
    const bl = b.length;
    const l = al < bl ? al : bl;
    for (let i = 0; i < l; ++i) {
        if (a[i] !== b[i])
            return a[i] < b[i] ? -1 : 1;
    }
    return al === bl ? 0 : al < bl ? -1 : 1;
}
function type(x) {
    const t = typeof x;
    if (t !== 'object')
        return t;
    if (ArrayBuffer.isView(x))
        return 'binary';
    const tsTag = toStringTag(x);
    return tsTag === 'ArrayBuffer' ? 'binary' : tsTag;
}
function getUint8Array(a) {
    if (a instanceof Uint8Array)
        return a;
    if (ArrayBuffer.isView(a))
        return new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
    return new Uint8Array(a);
}

class Collection {
    _read(fn, cb) {
        var ctx = this._ctx;
        return ctx.error ?
            ctx.table._trans(null, rejection.bind(null, ctx.error)) :
            ctx.table._trans('readonly', fn).then(cb);
    }
    _write(fn) {
        var ctx = this._ctx;
        return ctx.error ?
            ctx.table._trans(null, rejection.bind(null, ctx.error)) :
            ctx.table._trans('readwrite', fn, "locked");
    }
    _addAlgorithm(fn) {
        var ctx = this._ctx;
        ctx.algorithm = combine(ctx.algorithm, fn);
    }
    _iterate(fn, coreTrans) {
        return iter(this._ctx, fn, coreTrans, this._ctx.table.core);
    }
    clone(props) {
        var rv = Object.create(this.constructor.prototype), ctx = Object.create(this._ctx);
        if (props)
            extend(ctx, props);
        rv._ctx = ctx;
        return rv;
    }
    raw() {
        this._ctx.valueMapper = null;
        return this;
    }
    each(fn) {
        var ctx = this._ctx;
        return this._read(trans => iter(ctx, fn, trans, ctx.table.core));
    }
    count(cb) {
        return this._read(trans => {
            const ctx = this._ctx;
            const coreTable = ctx.table.core;
            if (isPlainKeyRange(ctx, true)) {
                return coreTable.count({
                    trans,
                    query: {
                        index: getIndexOrStore(ctx, coreTable.schema),
                        range: ctx.range
                    }
                }).then(count => Math.min(count, ctx.limit));
            }
            else {
                var count = 0;
                return iter(ctx, () => { ++count; return false; }, trans, coreTable)
                    .then(() => count);
            }
        }).then(cb);
    }
    sortBy(keyPath, cb) {
        const parts = keyPath.split('.').reverse(), lastPart = parts[0], lastIndex = parts.length - 1;
        function getval(obj, i) {
            if (i)
                return getval(obj[parts[i]], i - 1);
            return obj[lastPart];
        }
        var order = this._ctx.dir === "next" ? 1 : -1;
        function sorter(a, b) {
            var aVal = getval(a, lastIndex), bVal = getval(b, lastIndex);
            return aVal < bVal ? -order : aVal > bVal ? order : 0;
        }
        return this.toArray(function (a) {
            return a.sort(sorter);
        }).then(cb);
    }
    toArray(cb) {
        return this._read(trans => {
            var ctx = this._ctx;
            if (ctx.dir === 'next' && isPlainKeyRange(ctx, true) && ctx.limit > 0) {
                const { valueMapper } = ctx;
                const index = getIndexOrStore(ctx, ctx.table.core.schema);
                return ctx.table.core.query({
                    trans,
                    limit: ctx.limit,
                    values: true,
                    query: {
                        index,
                        range: ctx.range
                    }
                }).then(({ result }) => valueMapper ? result.map(valueMapper) : result);
            }
            else {
                const a = [];
                return iter(ctx, item => a.push(item), trans, ctx.table.core).then(() => a);
            }
        }, cb);
    }
    offset(offset) {
        var ctx = this._ctx;
        if (offset <= 0)
            return this;
        ctx.offset += offset;
        if (isPlainKeyRange(ctx)) {
            addReplayFilter(ctx, () => {
                var offsetLeft = offset;
                return (cursor, advance) => {
                    if (offsetLeft === 0)
                        return true;
                    if (offsetLeft === 1) {
                        --offsetLeft;
                        return false;
                    }
                    advance(() => {
                        cursor.advance(offsetLeft);
                        offsetLeft = 0;
                    });
                    return false;
                };
            });
        }
        else {
            addReplayFilter(ctx, () => {
                var offsetLeft = offset;
                return () => (--offsetLeft < 0);
            });
        }
        return this;
    }
    limit(numRows) {
        this._ctx.limit = Math.min(this._ctx.limit, numRows);
        addReplayFilter(this._ctx, () => {
            var rowsLeft = numRows;
            return function (cursor, advance, resolve) {
                if (--rowsLeft <= 0)
                    advance(resolve);
                return rowsLeft >= 0;
            };
        }, true);
        return this;
    }
    until(filterFunction, bIncludeStopEntry) {
        addFilter(this._ctx, function (cursor, advance, resolve) {
            if (filterFunction(cursor.value)) {
                advance(resolve);
                return bIncludeStopEntry;
            }
            else {
                return true;
            }
        });
        return this;
    }
    first(cb) {
        return this.limit(1).toArray(function (a) { return a[0]; }).then(cb);
    }
    last(cb) {
        return this.reverse().first(cb);
    }
    filter(filterFunction) {
        addFilter(this._ctx, function (cursor) {
            return filterFunction(cursor.value);
        });
        addMatchFilter(this._ctx, filterFunction);
        return this;
    }
    and(filter) {
        return this.filter(filter);
    }
    or(indexName) {
        return new this.db.WhereClause(this._ctx.table, indexName, this);
    }
    reverse() {
        this._ctx.dir = (this._ctx.dir === "prev" ? "next" : "prev");
        if (this._ondirectionchange)
            this._ondirectionchange(this._ctx.dir);
        return this;
    }
    desc() {
        return this.reverse();
    }
    eachKey(cb) {
        var ctx = this._ctx;
        ctx.keysOnly = !ctx.isMatch;
        return this.each(function (val, cursor) { cb(cursor.key, cursor); });
    }
    eachUniqueKey(cb) {
        this._ctx.unique = "unique";
        return this.eachKey(cb);
    }
    eachPrimaryKey(cb) {
        var ctx = this._ctx;
        ctx.keysOnly = !ctx.isMatch;
        return this.each(function (val, cursor) { cb(cursor.primaryKey, cursor); });
    }
    keys(cb) {
        var ctx = this._ctx;
        ctx.keysOnly = !ctx.isMatch;
        var a = [];
        return this.each(function (item, cursor) {
            a.push(cursor.key);
        }).then(function () {
            return a;
        }).then(cb);
    }
    primaryKeys(cb) {
        var ctx = this._ctx;
        if (ctx.dir === 'next' && isPlainKeyRange(ctx, true) && ctx.limit > 0) {
            return this._read(trans => {
                var index = getIndexOrStore(ctx, ctx.table.core.schema);
                return ctx.table.core.query({
                    trans,
                    values: false,
                    limit: ctx.limit,
                    query: {
                        index,
                        range: ctx.range
                    }
                });
            }).then(({ result }) => result).then(cb);
        }
        ctx.keysOnly = !ctx.isMatch;
        var a = [];
        return this.each(function (item, cursor) {
            a.push(cursor.primaryKey);
        }).then(function () {
            return a;
        }).then(cb);
    }
    uniqueKeys(cb) {
        this._ctx.unique = "unique";
        return this.keys(cb);
    }
    firstKey(cb) {
        return this.limit(1).keys(function (a) { return a[0]; }).then(cb);
    }
    lastKey(cb) {
        return this.reverse().firstKey(cb);
    }
    distinct() {
        var ctx = this._ctx, idx = ctx.index && ctx.table.schema.idxByName[ctx.index];
        if (!idx || !idx.multi)
            return this;
        var set = {};
        addFilter(this._ctx, function (cursor) {
            var strKey = cursor.primaryKey.toString();
            var found = hasOwn(set, strKey);
            set[strKey] = true;
            return !found;
        });
        return this;
    }
    modify(changes) {
        var ctx = this._ctx;
        return this._write(trans => {
            var modifyer;
            if (typeof changes === 'function') {
                modifyer = changes;
            }
            else {
                var keyPaths = keys(changes);
                var numKeys = keyPaths.length;
                modifyer = function (item) {
                    var anythingModified = false;
                    for (var i = 0; i < numKeys; ++i) {
                        var keyPath = keyPaths[i], val = changes[keyPath];
                        if (getByKeyPath(item, keyPath) !== val) {
                            setByKeyPath(item, keyPath, val);
                            anythingModified = true;
                        }
                    }
                    return anythingModified;
                };
            }
            const coreTable = ctx.table.core;
            const { outbound, extractKey } = coreTable.schema.primaryKey;
            const limit = this.db._options.modifyChunkSize || 200;
            const totalFailures = [];
            let successCount = 0;
            const failedKeys = [];
            const applyMutateResult = (expectedCount, res) => {
                const { failures, numFailures } = res;
                successCount += expectedCount - numFailures;
                for (let pos of keys(failures)) {
                    totalFailures.push(failures[pos]);
                }
            };
            return this.clone().primaryKeys().then(keys => {
                const nextChunk = (offset) => {
                    const count = Math.min(limit, keys.length - offset);
                    return coreTable.getMany({
                        trans,
                        keys: keys.slice(offset, offset + count),
                        cache: "immutable"
                    }).then(values => {
                        const addValues = [];
                        const putValues = [];
                        const putKeys = outbound ? [] : null;
                        const deleteKeys = [];
                        for (let i = 0; i < count; ++i) {
                            const origValue = values[i];
                            const ctx = {
                                value: deepClone(origValue),
                                primKey: keys[offset + i]
                            };
                            if (modifyer.call(ctx, ctx.value, ctx) !== false) {
                                if (ctx.value == null) {
                                    deleteKeys.push(keys[offset + i]);
                                }
                                else if (!outbound && cmp(extractKey(origValue), extractKey(ctx.value)) !== 0) {
                                    deleteKeys.push(keys[offset + i]);
                                    addValues.push(ctx.value);
                                }
                                else {
                                    putValues.push(ctx.value);
                                    if (outbound)
                                        putKeys.push(keys[offset + i]);
                                }
                            }
                        }
                        const criteria = isPlainKeyRange(ctx) &&
                            ctx.limit === Infinity &&
                            (typeof changes !== 'function' || changes === deleteCallback) && {
                            index: ctx.index,
                            range: ctx.range
                        };
                        return Promise.resolve(addValues.length > 0 &&
                            coreTable.mutate({ trans, type: 'add', values: addValues })
                                .then(res => {
                                for (let pos in res.failures) {
                                    deleteKeys.splice(parseInt(pos), 1);
                                }
                                applyMutateResult(addValues.length, res);
                            })).then(() => (putValues.length > 0 || (criteria && typeof changes === 'object')) &&
                            coreTable.mutate({
                                trans,
                                type: 'put',
                                keys: putKeys,
                                values: putValues,
                                criteria,
                                changeSpec: typeof changes !== 'function'
                                    && changes
                            }).then(res => applyMutateResult(putValues.length, res))).then(() => (deleteKeys.length > 0 || (criteria && changes === deleteCallback)) &&
                            coreTable.mutate({
                                trans,
                                type: 'delete',
                                keys: deleteKeys,
                                criteria
                            }).then(res => applyMutateResult(deleteKeys.length, res))).then(() => {
                            return keys.length > offset + count && nextChunk(offset + limit);
                        });
                    });
                };
                return nextChunk(0).then(() => {
                    if (totalFailures.length > 0)
                        throw new ModifyError("Error modifying one or more objects", totalFailures, successCount, failedKeys);
                    return keys.length;
                });
            });
        });
    }
    delete() {
        var ctx = this._ctx, range = ctx.range;
        if (isPlainKeyRange(ctx) &&
            ((ctx.isPrimKey && !hangsOnDeleteLargeKeyRange) || range.type === 3 ))
         {
            return this._write(trans => {
                const { primaryKey } = ctx.table.core.schema;
                const coreRange = range;
                return ctx.table.core.count({ trans, query: { index: primaryKey, range: coreRange } }).then(count => {
                    return ctx.table.core.mutate({ trans, type: 'deleteRange', range: coreRange })
                        .then(({ failures, lastResult, results, numFailures }) => {
                        if (numFailures)
                            throw new ModifyError("Could not delete some values", Object.keys(failures).map(pos => failures[pos]), count - numFailures);
                        return count - numFailures;
                    });
                });
            });
        }
        return this.modify(deleteCallback);
    }
}
const deleteCallback = (value, ctx) => ctx.value = null;

function createCollectionConstructor(db) {
    return makeClassConstructor(Collection.prototype, function Collection(whereClause, keyRangeGenerator) {
        this.db = db;
        let keyRange = AnyRange, error = null;
        if (keyRangeGenerator)
            try {
                keyRange = keyRangeGenerator();
            }
            catch (ex) {
                error = ex;
            }
        const whereCtx = whereClause._ctx;
        const table = whereCtx.table;
        const readingHook = table.hook.reading.fire;
        this._ctx = {
            table: table,
            index: whereCtx.index,
            isPrimKey: (!whereCtx.index || (table.schema.primKey.keyPath && whereCtx.index === table.schema.primKey.name)),
            range: keyRange,
            keysOnly: false,
            dir: "next",
            unique: "",
            algorithm: null,
            filter: null,
            replayFilter: null,
            justLimit: true,
            isMatch: null,
            offset: 0,
            limit: Infinity,
            error: error,
            or: whereCtx.or,
            valueMapper: readingHook !== mirror ? readingHook : null
        };
    });
}

function simpleCompare(a, b) {
    return a < b ? -1 : a === b ? 0 : 1;
}
function simpleCompareReverse(a, b) {
    return a > b ? -1 : a === b ? 0 : 1;
}

function fail(collectionOrWhereClause, err, T) {
    var collection = collectionOrWhereClause instanceof WhereClause ?
        new collectionOrWhereClause.Collection(collectionOrWhereClause) :
        collectionOrWhereClause;
    collection._ctx.error = T ? new T(err) : new TypeError(err);
    return collection;
}
function emptyCollection(whereClause) {
    return new whereClause.Collection(whereClause, () => rangeEqual("")).limit(0);
}
function upperFactory(dir) {
    return dir === "next" ?
        (s) => s.toUpperCase() :
        (s) => s.toLowerCase();
}
function lowerFactory(dir) {
    return dir === "next" ?
        (s) => s.toLowerCase() :
        (s) => s.toUpperCase();
}
function nextCasing(key, lowerKey, upperNeedle, lowerNeedle, cmp, dir) {
    var length = Math.min(key.length, lowerNeedle.length);
    var llp = -1;
    for (var i = 0; i < length; ++i) {
        var lwrKeyChar = lowerKey[i];
        if (lwrKeyChar !== lowerNeedle[i]) {
            if (cmp(key[i], upperNeedle[i]) < 0)
                return key.substr(0, i) + upperNeedle[i] + upperNeedle.substr(i + 1);
            if (cmp(key[i], lowerNeedle[i]) < 0)
                return key.substr(0, i) + lowerNeedle[i] + upperNeedle.substr(i + 1);
            if (llp >= 0)
                return key.substr(0, llp) + lowerKey[llp] + upperNeedle.substr(llp + 1);
            return null;
        }
        if (cmp(key[i], lwrKeyChar) < 0)
            llp = i;
    }
    if (length < lowerNeedle.length && dir === "next")
        return key + upperNeedle.substr(key.length);
    if (length < key.length && dir === "prev")
        return key.substr(0, upperNeedle.length);
    return (llp < 0 ? null : key.substr(0, llp) + lowerNeedle[llp] + upperNeedle.substr(llp + 1));
}
function addIgnoreCaseAlgorithm(whereClause, match, needles, suffix) {
    var upper, lower, compare, upperNeedles, lowerNeedles, direction, nextKeySuffix, needlesLen = needles.length;
    if (!needles.every(s => typeof s === 'string')) {
        return fail(whereClause, STRING_EXPECTED);
    }
    function initDirection(dir) {
        upper = upperFactory(dir);
        lower = lowerFactory(dir);
        compare = (dir === "next" ? simpleCompare : simpleCompareReverse);
        var needleBounds = needles.map(function (needle) {
            return { lower: lower(needle), upper: upper(needle) };
        }).sort(function (a, b) {
            return compare(a.lower, b.lower);
        });
        upperNeedles = needleBounds.map(function (nb) { return nb.upper; });
        lowerNeedles = needleBounds.map(function (nb) { return nb.lower; });
        direction = dir;
        nextKeySuffix = (dir === "next" ? "" : suffix);
    }
    initDirection("next");
    var c = new whereClause.Collection(whereClause, () => createRange(upperNeedles[0], lowerNeedles[needlesLen - 1] + suffix));
    c._ondirectionchange = function (direction) {
        initDirection(direction);
    };
    var firstPossibleNeedle = 0;
    c._addAlgorithm(function (cursor, advance, resolve) {
        var key = cursor.key;
        if (typeof key !== 'string')
            return false;
        var lowerKey = lower(key);
        if (match(lowerKey, lowerNeedles, firstPossibleNeedle)) {
            return true;
        }
        else {
            var lowestPossibleCasing = null;
            for (var i = firstPossibleNeedle; i < needlesLen; ++i) {
                var casing = nextCasing(key, lowerKey, upperNeedles[i], lowerNeedles[i], compare, direction);
                if (casing === null && lowestPossibleCasing === null)
                    firstPossibleNeedle = i + 1;
                else if (lowestPossibleCasing === null || compare(lowestPossibleCasing, casing) > 0) {
                    lowestPossibleCasing = casing;
                }
            }
            if (lowestPossibleCasing !== null) {
                advance(function () { cursor.continue(lowestPossibleCasing + nextKeySuffix); });
            }
            else {
                advance(resolve);
            }
            return false;
        }
    });
    return c;
}
function createRange(lower, upper, lowerOpen, upperOpen) {
    return {
        type: 2 ,
        lower,
        upper,
        lowerOpen,
        upperOpen
    };
}
function rangeEqual(value) {
    return {
        type: 1 ,
        lower: value,
        upper: value
    };
}

class WhereClause {
    get Collection() {
        return this._ctx.table.db.Collection;
    }
    between(lower, upper, includeLower, includeUpper) {
        includeLower = includeLower !== false;
        includeUpper = includeUpper === true;
        try {
            if ((this._cmp(lower, upper) > 0) ||
                (this._cmp(lower, upper) === 0 && (includeLower || includeUpper) && !(includeLower && includeUpper)))
                return emptyCollection(this);
            return new this.Collection(this, () => createRange(lower, upper, !includeLower, !includeUpper));
        }
        catch (e) {
            return fail(this, INVALID_KEY_ARGUMENT);
        }
    }
    equals(value) {
        if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, () => rangeEqual(value));
    }
    above(value) {
        if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, () => createRange(value, undefined, true));
    }
    aboveOrEqual(value) {
        if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, () => createRange(value, undefined, false));
    }
    below(value) {
        if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, () => createRange(undefined, value, false, true));
    }
    belowOrEqual(value) {
        if (value == null)
            return fail(this, INVALID_KEY_ARGUMENT);
        return new this.Collection(this, () => createRange(undefined, value));
    }
    startsWith(str) {
        if (typeof str !== 'string')
            return fail(this, STRING_EXPECTED);
        return this.between(str, str + maxString, true, true);
    }
    startsWithIgnoreCase(str) {
        if (str === "")
            return this.startsWith(str);
        return addIgnoreCaseAlgorithm(this, (x, a) => x.indexOf(a[0]) === 0, [str], maxString);
    }
    equalsIgnoreCase(str) {
        return addIgnoreCaseAlgorithm(this, (x, a) => x === a[0], [str], "");
    }
    anyOfIgnoreCase() {
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (set.length === 0)
            return emptyCollection(this);
        return addIgnoreCaseAlgorithm(this, (x, a) => a.indexOf(x) !== -1, set, "");
    }
    startsWithAnyOfIgnoreCase() {
        var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (set.length === 0)
            return emptyCollection(this);
        return addIgnoreCaseAlgorithm(this, (x, a) => a.some(n => x.indexOf(n) === 0), set, maxString);
    }
    anyOf() {
        const set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        let compare = this._cmp;
        try {
            set.sort(compare);
        }
        catch (e) {
            return fail(this, INVALID_KEY_ARGUMENT);
        }
        if (set.length === 0)
            return emptyCollection(this);
        const c = new this.Collection(this, () => createRange(set[0], set[set.length - 1]));
        c._ondirectionchange = direction => {
            compare = (direction === "next" ?
                this._ascending :
                this._descending);
            set.sort(compare);
        };
        let i = 0;
        c._addAlgorithm((cursor, advance, resolve) => {
            const key = cursor.key;
            while (compare(key, set[i]) > 0) {
                ++i;
                if (i === set.length) {
                    advance(resolve);
                    return false;
                }
            }
            if (compare(key, set[i]) === 0) {
                return true;
            }
            else {
                advance(() => { cursor.continue(set[i]); });
                return false;
            }
        });
        return c;
    }
    notEqual(value) {
        return this.inAnyRange([[minKey, value], [value, this.db._maxKey]], { includeLowers: false, includeUppers: false });
    }
    noneOf() {
        const set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (set.length === 0)
            return new this.Collection(this);
        try {
            set.sort(this._ascending);
        }
        catch (e) {
            return fail(this, INVALID_KEY_ARGUMENT);
        }
        const ranges = set.reduce((res, val) => res ?
            res.concat([[res[res.length - 1][1], val]]) :
            [[minKey, val]], null);
        ranges.push([set[set.length - 1], this.db._maxKey]);
        return this.inAnyRange(ranges, { includeLowers: false, includeUppers: false });
    }
    inAnyRange(ranges, options) {
        const cmp = this._cmp, ascending = this._ascending, descending = this._descending, min = this._min, max = this._max;
        if (ranges.length === 0)
            return emptyCollection(this);
        if (!ranges.every(range => range[0] !== undefined &&
            range[1] !== undefined &&
            ascending(range[0], range[1]) <= 0)) {
            return fail(this, "First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower", exceptions.InvalidArgument);
        }
        const includeLowers = !options || options.includeLowers !== false;
        const includeUppers = options && options.includeUppers === true;
        function addRange(ranges, newRange) {
            let i = 0, l = ranges.length;
            for (; i < l; ++i) {
                const range = ranges[i];
                if (cmp(newRange[0], range[1]) < 0 && cmp(newRange[1], range[0]) > 0) {
                    range[0] = min(range[0], newRange[0]);
                    range[1] = max(range[1], newRange[1]);
                    break;
                }
            }
            if (i === l)
                ranges.push(newRange);
            return ranges;
        }
        let sortDirection = ascending;
        function rangeSorter(a, b) { return sortDirection(a[0], b[0]); }
        let set;
        try {
            set = ranges.reduce(addRange, []);
            set.sort(rangeSorter);
        }
        catch (ex) {
            return fail(this, INVALID_KEY_ARGUMENT);
        }
        let rangePos = 0;
        const keyIsBeyondCurrentEntry = includeUppers ?
            key => ascending(key, set[rangePos][1]) > 0 :
            key => ascending(key, set[rangePos][1]) >= 0;
        const keyIsBeforeCurrentEntry = includeLowers ?
            key => descending(key, set[rangePos][0]) > 0 :
            key => descending(key, set[rangePos][0]) >= 0;
        function keyWithinCurrentRange(key) {
            return !keyIsBeyondCurrentEntry(key) && !keyIsBeforeCurrentEntry(key);
        }
        let checkKey = keyIsBeyondCurrentEntry;
        const c = new this.Collection(this, () => createRange(set[0][0], set[set.length - 1][1], !includeLowers, !includeUppers));
        c._ondirectionchange = direction => {
            if (direction === "next") {
                checkKey = keyIsBeyondCurrentEntry;
                sortDirection = ascending;
            }
            else {
                checkKey = keyIsBeforeCurrentEntry;
                sortDirection = descending;
            }
            set.sort(rangeSorter);
        };
        c._addAlgorithm((cursor, advance, resolve) => {
            var key = cursor.key;
            while (checkKey(key)) {
                ++rangePos;
                if (rangePos === set.length) {
                    advance(resolve);
                    return false;
                }
            }
            if (keyWithinCurrentRange(key)) {
                return true;
            }
            else if (this._cmp(key, set[rangePos][1]) === 0 || this._cmp(key, set[rangePos][0]) === 0) {
                return false;
            }
            else {
                advance(() => {
                    if (sortDirection === ascending)
                        cursor.continue(set[rangePos][0]);
                    else
                        cursor.continue(set[rangePos][1]);
                });
                return false;
            }
        });
        return c;
    }
    startsWithAnyOf() {
        const set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
        if (!set.every(s => typeof s === 'string')) {
            return fail(this, "startsWithAnyOf() only works with strings");
        }
        if (set.length === 0)
            return emptyCollection(this);
        return this.inAnyRange(set.map((str) => [str, str + maxString]));
    }
}

function createWhereClauseConstructor(db) {
    return makeClassConstructor(WhereClause.prototype, function WhereClause(table, index, orCollection) {
        this.db = db;
        this._ctx = {
            table: table,
            index: index === ":id" ? null : index,
            or: orCollection
        };
        const indexedDB = db._deps.indexedDB;
        if (!indexedDB)
            throw new exceptions.MissingAPI();
        this._cmp = this._ascending = indexedDB.cmp.bind(indexedDB);
        this._descending = (a, b) => indexedDB.cmp(b, a);
        this._max = (a, b) => indexedDB.cmp(a, b) > 0 ? a : b;
        this._min = (a, b) => indexedDB.cmp(a, b) < 0 ? a : b;
        this._IDBKeyRange = db._deps.IDBKeyRange;
    });
}

function eventRejectHandler(reject) {
    return wrap(function (event) {
        preventDefault(event);
        reject(event.target.error);
        return false;
    });
}
function preventDefault(event) {
    if (event.stopPropagation)
        event.stopPropagation();
    if (event.preventDefault)
        event.preventDefault();
}

const DEXIE_STORAGE_MUTATED_EVENT_NAME = 'storagemutated';
const STORAGE_MUTATED_DOM_EVENT_NAME = 'x-storagemutated-1';
const globalEvents = Events(null, DEXIE_STORAGE_MUTATED_EVENT_NAME);

class Transaction {
    _lock() {
        assert(!PSD.global);
        ++this._reculock;
        if (this._reculock === 1 && !PSD.global)
            PSD.lockOwnerFor = this;
        return this;
    }
    _unlock() {
        assert(!PSD.global);
        if (--this._reculock === 0) {
            if (!PSD.global)
                PSD.lockOwnerFor = null;
            while (this._blockedFuncs.length > 0 && !this._locked()) {
                var fnAndPSD = this._blockedFuncs.shift();
                try {
                    usePSD(fnAndPSD[1], fnAndPSD[0]);
                }
                catch (e) { }
            }
        }
        return this;
    }
    _locked() {
        return this._reculock && PSD.lockOwnerFor !== this;
    }
    create(idbtrans) {
        if (!this.mode)
            return this;
        const idbdb = this.db.idbdb;
        const dbOpenError = this.db._state.dbOpenError;
        assert(!this.idbtrans);
        if (!idbtrans && !idbdb) {
            switch (dbOpenError && dbOpenError.name) {
                case "DatabaseClosedError":
                    throw new exceptions.DatabaseClosed(dbOpenError);
                case "MissingAPIError":
                    throw new exceptions.MissingAPI(dbOpenError.message, dbOpenError);
                default:
                    throw new exceptions.OpenFailed(dbOpenError);
            }
        }
        if (!this.active)
            throw new exceptions.TransactionInactive();
        assert(this._completion._state === null);
        idbtrans = this.idbtrans = idbtrans ||
            (this.db.core
                ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability })
                : idbdb.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability }));
        idbtrans.onerror = wrap(ev => {
            preventDefault(ev);
            this._reject(idbtrans.error);
        });
        idbtrans.onabort = wrap(ev => {
            preventDefault(ev);
            this.active && this._reject(new exceptions.Abort(idbtrans.error));
            this.active = false;
            this.on("abort").fire(ev);
        });
        idbtrans.oncomplete = wrap(() => {
            this.active = false;
            this._resolve();
            if ('mutatedParts' in idbtrans) {
                globalEvents.storagemutated.fire(idbtrans["mutatedParts"]);
            }
        });
        return this;
    }
    _promise(mode, fn, bWriteLock) {
        if (mode === 'readwrite' && this.mode !== 'readwrite')
            return rejection(new exceptions.ReadOnly("Transaction is readonly"));
        if (!this.active)
            return rejection(new exceptions.TransactionInactive());
        if (this._locked()) {
            return new DexiePromise((resolve, reject) => {
                this._blockedFuncs.push([() => {
                        this._promise(mode, fn, bWriteLock).then(resolve, reject);
                    }, PSD]);
            });
        }
        else if (bWriteLock) {
            return newScope(() => {
                var p = new DexiePromise((resolve, reject) => {
                    this._lock();
                    const rv = fn(resolve, reject, this);
                    if (rv && rv.then)
                        rv.then(resolve, reject);
                });
                p.finally(() => this._unlock());
                p._lib = true;
                return p;
            });
        }
        else {
            var p = new DexiePromise((resolve, reject) => {
                var rv = fn(resolve, reject, this);
                if (rv && rv.then)
                    rv.then(resolve, reject);
            });
            p._lib = true;
            return p;
        }
    }
    _root() {
        return this.parent ? this.parent._root() : this;
    }
    waitFor(promiseLike) {
        var root = this._root();
        const promise = DexiePromise.resolve(promiseLike);
        if (root._waitingFor) {
            root._waitingFor = root._waitingFor.then(() => promise);
        }
        else {
            root._waitingFor = promise;
            root._waitingQueue = [];
            var store = root.idbtrans.objectStore(root.storeNames[0]);
            (function spin() {
                ++root._spinCount;
                while (root._waitingQueue.length)
                    (root._waitingQueue.shift())();
                if (root._waitingFor)
                    store.get(-Infinity).onsuccess = spin;
            }());
        }
        var currentWaitPromise = root._waitingFor;
        return new DexiePromise((resolve, reject) => {
            promise.then(res => root._waitingQueue.push(wrap(resolve.bind(null, res))), err => root._waitingQueue.push(wrap(reject.bind(null, err)))).finally(() => {
                if (root._waitingFor === currentWaitPromise) {
                    root._waitingFor = null;
                }
            });
        });
    }
    abort() {
        if (this.active) {
            this.active = false;
            if (this.idbtrans)
                this.idbtrans.abort();
            this._reject(new exceptions.Abort());
        }
    }
    table(tableName) {
        const memoizedTables = (this._memoizedTables || (this._memoizedTables = {}));
        if (hasOwn(memoizedTables, tableName))
            return memoizedTables[tableName];
        const tableSchema = this.schema[tableName];
        if (!tableSchema) {
            throw new exceptions.NotFound("Table " + tableName + " not part of transaction");
        }
        const transactionBoundTable = new this.db.Table(tableName, tableSchema, this);
        transactionBoundTable.core = this.db.core.table(tableName);
        memoizedTables[tableName] = transactionBoundTable;
        return transactionBoundTable;
    }
}

function createTransactionConstructor(db) {
    return makeClassConstructor(Transaction.prototype, function Transaction(mode, storeNames, dbschema, chromeTransactionDurability, parent) {
        this.db = db;
        this.mode = mode;
        this.storeNames = storeNames;
        this.schema = dbschema;
        this.chromeTransactionDurability = chromeTransactionDurability;
        this.idbtrans = null;
        this.on = Events(this, "complete", "error", "abort");
        this.parent = parent || null;
        this.active = true;
        this._reculock = 0;
        this._blockedFuncs = [];
        this._resolve = null;
        this._reject = null;
        this._waitingFor = null;
        this._waitingQueue = null;
        this._spinCount = 0;
        this._completion = new DexiePromise((resolve, reject) => {
            this._resolve = resolve;
            this._reject = reject;
        });
        this._completion.then(() => {
            this.active = false;
            this.on.complete.fire();
        }, e => {
            var wasActive = this.active;
            this.active = false;
            this.on.error.fire(e);
            this.parent ?
                this.parent._reject(e) :
                wasActive && this.idbtrans && this.idbtrans.abort();
            return rejection(e);
        });
    });
}

function createIndexSpec(name, keyPath, unique, multi, auto, compound, isPrimKey) {
    return {
        name,
        keyPath,
        unique,
        multi,
        auto,
        compound,
        src: (unique && !isPrimKey ? '&' : '') + (multi ? '*' : '') + (auto ? "++" : "") + nameFromKeyPath(keyPath)
    };
}
function nameFromKeyPath(keyPath) {
    return typeof keyPath === 'string' ?
        keyPath :
        keyPath ? ('[' + [].join.call(keyPath, '+') + ']') : "";
}

function createTableSchema(name, primKey, indexes) {
    return {
        name,
        primKey,
        indexes,
        mappedClass: null,
        idxByName: arrayToObject(indexes, index => [index.name, index])
    };
}

function safariMultiStoreFix(storeNames) {
    return storeNames.length === 1 ? storeNames[0] : storeNames;
}
let getMaxKey = (IdbKeyRange) => {
    try {
        IdbKeyRange.only([[]]);
        getMaxKey = () => [[]];
        return [[]];
    }
    catch (e) {
        getMaxKey = () => maxString;
        return maxString;
    }
};

function getKeyExtractor(keyPath) {
    if (keyPath == null) {
        return () => undefined;
    }
    else if (typeof keyPath === 'string') {
        return getSinglePathKeyExtractor(keyPath);
    }
    else {
        return obj => getByKeyPath(obj, keyPath);
    }
}
function getSinglePathKeyExtractor(keyPath) {
    const split = keyPath.split('.');
    if (split.length === 1) {
        return obj => obj[keyPath];
    }
    else {
        return obj => getByKeyPath(obj, keyPath);
    }
}

function arrayify(arrayLike) {
    return [].slice.call(arrayLike);
}
let _id_counter = 0;
function getKeyPathAlias(keyPath) {
    return keyPath == null ?
        ":id" :
        typeof keyPath === 'string' ?
            keyPath :
            `[${keyPath.join('+')}]`;
}
function createDBCore(db, IdbKeyRange, tmpTrans) {
    function extractSchema(db, trans) {
        const tables = arrayify(db.objectStoreNames);
        return {
            schema: {
                name: db.name,
                tables: tables.map(table => trans.objectStore(table)).map(store => {
                    const { keyPath, autoIncrement } = store;
                    const compound = isArray(keyPath);
                    const outbound = keyPath == null;
                    const indexByKeyPath = {};
                    const result = {
                        name: store.name,
                        primaryKey: {
                            name: null,
                            isPrimaryKey: true,
                            outbound,
                            compound,
                            keyPath,
                            autoIncrement,
                            unique: true,
                            extractKey: getKeyExtractor(keyPath)
                        },
                        indexes: arrayify(store.indexNames).map(indexName => store.index(indexName))
                            .map(index => {
                            const { name, unique, multiEntry, keyPath } = index;
                            const compound = isArray(keyPath);
                            const result = {
                                name,
                                compound,
                                keyPath,
                                unique,
                                multiEntry,
                                extractKey: getKeyExtractor(keyPath)
                            };
                            indexByKeyPath[getKeyPathAlias(keyPath)] = result;
                            return result;
                        }),
                        getIndexByKeyPath: (keyPath) => indexByKeyPath[getKeyPathAlias(keyPath)]
                    };
                    indexByKeyPath[":id"] = result.primaryKey;
                    if (keyPath != null) {
                        indexByKeyPath[getKeyPathAlias(keyPath)] = result.primaryKey;
                    }
                    return result;
                })
            },
            hasGetAll: tables.length > 0 && ('getAll' in trans.objectStore(tables[0])) &&
                !(typeof navigator !== 'undefined' && /Safari/.test(navigator.userAgent) &&
                    !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
                    [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604)
        };
    }
    function makeIDBKeyRange(range) {
        if (range.type === 3 )
            return null;
        if (range.type === 4 )
            throw new Error("Cannot convert never type to IDBKeyRange");
        const { lower, upper, lowerOpen, upperOpen } = range;
        const idbRange = lower === undefined ?
            upper === undefined ?
                null :
                IdbKeyRange.upperBound(upper, !!upperOpen) :
            upper === undefined ?
                IdbKeyRange.lowerBound(lower, !!lowerOpen) :
                IdbKeyRange.bound(lower, upper, !!lowerOpen, !!upperOpen);
        return idbRange;
    }
    function createDbCoreTable(tableSchema) {
        const tableName = tableSchema.name;
        function mutate({ trans, type, keys, values, range }) {
            return new Promise((resolve, reject) => {
                resolve = wrap(resolve);
                const store = trans.objectStore(tableName);
                const outbound = store.keyPath == null;
                const isAddOrPut = type === "put" || type === "add";
                if (!isAddOrPut && type !== 'delete' && type !== 'deleteRange')
                    throw new Error("Invalid operation type: " + type);
                const { length } = keys || values || { length: 1 };
                if (keys && values && keys.length !== values.length) {
                    throw new Error("Given keys array must have same length as given values array.");
                }
                if (length === 0)
                    return resolve({ numFailures: 0, failures: {}, results: [], lastResult: undefined });
                let req;
                const reqs = [];
                const failures = [];
                let numFailures = 0;
                const errorHandler = event => {
                    ++numFailures;
                    preventDefault(event);
                };
                if (type === 'deleteRange') {
                    if (range.type === 4 )
                        return resolve({ numFailures, failures, results: [], lastResult: undefined });
                    if (range.type === 3 )
                        reqs.push(req = store.clear());
                    else
                        reqs.push(req = store.delete(makeIDBKeyRange(range)));
                }
                else {
                    const [args1, args2] = isAddOrPut ?
                        outbound ?
                            [values, keys] :
                            [values, null] :
                        [keys, null];
                    if (isAddOrPut) {
                        for (let i = 0; i < length; ++i) {
                            reqs.push(req = (args2 && args2[i] !== undefined ?
                                store[type](args1[i], args2[i]) :
                                store[type](args1[i])));
                            req.onerror = errorHandler;
                        }
                    }
                    else {
                        for (let i = 0; i < length; ++i) {
                            reqs.push(req = store[type](args1[i]));
                            req.onerror = errorHandler;
                        }
                    }
                }
                const done = event => {
                    const lastResult = event.target.result;
                    reqs.forEach((req, i) => req.error != null && (failures[i] = req.error));
                    resolve({
                        numFailures,
                        failures,
                        results: type === "delete" ? keys : reqs.map(req => req.result),
                        lastResult
                    });
                };
                req.onerror = event => {
                    errorHandler(event);
                    done(event);
                };
                req.onsuccess = done;
            });
        }
        function openCursor({ trans, values, query, reverse, unique }) {
            return new Promise((resolve, reject) => {
                resolve = wrap(resolve);
                const { index, range } = query;
                const store = trans.objectStore(tableName);
                const source = index.isPrimaryKey ?
                    store :
                    store.index(index.name);
                const direction = reverse ?
                    unique ?
                        "prevunique" :
                        "prev" :
                    unique ?
                        "nextunique" :
                        "next";
                const req = values || !('openKeyCursor' in source) ?
                    source.openCursor(makeIDBKeyRange(range), direction) :
                    source.openKeyCursor(makeIDBKeyRange(range), direction);
                req.onerror = eventRejectHandler(reject);
                req.onsuccess = wrap(ev => {
                    const cursor = req.result;
                    if (!cursor) {
                        resolve(null);
                        return;
                    }
                    cursor.___id = ++_id_counter;
                    cursor.done = false;
                    const _cursorContinue = cursor.continue.bind(cursor);
                    let _cursorContinuePrimaryKey = cursor.continuePrimaryKey;
                    if (_cursorContinuePrimaryKey)
                        _cursorContinuePrimaryKey = _cursorContinuePrimaryKey.bind(cursor);
                    const _cursorAdvance = cursor.advance.bind(cursor);
                    const doThrowCursorIsNotStarted = () => { throw new Error("Cursor not started"); };
                    const doThrowCursorIsStopped = () => { throw new Error("Cursor not stopped"); };
                    cursor.trans = trans;
                    cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsNotStarted;
                    cursor.fail = wrap(reject);
                    cursor.next = function () {
                        let gotOne = 1;
                        return this.start(() => gotOne-- ? this.continue() : this.stop()).then(() => this);
                    };
                    cursor.start = (callback) => {
                        const iterationPromise = new Promise((resolveIteration, rejectIteration) => {
                            resolveIteration = wrap(resolveIteration);
                            req.onerror = eventRejectHandler(rejectIteration);
                            cursor.fail = rejectIteration;
                            cursor.stop = value => {
                                cursor.stop = cursor.continue = cursor.continuePrimaryKey = cursor.advance = doThrowCursorIsStopped;
                                resolveIteration(value);
                            };
                        });
                        const guardedCallback = () => {
                            if (req.result) {
                                try {
                                    callback();
                                }
                                catch (err) {
                                    cursor.fail(err);
                                }
                            }
                            else {
                                cursor.done = true;
                                cursor.start = () => { throw new Error("Cursor behind last entry"); };
                                cursor.stop();
                            }
                        };
                        req.onsuccess = wrap(ev => {
                            req.onsuccess = guardedCallback;
                            guardedCallback();
                        });
                        cursor.continue = _cursorContinue;
                        cursor.continuePrimaryKey = _cursorContinuePrimaryKey;
                        cursor.advance = _cursorAdvance;
                        guardedCallback();
                        return iterationPromise;
                    };
                    resolve(cursor);
                }, reject);
            });
        }
        function query(hasGetAll) {
            return (request) => {
                return new Promise((resolve, reject) => {
                    resolve = wrap(resolve);
                    const { trans, values, limit, query } = request;
                    const nonInfinitLimit = limit === Infinity ? undefined : limit;
                    const { index, range } = query;
                    const store = trans.objectStore(tableName);
                    const source = index.isPrimaryKey ? store : store.index(index.name);
                    const idbKeyRange = makeIDBKeyRange(range);
                    if (limit === 0)
                        return resolve({ result: [] });
                    if (hasGetAll) {
                        const req = values ?
                            source.getAll(idbKeyRange, nonInfinitLimit) :
                            source.getAllKeys(idbKeyRange, nonInfinitLimit);
                        req.onsuccess = event => resolve({ result: event.target.result });
                        req.onerror = eventRejectHandler(reject);
                    }
                    else {
                        let count = 0;
                        const req = values || !('openKeyCursor' in source) ?
                            source.openCursor(idbKeyRange) :
                            source.openKeyCursor(idbKeyRange);
                        const result = [];
                        req.onsuccess = event => {
                            const cursor = req.result;
                            if (!cursor)
                                return resolve({ result });
                            result.push(values ? cursor.value : cursor.primaryKey);
                            if (++count === limit)
                                return resolve({ result });
                            cursor.continue();
                        };
                        req.onerror = eventRejectHandler(reject);
                    }
                });
            };
        }
        return {
            name: tableName,
            schema: tableSchema,
            mutate,
            getMany({ trans, keys }) {
                return new Promise((resolve, reject) => {
                    resolve = wrap(resolve);
                    const store = trans.objectStore(tableName);
                    const length = keys.length;
                    const result = new Array(length);
                    let keyCount = 0;
                    let callbackCount = 0;
                    let req;
                    const successHandler = event => {
                        const req = event.target;
                        if ((result[req._pos] = req.result) != null)
                            ;
                        if (++callbackCount === keyCount)
                            resolve(result);
                    };
                    const errorHandler = eventRejectHandler(reject);
                    for (let i = 0; i < length; ++i) {
                        const key = keys[i];
                        if (key != null) {
                            req = store.get(keys[i]);
                            req._pos = i;
                            req.onsuccess = successHandler;
                            req.onerror = errorHandler;
                            ++keyCount;
                        }
                    }
                    if (keyCount === 0)
                        resolve(result);
                });
            },
            get({ trans, key }) {
                return new Promise((resolve, reject) => {
                    resolve = wrap(resolve);
                    const store = trans.objectStore(tableName);
                    const req = store.get(key);
                    req.onsuccess = event => resolve(event.target.result);
                    req.onerror = eventRejectHandler(reject);
                });
            },
            query: query(hasGetAll),
            openCursor,
            count({ query, trans }) {
                const { index, range } = query;
                return new Promise((resolve, reject) => {
                    const store = trans.objectStore(tableName);
                    const source = index.isPrimaryKey ? store : store.index(index.name);
                    const idbKeyRange = makeIDBKeyRange(range);
                    const req = idbKeyRange ? source.count(idbKeyRange) : source.count();
                    req.onsuccess = wrap(ev => resolve(ev.target.result));
                    req.onerror = eventRejectHandler(reject);
                });
            }
        };
    }
    const { schema, hasGetAll } = extractSchema(db, tmpTrans);
    const tables = schema.tables.map(tableSchema => createDbCoreTable(tableSchema));
    const tableMap = {};
    tables.forEach(table => tableMap[table.name] = table);
    return {
        stack: "dbcore",
        transaction: db.transaction.bind(db),
        table(name) {
            const result = tableMap[name];
            if (!result)
                throw new Error(`Table '${name}' not found`);
            return tableMap[name];
        },
        MIN_KEY: -Infinity,
        MAX_KEY: getMaxKey(IdbKeyRange),
        schema
    };
}

function createMiddlewareStack(stackImpl, middlewares) {
    return middlewares.reduce((down, { create }) => ({ ...down, ...create(down) }), stackImpl);
}
function createMiddlewareStacks(middlewares, idbdb, { IDBKeyRange, indexedDB }, tmpTrans) {
    const dbcore = createMiddlewareStack(createDBCore(idbdb, IDBKeyRange, tmpTrans), middlewares.dbcore);
    return {
        dbcore
    };
}
function generateMiddlewareStacks({ _novip: db }, tmpTrans) {
    const idbdb = tmpTrans.db;
    const stacks = createMiddlewareStacks(db._middlewares, idbdb, db._deps, tmpTrans);
    db.core = stacks.dbcore;
    db.tables.forEach(table => {
        const tableName = table.name;
        if (db.core.schema.tables.some(tbl => tbl.name === tableName)) {
            table.core = db.core.table(tableName);
            if (db[tableName] instanceof db.Table) {
                db[tableName].core = table.core;
            }
        }
    });
}

function setApiOnPlace({ _novip: db }, objs, tableNames, dbschema) {
    tableNames.forEach(tableName => {
        const schema = dbschema[tableName];
        objs.forEach(obj => {
            const propDesc = getPropertyDescriptor(obj, tableName);
            if (!propDesc || ("value" in propDesc && propDesc.value === undefined)) {
                if (obj === db.Transaction.prototype || obj instanceof db.Transaction) {
                    setProp(obj, tableName, {
                        get() { return this.table(tableName); },
                        set(value) {
                            defineProperty(this, tableName, { value, writable: true, configurable: true, enumerable: true });
                        }
                    });
                }
                else {
                    obj[tableName] = new db.Table(tableName, schema);
                }
            }
        });
    });
}
function removeTablesApi({ _novip: db }, objs) {
    objs.forEach(obj => {
        for (let key in obj) {
            if (obj[key] instanceof db.Table)
                delete obj[key];
        }
    });
}
function lowerVersionFirst(a, b) {
    return a._cfg.version - b._cfg.version;
}
function runUpgraders(db, oldVersion, idbUpgradeTrans, reject) {
    const globalSchema = db._dbSchema;
    const trans = db._createTransaction('readwrite', db._storeNames, globalSchema);
    trans.create(idbUpgradeTrans);
    trans._completion.catch(reject);
    const rejectTransaction = trans._reject.bind(trans);
    const transless = PSD.transless || PSD;
    newScope(() => {
        PSD.trans = trans;
        PSD.transless = transless;
        if (oldVersion === 0) {
            keys(globalSchema).forEach(tableName => {
                createTable(idbUpgradeTrans, tableName, globalSchema[tableName].primKey, globalSchema[tableName].indexes);
            });
            generateMiddlewareStacks(db, idbUpgradeTrans);
            DexiePromise.follow(() => db.on.populate.fire(trans)).catch(rejectTransaction);
        }
        else
            updateTablesAndIndexes(db, oldVersion, trans, idbUpgradeTrans).catch(rejectTransaction);
    });
}
function updateTablesAndIndexes({ _novip: db }, oldVersion, trans, idbUpgradeTrans) {
    const queue = [];
    const versions = db._versions;
    let globalSchema = db._dbSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans);
    let anyContentUpgraderHasRun = false;
    const versToRun = versions.filter(v => v._cfg.version >= oldVersion);
    versToRun.forEach(version => {
        queue.push(() => {
            const oldSchema = globalSchema;
            const newSchema = version._cfg.dbschema;
            adjustToExistingIndexNames(db, oldSchema, idbUpgradeTrans);
            adjustToExistingIndexNames(db, newSchema, idbUpgradeTrans);
            globalSchema = db._dbSchema = newSchema;
            const diff = getSchemaDiff(oldSchema, newSchema);
            diff.add.forEach(tuple => {
                createTable(idbUpgradeTrans, tuple[0], tuple[1].primKey, tuple[1].indexes);
            });
            diff.change.forEach(change => {
                if (change.recreate) {
                    throw new exceptions.Upgrade("Not yet support for changing primary key");
                }
                else {
                    const store = idbUpgradeTrans.objectStore(change.name);
                    change.add.forEach(idx => addIndex(store, idx));
                    change.change.forEach(idx => {
                        store.deleteIndex(idx.name);
                        addIndex(store, idx);
                    });
                    change.del.forEach(idxName => store.deleteIndex(idxName));
                }
            });
            const contentUpgrade = version._cfg.contentUpgrade;
            if (contentUpgrade && version._cfg.version > oldVersion) {
                generateMiddlewareStacks(db, idbUpgradeTrans);
                trans._memoizedTables = {};
                anyContentUpgraderHasRun = true;
                let upgradeSchema = shallowClone(newSchema);
                diff.del.forEach(table => {
                    upgradeSchema[table] = oldSchema[table];
                });
                removeTablesApi(db, [db.Transaction.prototype]);
                setApiOnPlace(db, [db.Transaction.prototype], keys(upgradeSchema), upgradeSchema);
                trans.schema = upgradeSchema;
                const contentUpgradeIsAsync = isAsyncFunction(contentUpgrade);
                if (contentUpgradeIsAsync) {
                    incrementExpectedAwaits();
                }
                let returnValue;
                const promiseFollowed = DexiePromise.follow(() => {
                    returnValue = contentUpgrade(trans);
                    if (returnValue) {
                        if (contentUpgradeIsAsync) {
                            var decrementor = decrementExpectedAwaits.bind(null, null);
                            returnValue.then(decrementor, decrementor);
                        }
                    }
                });
                return (returnValue && typeof returnValue.then === 'function' ?
                    DexiePromise.resolve(returnValue) : promiseFollowed.then(() => returnValue));
            }
        });
        queue.push(idbtrans => {
            if (!anyContentUpgraderHasRun || !hasIEDeleteObjectStoreBug) {
                const newSchema = version._cfg.dbschema;
                deleteRemovedTables(newSchema, idbtrans);
            }
            removeTablesApi(db, [db.Transaction.prototype]);
            setApiOnPlace(db, [db.Transaction.prototype], db._storeNames, db._dbSchema);
            trans.schema = db._dbSchema;
        });
    });
    function runQueue() {
        return queue.length ? DexiePromise.resolve(queue.shift()(trans.idbtrans)).then(runQueue) :
            DexiePromise.resolve();
    }
    return runQueue().then(() => {
        createMissingTables(globalSchema, idbUpgradeTrans);
    });
}
function getSchemaDiff(oldSchema, newSchema) {
    const diff = {
        del: [],
        add: [],
        change: []
    };
    let table;
    for (table in oldSchema) {
        if (!newSchema[table])
            diff.del.push(table);
    }
    for (table in newSchema) {
        const oldDef = oldSchema[table], newDef = newSchema[table];
        if (!oldDef) {
            diff.add.push([table, newDef]);
        }
        else {
            const change = {
                name: table,
                def: newDef,
                recreate: false,
                del: [],
                add: [],
                change: []
            };
            if ((
            '' + (oldDef.primKey.keyPath || '')) !== ('' + (newDef.primKey.keyPath || '')) ||
                (oldDef.primKey.auto !== newDef.primKey.auto && !isIEOrEdge))
             {
                change.recreate = true;
                diff.change.push(change);
            }
            else {
                const oldIndexes = oldDef.idxByName;
                const newIndexes = newDef.idxByName;
                let idxName;
                for (idxName in oldIndexes) {
                    if (!newIndexes[idxName])
                        change.del.push(idxName);
                }
                for (idxName in newIndexes) {
                    const oldIdx = oldIndexes[idxName], newIdx = newIndexes[idxName];
                    if (!oldIdx)
                        change.add.push(newIdx);
                    else if (oldIdx.src !== newIdx.src)
                        change.change.push(newIdx);
                }
                if (change.del.length > 0 || change.add.length > 0 || change.change.length > 0) {
                    diff.change.push(change);
                }
            }
        }
    }
    return diff;
}
function createTable(idbtrans, tableName, primKey, indexes) {
    const store = idbtrans.db.createObjectStore(tableName, primKey.keyPath ?
        { keyPath: primKey.keyPath, autoIncrement: primKey.auto } :
        { autoIncrement: primKey.auto });
    indexes.forEach(idx => addIndex(store, idx));
    return store;
}
function createMissingTables(newSchema, idbtrans) {
    keys(newSchema).forEach(tableName => {
        if (!idbtrans.db.objectStoreNames.contains(tableName)) {
            createTable(idbtrans, tableName, newSchema[tableName].primKey, newSchema[tableName].indexes);
        }
    });
}
function deleteRemovedTables(newSchema, idbtrans) {
    [].slice.call(idbtrans.db.objectStoreNames).forEach(storeName => newSchema[storeName] == null && idbtrans.db.deleteObjectStore(storeName));
}
function addIndex(store, idx) {
    store.createIndex(idx.name, idx.keyPath, { unique: idx.unique, multiEntry: idx.multi });
}
function buildGlobalSchema(db, idbdb, tmpTrans) {
    const globalSchema = {};
    const dbStoreNames = slice(idbdb.objectStoreNames, 0);
    dbStoreNames.forEach(storeName => {
        const store = tmpTrans.objectStore(storeName);
        let keyPath = store.keyPath;
        const primKey = createIndexSpec(nameFromKeyPath(keyPath), keyPath || "", false, false, !!store.autoIncrement, keyPath && typeof keyPath !== "string", true);
        const indexes = [];
        for (let j = 0; j < store.indexNames.length; ++j) {
            const idbindex = store.index(store.indexNames[j]);
            keyPath = idbindex.keyPath;
            var index = createIndexSpec(idbindex.name, keyPath, !!idbindex.unique, !!idbindex.multiEntry, false, keyPath && typeof keyPath !== "string", false);
            indexes.push(index);
        }
        globalSchema[storeName] = createTableSchema(storeName, primKey, indexes);
    });
    return globalSchema;
}
function readGlobalSchema({ _novip: db }, idbdb, tmpTrans) {
    db.verno = idbdb.version / 10;
    const globalSchema = db._dbSchema = buildGlobalSchema(db, idbdb, tmpTrans);
    db._storeNames = slice(idbdb.objectStoreNames, 0);
    setApiOnPlace(db, [db._allTables], keys(globalSchema), globalSchema);
}
function verifyInstalledSchema(db, tmpTrans) {
    const installedSchema = buildGlobalSchema(db, db.idbdb, tmpTrans);
    const diff = getSchemaDiff(installedSchema, db._dbSchema);
    return !(diff.add.length || diff.change.some(ch => ch.add.length || ch.change.length));
}
function adjustToExistingIndexNames({ _novip: db }, schema, idbtrans) {
    const storeNames = idbtrans.db.objectStoreNames;
    for (let i = 0; i < storeNames.length; ++i) {
        const storeName = storeNames[i];
        const store = idbtrans.objectStore(storeName);
        db._hasGetAll = 'getAll' in store;
        for (let j = 0; j < store.indexNames.length; ++j) {
            const indexName = store.indexNames[j];
            const keyPath = store.index(indexName).keyPath;
            const dexieName = typeof keyPath === 'string' ? keyPath : "[" + slice(keyPath).join('+') + "]";
            if (schema[storeName]) {
                const indexSpec = schema[storeName].idxByName[dexieName];
                if (indexSpec) {
                    indexSpec.name = indexName;
                    delete schema[storeName].idxByName[dexieName];
                    schema[storeName].idxByName[indexName] = indexSpec;
                }
            }
        }
    }
    if (typeof navigator !== 'undefined' && /Safari/.test(navigator.userAgent) &&
        !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
        _global.WorkerGlobalScope && _global instanceof _global.WorkerGlobalScope &&
        [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604) {
        db._hasGetAll = false;
    }
}
function parseIndexSyntax(primKeyAndIndexes) {
    return primKeyAndIndexes.split(',').map((index, indexNum) => {
        index = index.trim();
        const name = index.replace(/([&*]|\+\+)/g, "");
        const keyPath = /^\[/.test(name) ? name.match(/^\[(.*)\]$/)[1].split('+') : name;
        return createIndexSpec(name, keyPath || null, /\&/.test(index), /\*/.test(index), /\+\+/.test(index), isArray(keyPath), indexNum === 0);
    });
}

class Version {
    _parseStoresSpec(stores, outSchema) {
        keys(stores).forEach(tableName => {
            if (stores[tableName] !== null) {
                var indexes = parseIndexSyntax(stores[tableName]);
                var primKey = indexes.shift();
                if (primKey.multi)
                    throw new exceptions.Schema("Primary key cannot be multi-valued");
                indexes.forEach(idx => {
                    if (idx.auto)
                        throw new exceptions.Schema("Only primary key can be marked as autoIncrement (++)");
                    if (!idx.keyPath)
                        throw new exceptions.Schema("Index must have a name and cannot be an empty string");
                });
                outSchema[tableName] = createTableSchema(tableName, primKey, indexes);
            }
        });
    }
    stores(stores) {
        const db = this.db;
        this._cfg.storesSource = this._cfg.storesSource ?
            extend(this._cfg.storesSource, stores) :
            stores;
        const versions = db._versions;
        const storesSpec = {};
        let dbschema = {};
        versions.forEach(version => {
            extend(storesSpec, version._cfg.storesSource);
            dbschema = (version._cfg.dbschema = {});
            version._parseStoresSpec(storesSpec, dbschema);
        });
        db._dbSchema = dbschema;
        removeTablesApi(db, [db._allTables, db, db.Transaction.prototype]);
        setApiOnPlace(db, [db._allTables, db, db.Transaction.prototype, this._cfg.tables], keys(dbschema), dbschema);
        db._storeNames = keys(dbschema);
        return this;
    }
    upgrade(upgradeFunction) {
        this._cfg.contentUpgrade = promisableChain(this._cfg.contentUpgrade || nop, upgradeFunction);
        return this;
    }
}

function createVersionConstructor(db) {
    return makeClassConstructor(Version.prototype, function Version(versionNumber) {
        this.db = db;
        this._cfg = {
            version: versionNumber,
            storesSource: null,
            dbschema: {},
            tables: {},
            contentUpgrade: null
        };
    });
}

function getDbNamesTable(indexedDB, IDBKeyRange) {
    let dbNamesDB = indexedDB["_dbNamesDB"];
    if (!dbNamesDB) {
        dbNamesDB = indexedDB["_dbNamesDB"] = new Dexie$1(DBNAMES_DB, {
            addons: [],
            indexedDB,
            IDBKeyRange,
        });
        dbNamesDB.version(1).stores({ dbnames: "name" });
    }
    return dbNamesDB.table("dbnames");
}
function hasDatabasesNative(indexedDB) {
    return indexedDB && typeof indexedDB.databases === "function";
}
function getDatabaseNames({ indexedDB, IDBKeyRange, }) {
    return hasDatabasesNative(indexedDB)
        ? Promise.resolve(indexedDB.databases()).then((infos) => infos
            .map((info) => info.name)
            .filter((name) => name !== DBNAMES_DB))
        : getDbNamesTable(indexedDB, IDBKeyRange).toCollection().primaryKeys();
}
function _onDatabaseCreated({ indexedDB, IDBKeyRange }, name) {
    !hasDatabasesNative(indexedDB) &&
        name !== DBNAMES_DB &&
        getDbNamesTable(indexedDB, IDBKeyRange).put({ name }).catch(nop);
}
function _onDatabaseDeleted({ indexedDB, IDBKeyRange }, name) {
    !hasDatabasesNative(indexedDB) &&
        name !== DBNAMES_DB &&
        getDbNamesTable(indexedDB, IDBKeyRange).delete(name).catch(nop);
}

function vip(fn) {
    return newScope(function () {
        PSD.letThrough = true;
        return fn();
    });
}

function idbReady() {
    var isSafari = !navigator.userAgentData &&
        /Safari\//.test(navigator.userAgent) &&
        !/Chrom(e|ium)\//.test(navigator.userAgent);
    if (!isSafari || !indexedDB.databases)
        return Promise.resolve();
    var intervalId;
    return new Promise(function (resolve) {
        var tryIdb = function () { return indexedDB.databases().finally(resolve); };
        intervalId = setInterval(tryIdb, 100);
        tryIdb();
    }).finally(function () { return clearInterval(intervalId); });
}

function dexieOpen(db) {
    const state = db._state;
    const { indexedDB } = db._deps;
    if (state.isBeingOpened || db.idbdb)
        return state.dbReadyPromise.then(() => state.dbOpenError ?
            rejection(state.dbOpenError) :
            db);
    debug && (state.openCanceller._stackHolder = getErrorWithStack());
    state.isBeingOpened = true;
    state.dbOpenError = null;
    state.openComplete = false;
    const openCanceller = state.openCanceller;
    function throwIfCancelled() {
        if (state.openCanceller !== openCanceller)
            throw new exceptions.DatabaseClosed('db.open() was cancelled');
    }
    let resolveDbReady = state.dbReadyResolve,
    upgradeTransaction = null, wasCreated = false;
    const tryOpenDB = () => new DexiePromise((resolve, reject) => {
        throwIfCancelled();
        if (!indexedDB)
            throw new exceptions.MissingAPI();
        const dbName = db.name;
        const req = state.autoSchema ?
            indexedDB.open(dbName) :
            indexedDB.open(dbName, Math.round(db.verno * 10));
        if (!req)
            throw new exceptions.MissingAPI();
        req.onerror = eventRejectHandler(reject);
        req.onblocked = wrap(db._fireOnBlocked);
        req.onupgradeneeded = wrap(e => {
            upgradeTransaction = req.transaction;
            if (state.autoSchema && !db._options.allowEmptyDB) {
                req.onerror = preventDefault;
                upgradeTransaction.abort();
                req.result.close();
                const delreq = indexedDB.deleteDatabase(dbName);
                delreq.onsuccess = delreq.onerror = wrap(() => {
                    reject(new exceptions.NoSuchDatabase(`Database ${dbName} doesnt exist`));
                });
            }
            else {
                upgradeTransaction.onerror = eventRejectHandler(reject);
                var oldVer = e.oldVersion > Math.pow(2, 62) ? 0 : e.oldVersion;
                wasCreated = oldVer < 1;
                db._novip.idbdb = req.result;
                runUpgraders(db, oldVer / 10, upgradeTransaction, reject);
            }
        }, reject);
        req.onsuccess = wrap(() => {
            upgradeTransaction = null;
            const idbdb = db._novip.idbdb = req.result;
            const objectStoreNames = slice(idbdb.objectStoreNames);
            if (objectStoreNames.length > 0)
                try {
                    const tmpTrans = idbdb.transaction(safariMultiStoreFix(objectStoreNames), 'readonly');
                    if (state.autoSchema)
                        readGlobalSchema(db, idbdb, tmpTrans);
                    else {
                        adjustToExistingIndexNames(db, db._dbSchema, tmpTrans);
                        if (!verifyInstalledSchema(db, tmpTrans)) {
                            console.warn(`Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Some queries may fail.`);
                        }
                    }
                    generateMiddlewareStacks(db, tmpTrans);
                }
                catch (e) {
                }
            connections.push(db);
            idbdb.onversionchange = wrap(ev => {
                state.vcFired = true;
                db.on("versionchange").fire(ev);
            });
            idbdb.onclose = wrap(ev => {
                db.on("close").fire(ev);
            });
            if (wasCreated)
                _onDatabaseCreated(db._deps, dbName);
            resolve();
        }, reject);
    }).catch(err => {
        if (err && err.name === 'UnknownError' && state.PR1398_maxLoop > 0) {
            state.PR1398_maxLoop--;
            console.warn('Dexie: Workaround for Chrome UnknownError on open()');
            return tryOpenDB();
        }
        else {
            return DexiePromise.reject(err);
        }
    });
    return DexiePromise.race([
        openCanceller,
        (typeof navigator === 'undefined' ? DexiePromise.resolve() : idbReady()).then(tryOpenDB)
    ]).then(() => {
        throwIfCancelled();
        state.onReadyBeingFired = [];
        return DexiePromise.resolve(vip(() => db.on.ready.fire(db.vip))).then(function fireRemainders() {
            if (state.onReadyBeingFired.length > 0) {
                let remainders = state.onReadyBeingFired.reduce(promisableChain, nop);
                state.onReadyBeingFired = [];
                return DexiePromise.resolve(vip(() => remainders(db.vip))).then(fireRemainders);
            }
        });
    }).finally(() => {
        state.onReadyBeingFired = null;
        state.isBeingOpened = false;
    }).then(() => {
        return db;
    }).catch(err => {
        state.dbOpenError = err;
        try {
            upgradeTransaction && upgradeTransaction.abort();
        }
        catch (_a) { }
        if (openCanceller === state.openCanceller) {
            db._close();
        }
        return rejection(err);
    }).finally(() => {
        state.openComplete = true;
        resolveDbReady();
    });
}

function awaitIterator(iterator) {
    var callNext = result => iterator.next(result), doThrow = error => iterator.throw(error), onSuccess = step(callNext), onError = step(doThrow);
    function step(getNext) {
        return (val) => {
            var next = getNext(val), value = next.value;
            return next.done ? value :
                (!value || typeof value.then !== 'function' ?
                    isArray(value) ? Promise.all(value).then(onSuccess, onError) : onSuccess(value) :
                    value.then(onSuccess, onError));
        };
    }
    return step(callNext)();
}

function extractTransactionArgs(mode, _tableArgs_, scopeFunc) {
    var i = arguments.length;
    if (i < 2)
        throw new exceptions.InvalidArgument("Too few arguments");
    var args = new Array(i - 1);
    while (--i)
        args[i - 1] = arguments[i];
    scopeFunc = args.pop();
    var tables = flatten(args);
    return [mode, tables, scopeFunc];
}
function enterTransactionScope(db, mode, storeNames, parentTransaction, scopeFunc) {
    return DexiePromise.resolve().then(() => {
        const transless = PSD.transless || PSD;
        const trans = db._createTransaction(mode, storeNames, db._dbSchema, parentTransaction);
        const zoneProps = {
            trans: trans,
            transless: transless
        };
        if (parentTransaction) {
            trans.idbtrans = parentTransaction.idbtrans;
        }
        else {
            try {
                trans.create();
                db._state.PR1398_maxLoop = 3;
            }
            catch (ex) {
                if (ex.name === errnames.InvalidState && db.isOpen() && --db._state.PR1398_maxLoop > 0) {
                    console.warn('Dexie: Need to reopen db');
                    db._close();
                    return db.open().then(() => enterTransactionScope(db, mode, storeNames, null, scopeFunc));
                }
                return rejection(ex);
            }
        }
        const scopeFuncIsAsync = isAsyncFunction(scopeFunc);
        if (scopeFuncIsAsync) {
            incrementExpectedAwaits();
        }
        let returnValue;
        const promiseFollowed = DexiePromise.follow(() => {
            returnValue = scopeFunc.call(trans, trans);
            if (returnValue) {
                if (scopeFuncIsAsync) {
                    var decrementor = decrementExpectedAwaits.bind(null, null);
                    returnValue.then(decrementor, decrementor);
                }
                else if (typeof returnValue.next === 'function' && typeof returnValue.throw === 'function') {
                    returnValue = awaitIterator(returnValue);
                }
            }
        }, zoneProps);
        return (returnValue && typeof returnValue.then === 'function' ?
            DexiePromise.resolve(returnValue).then(x => trans.active ?
                x
                : rejection(new exceptions.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn")))
            : promiseFollowed.then(() => returnValue)).then(x => {
            if (parentTransaction)
                trans._resolve();
            return trans._completion.then(() => x);
        }).catch(e => {
            trans._reject(e);
            return rejection(e);
        });
    });
}

function pad(a, value, count) {
    const result = isArray(a) ? a.slice() : [a];
    for (let i = 0; i < count; ++i)
        result.push(value);
    return result;
}
function createVirtualIndexMiddleware(down) {
    return {
        ...down,
        table(tableName) {
            const table = down.table(tableName);
            const { schema } = table;
            const indexLookup = {};
            const allVirtualIndexes = [];
            function addVirtualIndexes(keyPath, keyTail, lowLevelIndex) {
                const keyPathAlias = getKeyPathAlias(keyPath);
                const indexList = (indexLookup[keyPathAlias] = indexLookup[keyPathAlias] || []);
                const keyLength = keyPath == null ? 0 : typeof keyPath === 'string' ? 1 : keyPath.length;
                const isVirtual = keyTail > 0;
                const virtualIndex = {
                    ...lowLevelIndex,
                    isVirtual,
                    keyTail,
                    keyLength,
                    extractKey: getKeyExtractor(keyPath),
                    unique: !isVirtual && lowLevelIndex.unique
                };
                indexList.push(virtualIndex);
                if (!virtualIndex.isPrimaryKey) {
                    allVirtualIndexes.push(virtualIndex);
                }
                if (keyLength > 1) {
                    const virtualKeyPath = keyLength === 2 ?
                        keyPath[0] :
                        keyPath.slice(0, keyLength - 1);
                    addVirtualIndexes(virtualKeyPath, keyTail + 1, lowLevelIndex);
                }
                indexList.sort((a, b) => a.keyTail - b.keyTail);
                return virtualIndex;
            }
            const primaryKey = addVirtualIndexes(schema.primaryKey.keyPath, 0, schema.primaryKey);
            indexLookup[":id"] = [primaryKey];
            for (const index of schema.indexes) {
                addVirtualIndexes(index.keyPath, 0, index);
            }
            function findBestIndex(keyPath) {
                const result = indexLookup[getKeyPathAlias(keyPath)];
                return result && result[0];
            }
            function translateRange(range, keyTail) {
                return {
                    type: range.type === 1  ?
                        2  :
                        range.type,
                    lower: pad(range.lower, range.lowerOpen ? down.MAX_KEY : down.MIN_KEY, keyTail),
                    lowerOpen: true,
                    upper: pad(range.upper, range.upperOpen ? down.MIN_KEY : down.MAX_KEY, keyTail),
                    upperOpen: true
                };
            }
            function translateRequest(req) {
                const index = req.query.index;
                return index.isVirtual ? {
                    ...req,
                    query: {
                        index,
                        range: translateRange(req.query.range, index.keyTail)
                    }
                } : req;
            }
            const result = {
                ...table,
                schema: {
                    ...schema,
                    primaryKey,
                    indexes: allVirtualIndexes,
                    getIndexByKeyPath: findBestIndex
                },
                count(req) {
                    return table.count(translateRequest(req));
                },
                query(req) {
                    return table.query(translateRequest(req));
                },
                openCursor(req) {
                    const { keyTail, isVirtual, keyLength } = req.query.index;
                    if (!isVirtual)
                        return table.openCursor(req);
                    function createVirtualCursor(cursor) {
                        function _continue(key) {
                            key != null ?
                                cursor.continue(pad(key, req.reverse ? down.MAX_KEY : down.MIN_KEY, keyTail)) :
                                req.unique ?
                                    cursor.continue(cursor.key.slice(0, keyLength)
                                        .concat(req.reverse
                                        ? down.MIN_KEY
                                        : down.MAX_KEY, keyTail)) :
                                    cursor.continue();
                        }
                        const virtualCursor = Object.create(cursor, {
                            continue: { value: _continue },
                            continuePrimaryKey: {
                                value(key, primaryKey) {
                                    cursor.continuePrimaryKey(pad(key, down.MAX_KEY, keyTail), primaryKey);
                                }
                            },
                            primaryKey: {
                                get() {
                                    return cursor.primaryKey;
                                }
                            },
                            key: {
                                get() {
                                    const key = cursor.key;
                                    return keyLength === 1 ?
                                        key[0] :
                                        key.slice(0, keyLength);
                                }
                            },
                            value: {
                                get() {
                                    return cursor.value;
                                }
                            }
                        });
                        return virtualCursor;
                    }
                    return table.openCursor(translateRequest(req))
                        .then(cursor => cursor && createVirtualCursor(cursor));
                }
            };
            return result;
        }
    };
}
const virtualIndexMiddleware = {
    stack: "dbcore",
    name: "VirtualIndexMiddleware",
    level: 1,
    create: createVirtualIndexMiddleware
};

function getObjectDiff(a, b, rv, prfx) {
    rv = rv || {};
    prfx = prfx || '';
    keys(a).forEach((prop) => {
        if (!hasOwn(b, prop)) {
            rv[prfx + prop] = undefined;
        }
        else {
            var ap = a[prop], bp = b[prop];
            if (typeof ap === 'object' && typeof bp === 'object' && ap && bp) {
                const apTypeName = toStringTag(ap);
                const bpTypeName = toStringTag(bp);
                if (apTypeName !== bpTypeName) {
                    rv[prfx + prop] = b[prop];
                }
                else if (apTypeName === 'Object') {
                    getObjectDiff(ap, bp, rv, prfx + prop + '.');
                }
                else if (ap !== bp) {
                    rv[prfx + prop] = b[prop];
                }
            }
            else if (ap !== bp)
                rv[prfx + prop] = b[prop];
        }
    });
    keys(b).forEach((prop) => {
        if (!hasOwn(a, prop)) {
            rv[prfx + prop] = b[prop];
        }
    });
    return rv;
}

function getEffectiveKeys(primaryKey, req) {
    if (req.type === 'delete')
        return req.keys;
    return req.keys || req.values.map(primaryKey.extractKey);
}

const hooksMiddleware = {
    stack: "dbcore",
    name: "HooksMiddleware",
    level: 2,
    create: (downCore) => ({
        ...downCore,
        table(tableName) {
            const downTable = downCore.table(tableName);
            const { primaryKey } = downTable.schema;
            const tableMiddleware = {
                ...downTable,
                mutate(req) {
                    const dxTrans = PSD.trans;
                    const { deleting, creating, updating } = dxTrans.table(tableName).hook;
                    switch (req.type) {
                        case 'add':
                            if (creating.fire === nop)
                                break;
                            return dxTrans._promise('readwrite', () => addPutOrDelete(req), true);
                        case 'put':
                            if (creating.fire === nop && updating.fire === nop)
                                break;
                            return dxTrans._promise('readwrite', () => addPutOrDelete(req), true);
                        case 'delete':
                            if (deleting.fire === nop)
                                break;
                            return dxTrans._promise('readwrite', () => addPutOrDelete(req), true);
                        case 'deleteRange':
                            if (deleting.fire === nop)
                                break;
                            return dxTrans._promise('readwrite', () => deleteRange(req), true);
                    }
                    return downTable.mutate(req);
                    function addPutOrDelete(req) {
                        const dxTrans = PSD.trans;
                        const keys = req.keys || getEffectiveKeys(primaryKey, req);
                        if (!keys)
                            throw new Error("Keys missing");
                        req = req.type === 'add' || req.type === 'put' ?
                            { ...req, keys } :
                            { ...req };
                        if (req.type !== 'delete')
                            req.values = [...req.values];
                        if (req.keys)
                            req.keys = [...req.keys];
                        return getExistingValues(downTable, req, keys).then(existingValues => {
                            const contexts = keys.map((key, i) => {
                                const existingValue = existingValues[i];
                                const ctx = { onerror: null, onsuccess: null };
                                if (req.type === 'delete') {
                                    deleting.fire.call(ctx, key, existingValue, dxTrans);
                                }
                                else if (req.type === 'add' || existingValue === undefined) {
                                    const generatedPrimaryKey = creating.fire.call(ctx, key, req.values[i], dxTrans);
                                    if (key == null && generatedPrimaryKey != null) {
                                        key = generatedPrimaryKey;
                                        req.keys[i] = key;
                                        if (!primaryKey.outbound) {
                                            setByKeyPath(req.values[i], primaryKey.keyPath, key);
                                        }
                                    }
                                }
                                else {
                                    const objectDiff = getObjectDiff(existingValue, req.values[i]);
                                    const additionalChanges = updating.fire.call(ctx, objectDiff, key, existingValue, dxTrans);
                                    if (additionalChanges) {
                                        const requestedValue = req.values[i];
                                        Object.keys(additionalChanges).forEach(keyPath => {
                                            if (hasOwn(requestedValue, keyPath)) {
                                                requestedValue[keyPath] = additionalChanges[keyPath];
                                            }
                                            else {
                                                setByKeyPath(requestedValue, keyPath, additionalChanges[keyPath]);
                                            }
                                        });
                                    }
                                }
                                return ctx;
                            });
                            return downTable.mutate(req).then(({ failures, results, numFailures, lastResult }) => {
                                for (let i = 0; i < keys.length; ++i) {
                                    const primKey = results ? results[i] : keys[i];
                                    const ctx = contexts[i];
                                    if (primKey == null) {
                                        ctx.onerror && ctx.onerror(failures[i]);
                                    }
                                    else {
                                        ctx.onsuccess && ctx.onsuccess(req.type === 'put' && existingValues[i] ?
                                            req.values[i] :
                                            primKey
                                        );
                                    }
                                }
                                return { failures, results, numFailures, lastResult };
                            }).catch(error => {
                                contexts.forEach(ctx => ctx.onerror && ctx.onerror(error));
                                return Promise.reject(error);
                            });
                        });
                    }
                    function deleteRange(req) {
                        return deleteNextChunk(req.trans, req.range, 10000);
                    }
                    function deleteNextChunk(trans, range, limit) {
                        return downTable.query({ trans, values: false, query: { index: primaryKey, range }, limit })
                            .then(({ result }) => {
                            return addPutOrDelete({ type: 'delete', keys: result, trans }).then(res => {
                                if (res.numFailures > 0)
                                    return Promise.reject(res.failures[0]);
                                if (result.length < limit) {
                                    return { failures: [], numFailures: 0, lastResult: undefined };
                                }
                                else {
                                    return deleteNextChunk(trans, { ...range, lower: result[result.length - 1], lowerOpen: true }, limit);
                                }
                            });
                        });
                    }
                }
            };
            return tableMiddleware;
        },
    })
};
function getExistingValues(table, req, effectiveKeys) {
    return req.type === "add"
        ? Promise.resolve([])
        : table.getMany({ trans: req.trans, keys: effectiveKeys, cache: "immutable" });
}

function getFromTransactionCache(keys, cache, clone) {
    try {
        if (!cache)
            return null;
        if (cache.keys.length < keys.length)
            return null;
        const result = [];
        for (let i = 0, j = 0; i < cache.keys.length && j < keys.length; ++i) {
            if (cmp(cache.keys[i], keys[j]) !== 0)
                continue;
            result.push(clone ? deepClone(cache.values[i]) : cache.values[i]);
            ++j;
        }
        return result.length === keys.length ? result : null;
    }
    catch (_a) {
        return null;
    }
}
const cacheExistingValuesMiddleware = {
    stack: "dbcore",
    level: -1,
    create: (core) => {
        return {
            table: (tableName) => {
                const table = core.table(tableName);
                return {
                    ...table,
                    getMany: (req) => {
                        if (!req.cache) {
                            return table.getMany(req);
                        }
                        const cachedResult = getFromTransactionCache(req.keys, req.trans["_cache"], req.cache === "clone");
                        if (cachedResult) {
                            return DexiePromise.resolve(cachedResult);
                        }
                        return table.getMany(req).then((res) => {
                            req.trans["_cache"] = {
                                keys: req.keys,
                                values: req.cache === "clone" ? deepClone(res) : res,
                            };
                            return res;
                        });
                    },
                    mutate: (req) => {
                        if (req.type !== "add")
                            req.trans["_cache"] = null;
                        return table.mutate(req);
                    },
                };
            },
        };
    },
};

function isEmptyRange(node) {
    return !("from" in node);
}
const RangeSet = function (fromOrTree, to) {
    if (this) {
        extend(this, arguments.length ? { d: 1, from: fromOrTree, to: arguments.length > 1 ? to : fromOrTree } : { d: 0 });
    }
    else {
        const rv = new RangeSet();
        if (fromOrTree && ("d" in fromOrTree)) {
            extend(rv, fromOrTree);
        }
        return rv;
    }
};
props(RangeSet.prototype, {
    add(rangeSet) {
        mergeRanges(this, rangeSet);
        return this;
    },
    addKey(key) {
        addRange(this, key, key);
        return this;
    },
    addKeys(keys) {
        keys.forEach(key => addRange(this, key, key));
        return this;
    },
    [iteratorSymbol]() {
        return getRangeSetIterator(this);
    }
});
function addRange(target, from, to) {
    const diff = cmp(from, to);
    if (isNaN(diff))
        return;
    if (diff > 0)
        throw RangeError();
    if (isEmptyRange(target))
        return extend(target, { from, to, d: 1 });
    const left = target.l;
    const right = target.r;
    if (cmp(to, target.from) < 0) {
        left
            ? addRange(left, from, to)
            : (target.l = { from, to, d: 1, l: null, r: null });
        return rebalance(target);
    }
    if (cmp(from, target.to) > 0) {
        right
            ? addRange(right, from, to)
            : (target.r = { from, to, d: 1, l: null, r: null });
        return rebalance(target);
    }
    if (cmp(from, target.from) < 0) {
        target.from = from;
        target.l = null;
        target.d = right ? right.d + 1 : 1;
    }
    if (cmp(to, target.to) > 0) {
        target.to = to;
        target.r = null;
        target.d = target.l ? target.l.d + 1 : 1;
    }
    const rightWasCutOff = !target.r;
    if (left && !target.l) {
        mergeRanges(target, left);
    }
    if (right && rightWasCutOff) {
        mergeRanges(target, right);
    }
}
function mergeRanges(target, newSet) {
    function _addRangeSet(target, { from, to, l, r }) {
        addRange(target, from, to);
        if (l)
            _addRangeSet(target, l);
        if (r)
            _addRangeSet(target, r);
    }
    if (!isEmptyRange(newSet))
        _addRangeSet(target, newSet);
}
function rangesOverlap(rangeSet1, rangeSet2) {
    const i1 = getRangeSetIterator(rangeSet2);
    let nextResult1 = i1.next();
    if (nextResult1.done)
        return false;
    let a = nextResult1.value;
    const i2 = getRangeSetIterator(rangeSet1);
    let nextResult2 = i2.next(a.from);
    let b = nextResult2.value;
    while (!nextResult1.done && !nextResult2.done) {
        if (cmp(b.from, a.to) <= 0 && cmp(b.to, a.from) >= 0)
            return true;
        cmp(a.from, b.from) < 0
            ? (a = (nextResult1 = i1.next(b.from)).value)
            : (b = (nextResult2 = i2.next(a.from)).value);
    }
    return false;
}
function getRangeSetIterator(node) {
    let state = isEmptyRange(node) ? null : { s: 0, n: node };
    return {
        next(key) {
            const keyProvided = arguments.length > 0;
            while (state) {
                switch (state.s) {
                    case 0:
                        state.s = 1;
                        if (keyProvided) {
                            while (state.n.l && cmp(key, state.n.from) < 0)
                                state = { up: state, n: state.n.l, s: 1 };
                        }
                        else {
                            while (state.n.l)
                                state = { up: state, n: state.n.l, s: 1 };
                        }
                    case 1:
                        state.s = 2;
                        if (!keyProvided || cmp(key, state.n.to) <= 0)
                            return { value: state.n, done: false };
                    case 2:
                        if (state.n.r) {
                            state.s = 3;
                            state = { up: state, n: state.n.r, s: 0 };
                            continue;
                        }
                    case 3:
                        state = state.up;
                }
            }
            return { done: true };
        },
    };
}
function rebalance(target) {
    var _a, _b;
    const diff = (((_a = target.r) === null || _a === void 0 ? void 0 : _a.d) || 0) - (((_b = target.l) === null || _b === void 0 ? void 0 : _b.d) || 0);
    const r = diff > 1 ? "r" : diff < -1 ? "l" : "";
    if (r) {
        const l = r === "r" ? "l" : "r";
        const rootClone = { ...target };
        const oldRootRight = target[r];
        target.from = oldRootRight.from;
        target.to = oldRootRight.to;
        target[r] = oldRootRight[r];
        rootClone[r] = oldRootRight[l];
        target[l] = rootClone;
        rootClone.d = computeDepth(rootClone);
    }
    target.d = computeDepth(target);
}
function computeDepth({ r, l }) {
    return (r ? (l ? Math.max(r.d, l.d) : r.d) : l ? l.d : 0) + 1;
}

const observabilityMiddleware = {
    stack: "dbcore",
    level: 0,
    create: (core) => {
        const dbName = core.schema.name;
        const FULL_RANGE = new RangeSet(core.MIN_KEY, core.MAX_KEY);
        return {
            ...core,
            table: (tableName) => {
                const table = core.table(tableName);
                const { schema } = table;
                const { primaryKey } = schema;
                const { extractKey, outbound } = primaryKey;
                const tableClone = {
                    ...table,
                    mutate: (req) => {
                        const trans = req.trans;
                        const mutatedParts = trans.mutatedParts || (trans.mutatedParts = {});
                        const getRangeSet = (indexName) => {
                            const part = `idb://${dbName}/${tableName}/${indexName}`;
                            return (mutatedParts[part] ||
                                (mutatedParts[part] = new RangeSet()));
                        };
                        const pkRangeSet = getRangeSet("");
                        const delsRangeSet = getRangeSet(":dels");
                        const { type } = req;
                        let [keys, newObjs] = req.type === "deleteRange"
                            ? [req.range]
                            : req.type === "delete"
                                ? [req.keys]
                                : req.values.length < 50
                                    ? [[], req.values]
                                    : [];
                        const oldCache = req.trans["_cache"];
                        return table.mutate(req).then((res) => {
                            if (isArray(keys)) {
                                if (type !== "delete")
                                    keys = res.results;
                                pkRangeSet.addKeys(keys);
                                const oldObjs = getFromTransactionCache(keys, oldCache);
                                if (!oldObjs && type !== "add") {
                                    delsRangeSet.addKeys(keys);
                                }
                                if (oldObjs || newObjs) {
                                    trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs);
                                }
                            }
                            else if (keys) {
                                const range = { from: keys.lower, to: keys.upper };
                                delsRangeSet.add(range);
                                pkRangeSet.add(range);
                            }
                            else {
                                pkRangeSet.add(FULL_RANGE);
                                delsRangeSet.add(FULL_RANGE);
                                schema.indexes.forEach(idx => getRangeSet(idx.name).add(FULL_RANGE));
                            }
                            return res;
                        });
                    },
                };
                const getRange = ({ query: { index, range }, }) => {
                    var _a, _b;
                    return [
                        index,
                        new RangeSet((_a = range.lower) !== null && _a !== void 0 ? _a : core.MIN_KEY, (_b = range.upper) !== null && _b !== void 0 ? _b : core.MAX_KEY),
                    ];
                };
                const readSubscribers = {
                    get: (req) => [primaryKey, new RangeSet(req.key)],
                    getMany: (req) => [primaryKey, new RangeSet().addKeys(req.keys)],
                    count: getRange,
                    query: getRange,
                    openCursor: getRange,
                };
                keys(readSubscribers).forEach(method => {
                    tableClone[method] = function (req) {
                        const { subscr } = PSD;
                        if (subscr) {
                            const getRangeSet = (indexName) => {
                                const part = `idb://${dbName}/${tableName}/${indexName}`;
                                return (subscr[part] ||
                                    (subscr[part] = new RangeSet()));
                            };
                            const pkRangeSet = getRangeSet("");
                            const delsRangeSet = getRangeSet(":dels");
                            const [queriedIndex, queriedRanges] = readSubscribers[method](req);
                            getRangeSet(queriedIndex.name || "").add(queriedRanges);
                            if (!queriedIndex.isPrimaryKey) {
                                if (method === "count") {
                                    delsRangeSet.add(FULL_RANGE);
                                }
                                else {
                                    const keysPromise = method === "query" &&
                                        outbound &&
                                        req.values &&
                                        table.query({
                                            ...req,
                                            values: false,
                                        });
                                    return table[method].apply(this, arguments).then((res) => {
                                        if (method === "query") {
                                            if (outbound && req.values) {
                                                return keysPromise.then(({ result: resultingKeys }) => {
                                                    pkRangeSet.addKeys(resultingKeys);
                                                    return res;
                                                });
                                            }
                                            const pKeys = req.values
                                                ? res.result.map(extractKey)
                                                : res.result;
                                            if (req.values) {
                                                pkRangeSet.addKeys(pKeys);
                                            }
                                            else {
                                                delsRangeSet.addKeys(pKeys);
                                            }
                                        }
                                        else if (method === "openCursor") {
                                            const cursor = res;
                                            const wantValues = req.values;
                                            return (cursor &&
                                                Object.create(cursor, {
                                                    key: {
                                                        get() {
                                                            delsRangeSet.addKey(cursor.primaryKey);
                                                            return cursor.key;
                                                        },
                                                    },
                                                    primaryKey: {
                                                        get() {
                                                            const pkey = cursor.primaryKey;
                                                            delsRangeSet.addKey(pkey);
                                                            return pkey;
                                                        },
                                                    },
                                                    value: {
                                                        get() {
                                                            wantValues && pkRangeSet.addKey(cursor.primaryKey);
                                                            return cursor.value;
                                                        },
                                                    },
                                                }));
                                        }
                                        return res;
                                    });
                                }
                            }
                        }
                        return table[method].apply(this, arguments);
                    };
                });
                return tableClone;
            },
        };
    },
};
function trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs) {
    function addAffectedIndex(ix) {
        const rangeSet = getRangeSet(ix.name || "");
        function extractKey(obj) {
            return obj != null ? ix.extractKey(obj) : null;
        }
        const addKeyOrKeys = (key) => ix.multiEntry && isArray(key)
            ? key.forEach(key => rangeSet.addKey(key))
            : rangeSet.addKey(key);
        (oldObjs || newObjs).forEach((_, i) => {
            const oldKey = oldObjs && extractKey(oldObjs[i]);
            const newKey = newObjs && extractKey(newObjs[i]);
            if (cmp(oldKey, newKey) !== 0) {
                if (oldKey != null)
                    addKeyOrKeys(oldKey);
                if (newKey != null)
                    addKeyOrKeys(newKey);
            }
        });
    }
    schema.indexes.forEach(addAffectedIndex);
}

class Dexie$1 {
    constructor(name, options) {
        this._middlewares = {};
        this.verno = 0;
        const deps = Dexie$1.dependencies;
        this._options = options = {
            addons: Dexie$1.addons,
            autoOpen: true,
            indexedDB: deps.indexedDB,
            IDBKeyRange: deps.IDBKeyRange,
            ...options
        };
        this._deps = {
            indexedDB: options.indexedDB,
            IDBKeyRange: options.IDBKeyRange
        };
        const { addons, } = options;
        this._dbSchema = {};
        this._versions = [];
        this._storeNames = [];
        this._allTables = {};
        this.idbdb = null;
        this._novip = this;
        const state = {
            dbOpenError: null,
            isBeingOpened: false,
            onReadyBeingFired: null,
            openComplete: false,
            dbReadyResolve: nop,
            dbReadyPromise: null,
            cancelOpen: nop,
            openCanceller: null,
            autoSchema: true,
            PR1398_maxLoop: 3
        };
        state.dbReadyPromise = new DexiePromise(resolve => {
            state.dbReadyResolve = resolve;
        });
        state.openCanceller = new DexiePromise((_, reject) => {
            state.cancelOpen = reject;
        });
        this._state = state;
        this.name = name;
        this.on = Events(this, "populate", "blocked", "versionchange", "close", { ready: [promisableChain, nop] });
        this.on.ready.subscribe = override(this.on.ready.subscribe, subscribe => {
            return (subscriber, bSticky) => {
                Dexie$1.vip(() => {
                    const state = this._state;
                    if (state.openComplete) {
                        if (!state.dbOpenError)
                            DexiePromise.resolve().then(subscriber);
                        if (bSticky)
                            subscribe(subscriber);
                    }
                    else if (state.onReadyBeingFired) {
                        state.onReadyBeingFired.push(subscriber);
                        if (bSticky)
                            subscribe(subscriber);
                    }
                    else {
                        subscribe(subscriber);
                        const db = this;
                        if (!bSticky)
                            subscribe(function unsubscribe() {
                                db.on.ready.unsubscribe(subscriber);
                                db.on.ready.unsubscribe(unsubscribe);
                            });
                    }
                });
            };
        });
        this.Collection = createCollectionConstructor(this);
        this.Table = createTableConstructor(this);
        this.Transaction = createTransactionConstructor(this);
        this.Version = createVersionConstructor(this);
        this.WhereClause = createWhereClauseConstructor(this);
        this.on("versionchange", ev => {
            if (ev.newVersion > 0)
                console.warn(`Another connection wants to upgrade database '${this.name}'. Closing db now to resume the upgrade.`);
            else
                console.warn(`Another connection wants to delete database '${this.name}'. Closing db now to resume the delete request.`);
            this.close();
        });
        this.on("blocked", ev => {
            if (!ev.newVersion || ev.newVersion < ev.oldVersion)
                console.warn(`Dexie.delete('${this.name}') was blocked`);
            else
                console.warn(`Upgrade '${this.name}' blocked by other connection holding version ${ev.oldVersion / 10}`);
        });
        this._maxKey = getMaxKey(options.IDBKeyRange);
        this._createTransaction = (mode, storeNames, dbschema, parentTransaction) => new this.Transaction(mode, storeNames, dbschema, this._options.chromeTransactionDurability, parentTransaction);
        this._fireOnBlocked = ev => {
            this.on("blocked").fire(ev);
            connections
                .filter(c => c.name === this.name && c !== this && !c._state.vcFired)
                .map(c => c.on("versionchange").fire(ev));
        };
        this.use(virtualIndexMiddleware);
        this.use(hooksMiddleware);
        this.use(observabilityMiddleware);
        this.use(cacheExistingValuesMiddleware);
        this.vip = Object.create(this, { _vip: { value: true } });
        addons.forEach(addon => addon(this));
    }
    version(versionNumber) {
        if (isNaN(versionNumber) || versionNumber < 0.1)
            throw new exceptions.Type(`Given version is not a positive number`);
        versionNumber = Math.round(versionNumber * 10) / 10;
        if (this.idbdb || this._state.isBeingOpened)
            throw new exceptions.Schema("Cannot add version when database is open");
        this.verno = Math.max(this.verno, versionNumber);
        const versions = this._versions;
        var versionInstance = versions.filter(v => v._cfg.version === versionNumber)[0];
        if (versionInstance)
            return versionInstance;
        versionInstance = new this.Version(versionNumber);
        versions.push(versionInstance);
        versions.sort(lowerVersionFirst);
        versionInstance.stores({});
        this._state.autoSchema = false;
        return versionInstance;
    }
    _whenReady(fn) {
        return (this.idbdb && (this._state.openComplete || PSD.letThrough || this._vip)) ? fn() : new DexiePromise((resolve, reject) => {
            if (this._state.openComplete) {
                return reject(new exceptions.DatabaseClosed(this._state.dbOpenError));
            }
            if (!this._state.isBeingOpened) {
                if (!this._options.autoOpen) {
                    reject(new exceptions.DatabaseClosed());
                    return;
                }
                this.open().catch(nop);
            }
            this._state.dbReadyPromise.then(resolve, reject);
        }).then(fn);
    }
    use({ stack, create, level, name }) {
        if (name)
            this.unuse({ stack, name });
        const middlewares = this._middlewares[stack] || (this._middlewares[stack] = []);
        middlewares.push({ stack, create, level: level == null ? 10 : level, name });
        middlewares.sort((a, b) => a.level - b.level);
        return this;
    }
    unuse({ stack, name, create }) {
        if (stack && this._middlewares[stack]) {
            this._middlewares[stack] = this._middlewares[stack].filter(mw => create ? mw.create !== create :
                name ? mw.name !== name :
                    false);
        }
        return this;
    }
    open() {
        return dexieOpen(this);
    }
    _close() {
        const state = this._state;
        const idx = connections.indexOf(this);
        if (idx >= 0)
            connections.splice(idx, 1);
        if (this.idbdb) {
            try {
                this.idbdb.close();
            }
            catch (e) { }
            this._novip.idbdb = null;
        }
        state.dbReadyPromise = new DexiePromise(resolve => {
            state.dbReadyResolve = resolve;
        });
        state.openCanceller = new DexiePromise((_, reject) => {
            state.cancelOpen = reject;
        });
    }
    close() {
        this._close();
        const state = this._state;
        this._options.autoOpen = false;
        state.dbOpenError = new exceptions.DatabaseClosed();
        if (state.isBeingOpened)
            state.cancelOpen(state.dbOpenError);
    }
    delete() {
        const hasArguments = arguments.length > 0;
        const state = this._state;
        return new DexiePromise((resolve, reject) => {
            const doDelete = () => {
                this.close();
                var req = this._deps.indexedDB.deleteDatabase(this.name);
                req.onsuccess = wrap(() => {
                    _onDatabaseDeleted(this._deps, this.name);
                    resolve();
                });
                req.onerror = eventRejectHandler(reject);
                req.onblocked = this._fireOnBlocked;
            };
            if (hasArguments)
                throw new exceptions.InvalidArgument("Arguments not allowed in db.delete()");
            if (state.isBeingOpened) {
                state.dbReadyPromise.then(doDelete);
            }
            else {
                doDelete();
            }
        });
    }
    backendDB() {
        return this.idbdb;
    }
    isOpen() {
        return this.idbdb !== null;
    }
    hasBeenClosed() {
        const dbOpenError = this._state.dbOpenError;
        return dbOpenError && (dbOpenError.name === 'DatabaseClosed');
    }
    hasFailed() {
        return this._state.dbOpenError !== null;
    }
    dynamicallyOpened() {
        return this._state.autoSchema;
    }
    get tables() {
        return keys(this._allTables).map(name => this._allTables[name]);
    }
    transaction() {
        const args = extractTransactionArgs.apply(this, arguments);
        return this._transaction.apply(this, args);
    }
    _transaction(mode, tables, scopeFunc) {
        let parentTransaction = PSD.trans;
        if (!parentTransaction || parentTransaction.db !== this || mode.indexOf('!') !== -1)
            parentTransaction = null;
        const onlyIfCompatible = mode.indexOf('?') !== -1;
        mode = mode.replace('!', '').replace('?', '');
        let idbMode, storeNames;
        try {
            storeNames = tables.map(table => {
                var storeName = table instanceof this.Table ? table.name : table;
                if (typeof storeName !== 'string')
                    throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");
                return storeName;
            });
            if (mode == "r" || mode === READONLY)
                idbMode = READONLY;
            else if (mode == "rw" || mode == READWRITE)
                idbMode = READWRITE;
            else
                throw new exceptions.InvalidArgument("Invalid transaction mode: " + mode);
            if (parentTransaction) {
                if (parentTransaction.mode === READONLY && idbMode === READWRITE) {
                    if (onlyIfCompatible) {
                        parentTransaction = null;
                    }
                    else
                        throw new exceptions.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");
                }
                if (parentTransaction) {
                    storeNames.forEach(storeName => {
                        if (parentTransaction && parentTransaction.storeNames.indexOf(storeName) === -1) {
                            if (onlyIfCompatible) {
                                parentTransaction = null;
                            }
                            else
                                throw new exceptions.SubTransaction("Table " + storeName +
                                    " not included in parent transaction.");
                        }
                    });
                }
                if (onlyIfCompatible && parentTransaction && !parentTransaction.active) {
                    parentTransaction = null;
                }
            }
        }
        catch (e) {
            return parentTransaction ?
                parentTransaction._promise(null, (_, reject) => { reject(e); }) :
                rejection(e);
        }
        const enterTransaction = enterTransactionScope.bind(null, this, idbMode, storeNames, parentTransaction, scopeFunc);
        return (parentTransaction ?
            parentTransaction._promise(idbMode, enterTransaction, "lock") :
            PSD.trans ?
                usePSD(PSD.transless, () => this._whenReady(enterTransaction)) :
                this._whenReady(enterTransaction));
    }
    table(tableName) {
        if (!hasOwn(this._allTables, tableName)) {
            throw new exceptions.InvalidTable(`Table ${tableName} does not exist`);
        }
        return this._allTables[tableName];
    }
}

const symbolObservable = typeof Symbol !== "undefined" && "observable" in Symbol
    ? Symbol.observable
    : "@@observable";
class Observable {
    constructor(subscribe) {
        this._subscribe = subscribe;
    }
    subscribe(x, error, complete) {
        return this._subscribe(!x || typeof x === "function" ? { next: x, error, complete } : x);
    }
    [symbolObservable]() {
        return this;
    }
}

function extendObservabilitySet(target, newSet) {
    keys(newSet).forEach(part => {
        const rangeSet = target[part] || (target[part] = new RangeSet());
        mergeRanges(rangeSet, newSet[part]);
    });
    return target;
}

function liveQuery(querier) {
    let hasValue = false;
    let currentValue = undefined;
    const observable = new Observable((observer) => {
        const scopeFuncIsAsync = isAsyncFunction(querier);
        function execute(subscr) {
            if (scopeFuncIsAsync) {
                incrementExpectedAwaits();
            }
            const exec = () => newScope(querier, { subscr, trans: null });
            const rv = PSD.trans
                ?
                    usePSD(PSD.transless, exec)
                : exec();
            if (scopeFuncIsAsync) {
                rv.then(decrementExpectedAwaits, decrementExpectedAwaits);
            }
            return rv;
        }
        let closed = false;
        let accumMuts = {};
        let currentObs = {};
        const subscription = {
            get closed() {
                return closed;
            },
            unsubscribe: () => {
                closed = true;
                globalEvents.storagemutated.unsubscribe(mutationListener);
            },
        };
        observer.start && observer.start(subscription);
        let querying = false, startedListening = false;
        function shouldNotify() {
            return keys(currentObs).some((key) => accumMuts[key] && rangesOverlap(accumMuts[key], currentObs[key]));
        }
        const mutationListener = (parts) => {
            extendObservabilitySet(accumMuts, parts);
            if (shouldNotify()) {
                doQuery();
            }
        };
        const doQuery = () => {
            if (querying || closed)
                return;
            accumMuts = {};
            const subscr = {};
            const ret = execute(subscr);
            if (!startedListening) {
                globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, mutationListener);
                startedListening = true;
            }
            querying = true;
            Promise.resolve(ret).then((result) => {
                hasValue = true;
                currentValue = result;
                querying = false;
                if (closed)
                    return;
                if (shouldNotify()) {
                    doQuery();
                }
                else {
                    accumMuts = {};
                    currentObs = subscr;
                    observer.next && observer.next(result);
                }
            }, (err) => {
                querying = false;
                hasValue = false;
                observer.error && observer.error(err);
                subscription.unsubscribe();
            });
        };
        doQuery();
        return subscription;
    });
    observable.hasValue = () => hasValue;
    observable.getValue = () => currentValue;
    return observable;
}

let domDeps;
try {
    domDeps = {
        indexedDB: _global.indexedDB || _global.mozIndexedDB || _global.webkitIndexedDB || _global.msIndexedDB,
        IDBKeyRange: _global.IDBKeyRange || _global.webkitIDBKeyRange
    };
}
catch (e) {
    domDeps = { indexedDB: null, IDBKeyRange: null };
}

const Dexie = Dexie$1;
props(Dexie, {
    ...fullNameExceptions,
    delete(databaseName) {
        const db = new Dexie(databaseName, { addons: [] });
        return db.delete();
    },
    exists(name) {
        return new Dexie(name, { addons: [] }).open().then(db => {
            db.close();
            return true;
        }).catch('NoSuchDatabaseError', () => false);
    },
    getDatabaseNames(cb) {
        try {
            return getDatabaseNames(Dexie.dependencies).then(cb);
        }
        catch (_a) {
            return rejection(new exceptions.MissingAPI());
        }
    },
    defineClass() {
        function Class(content) {
            extend(this, content);
        }
        return Class;
    },
    ignoreTransaction(scopeFunc) {
        return PSD.trans ?
            usePSD(PSD.transless, scopeFunc) :
            scopeFunc();
    },
    vip,
    async: function (generatorFn) {
        return function () {
            try {
                var rv = awaitIterator(generatorFn.apply(this, arguments));
                if (!rv || typeof rv.then !== 'function')
                    return DexiePromise.resolve(rv);
                return rv;
            }
            catch (e) {
                return rejection(e);
            }
        };
    },
    spawn: function (generatorFn, args, thiz) {
        try {
            var rv = awaitIterator(generatorFn.apply(thiz, args || []));
            if (!rv || typeof rv.then !== 'function')
                return DexiePromise.resolve(rv);
            return rv;
        }
        catch (e) {
            return rejection(e);
        }
    },
    currentTransaction: {
        get: () => PSD.trans || null
    },
    waitFor: function (promiseOrFunction, optionalTimeout) {
        const promise = DexiePromise.resolve(typeof promiseOrFunction === 'function' ?
            Dexie.ignoreTransaction(promiseOrFunction) :
            promiseOrFunction)
            .timeout(optionalTimeout || 60000);
        return PSD.trans ?
            PSD.trans.waitFor(promise) :
            promise;
    },
    Promise: DexiePromise,
    debug: {
        get: () => debug,
        set: value => {
            setDebug(value, value === 'dexie' ? () => true : dexieStackFrameFilter);
        }
    },
    derive: derive,
    extend: extend,
    props: props,
    override: override,
    Events: Events,
    on: globalEvents,
    liveQuery,
    extendObservabilitySet,
    getByKeyPath: getByKeyPath,
    setByKeyPath: setByKeyPath,
    delByKeyPath: delByKeyPath,
    shallowClone: shallowClone,
    deepClone: deepClone,
    getObjectDiff: getObjectDiff,
    cmp,
    asap: asap$1,
    minKey: minKey,
    addons: [],
    connections: connections,
    errnames: errnames,
    dependencies: domDeps,
    semVer: DEXIE_VERSION,
    version: DEXIE_VERSION.split('.')
        .map(n => parseInt(n))
        .reduce((p, c, i) => p + (c / Math.pow(10, i * 2))),
});
Dexie.maxKey = getMaxKey(Dexie.dependencies.IDBKeyRange);

if (typeof dispatchEvent !== 'undefined' && typeof addEventListener !== 'undefined') {
    globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, updatedParts => {
        if (!propagatingLocally) {
            let event;
            if (isIEOrEdge) {
                event = document.createEvent('CustomEvent');
                event.initCustomEvent(STORAGE_MUTATED_DOM_EVENT_NAME, true, true, updatedParts);
            }
            else {
                event = new CustomEvent(STORAGE_MUTATED_DOM_EVENT_NAME, {
                    detail: updatedParts
                });
            }
            propagatingLocally = true;
            dispatchEvent(event);
            propagatingLocally = false;
        }
    });
    addEventListener(STORAGE_MUTATED_DOM_EVENT_NAME, ({ detail }) => {
        if (!propagatingLocally) {
            propagateLocally(detail);
        }
    });
}
function propagateLocally(updateParts) {
    let wasMe = propagatingLocally;
    try {
        propagatingLocally = true;
        globalEvents.storagemutated.fire(updateParts);
    }
    finally {
        propagatingLocally = wasMe;
    }
}
let propagatingLocally = false;

if (typeof BroadcastChannel !== 'undefined') {
    const bc = new BroadcastChannel(STORAGE_MUTATED_DOM_EVENT_NAME);
    if (typeof bc.unref === 'function') {
        bc.unref();
    }
    globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, (changedParts) => {
        if (!propagatingLocally) {
            bc.postMessage(changedParts);
        }
    });
    bc.onmessage = (ev) => {
        if (ev.data)
            propagateLocally(ev.data);
    };
}
else if (typeof self !== 'undefined' && typeof navigator !== 'undefined') {
    globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, (changedParts) => {
        try {
            if (!propagatingLocally) {
                if (typeof localStorage !== 'undefined') {
                    localStorage.setItem(STORAGE_MUTATED_DOM_EVENT_NAME, JSON.stringify({
                        trig: Math.random(),
                        changedParts,
                    }));
                }
                if (typeof self['clients'] === 'object') {
                    [...self['clients'].matchAll({ includeUncontrolled: true })].forEach((client) => client.postMessage({
                        type: STORAGE_MUTATED_DOM_EVENT_NAME,
                        changedParts,
                    }));
                }
            }
        }
        catch (_a) { }
    });
    if (typeof addEventListener !== 'undefined') {
        addEventListener('storage', (ev) => {
            if (ev.key === STORAGE_MUTATED_DOM_EVENT_NAME) {
                const data = JSON.parse(ev.newValue);
                if (data)
                    propagateLocally(data.changedParts);
            }
        });
    }
    const swContainer = self.document && navigator.serviceWorker;
    if (swContainer) {
        swContainer.addEventListener('message', propagateMessageLocally);
    }
}
function propagateMessageLocally({ data }) {
    if (data && data.type === STORAGE_MUTATED_DOM_EVENT_NAME) {
        propagateLocally(data.changedParts);
    }
}

DexiePromise.rejectionMapper = mapError;
setDebug(debug, dexieStackFrameFilter);


//# sourceMappingURL=dexie.mjs.map


/***/ }),

/***/ "../woo-point-of-sale/node_modules/goober/dist/goober.modern.js":
/*!**********************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/goober/dist/goober.modern.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   css: () => (/* binding */ u),
/* harmony export */   extractCss: () => (/* binding */ r),
/* harmony export */   glob: () => (/* binding */ b),
/* harmony export */   keyframes: () => (/* binding */ h),
/* harmony export */   setup: () => (/* binding */ m),
/* harmony export */   styled: () => (/* binding */ j)
/* harmony export */ });
let e={data:""},t=t=>"object"==typeof window?((t?t.querySelector("#_goober"):window._goober)||Object.assign((t||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:t||e,r=e=>{let r=t(e),l=r.data;return r.data="",l},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,a=/\/\*[^]*?\*\/|  +/g,n=/\n+/g,o=(e,t)=>{let r="",l="",a="";for(let n in e){let c=e[n];"@"==n[0]?"i"==n[1]?r=n+" "+c+";":l+="f"==n[1]?o(c,n):n+"{"+o(c,"k"==n[1]?"":t)+"}":"object"==typeof c?l+=o(c,t?t.replace(/([^,])+/g,e=>n.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):n):null!=c&&(n=/^--/.test(n)?n:n.replace(/[A-Z]/g,"-$&").toLowerCase(),a+=o.p?o.p(n,c):n+":"+c+";")}return r+(t&&a?t+"{"+a+"}":a)+l},c={},s=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+s(e[r]);return t}return e},i=(e,t,r,i,p)=>{let u=s(e),d=c[u]||(c[u]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(u));if(!c[d]){let t=u!==e?e:(e=>{let t,r,o=[{}];for(;t=l.exec(e.replace(a,""));)t[4]?o.shift():t[3]?(r=t[3].replace(n," ").trim(),o.unshift(o[0][r]=o[0][r]||{})):o[0][t[1]]=t[2].replace(n," ").trim();return o[0]})(e);c[d]=o(p?{["@keyframes "+d]:t}:t,r?"":"."+d)}let f=r&&c.g?c.g:null;return r&&(c.g=c[d]),((e,t,r,l)=>{l?t.data=t.data.replace(l,e):-1===t.data.indexOf(e)&&(t.data=r?e+t.data:t.data+e)})(c[d],t,i,f),d},p=(e,t,r)=>e.reduce((e,l,a)=>{let n=t[a];if(n&&n.call){let e=n(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;n=t?"."+t:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==n?"":n)},"");function u(e){let r=this||{},l=e.call?e(r.p):e;return i(l.unshift?l.raw?p(l,[].slice.call(arguments,1),r.p):l.reduce((e,t)=>Object.assign(e,t&&t.call?t(r.p):t),{}):l,t(r.target),r.g,r.o,r.k)}let d,f,g,b=u.bind({g:1}),h=u.bind({k:1});function m(e,t,r,l){o.p=t,d=e,f=r,g=l}function j(e,t){let r=this||{};return function(){let l=arguments;function a(n,o){let c=Object.assign({},n),s=c.className||a.className;r.p=Object.assign({theme:f&&f()},c),r.o=/ *go\d+/.test(s),c.className=u.apply(r,l)+(s?" "+s:""),t&&(c.ref=o);let i=e;return e[0]&&(i=c.as||e,delete c.as),g&&i[0]&&g(c),d(i,c)}return t?t(a):a}}


/***/ }),

/***/ "../woo-point-of-sale/node_modules/react-hot-toast/dist/index.mjs":
/*!************************************************************************!*\
  !*** ../woo-point-of-sale/node_modules/react-hot-toast/dist/index.mjs ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckmarkIcon: () => (/* binding */ _),
/* harmony export */   ErrorIcon: () => (/* binding */ k),
/* harmony export */   LoaderIcon: () => (/* binding */ V),
/* harmony export */   ToastBar: () => (/* binding */ C),
/* harmony export */   ToastIcon: () => (/* binding */ M),
/* harmony export */   Toaster: () => (/* binding */ Oe),
/* harmony export */   "default": () => (/* binding */ Vt),
/* harmony export */   resolveValue: () => (/* binding */ f),
/* harmony export */   toast: () => (/* binding */ c),
/* harmony export */   useToaster: () => (/* binding */ O),
/* harmony export */   useToasterStore: () => (/* binding */ D)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var goober__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! goober */ "../woo-point-of-sale/node_modules/goober/dist/goober.modern.js");
"use client";
var W=e=>typeof e=="function",f=(e,t)=>W(e)?e(t):e;var F=(()=>{let e=0;return()=>(++e).toString()})(),A=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})();var Y=20;var U=(e,t)=>{switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,Y)};case 1:return{...e,toasts:e.toasts.map(o=>o.id===t.toast.id?{...o,...t.toast}:o)};case 2:let{toast:r}=t;return U(e,{type:e.toasts.find(o=>o.id===r.id)?1:0,toast:r});case 3:let{toastId:s}=t;return{...e,toasts:e.toasts.map(o=>o.id===s||s===void 0?{...o,dismissed:!0,visible:!1}:o)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(o=>o.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let a=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(o=>({...o,pauseDuration:o.pauseDuration+a}))}}},P=[],y={toasts:[],pausedAt:void 0},u=e=>{y=U(y,e),P.forEach(t=>{t(y)})},q={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},D=(e={})=>{let[t,r]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(y),s=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(y);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>(s.current!==y&&r(y),P.push(r),()=>{let o=P.indexOf(r);o>-1&&P.splice(o,1)}),[]);let a=t.toasts.map(o=>{var n,i,p;return{...e,...e[o.type],...o,removeDelay:o.removeDelay||((n=e[o.type])==null?void 0:n.removeDelay)||(e==null?void 0:e.removeDelay),duration:o.duration||((i=e[o.type])==null?void 0:i.duration)||(e==null?void 0:e.duration)||q[o.type],style:{...e.style,...(p=e[o.type])==null?void 0:p.style,...o.style}}});return{...t,toasts:a}};var J=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(r==null?void 0:r.id)||F()}),x=e=>(t,r)=>{let s=J(t,e,r);return u({type:2,toast:s}),s.id},c=(e,t)=>x("blank")(e,t);c.error=x("error");c.success=x("success");c.loading=x("loading");c.custom=x("custom");c.dismiss=e=>{u({type:3,toastId:e})};c.remove=e=>u({type:4,toastId:e});c.promise=(e,t,r)=>{let s=c.loading(t.loading,{...r,...r==null?void 0:r.loading});return typeof e=="function"&&(e=e()),e.then(a=>{let o=t.success?f(t.success,a):void 0;return o?c.success(o,{id:s,...r,...r==null?void 0:r.success}):c.dismiss(s),a}).catch(a=>{let o=t.error?f(t.error,a):void 0;o?c.error(o,{id:s,...r,...r==null?void 0:r.error}):c.dismiss(s)}),e};var K=(e,t)=>{u({type:1,toast:{id:e,height:t}})},X=()=>{u({type:5,time:Date.now()})},b=new Map,Z=1e3,ee=(e,t=Z)=>{if(b.has(e))return;let r=setTimeout(()=>{b.delete(e),u({type:4,toastId:e})},t);b.set(e,r)},O=e=>{let{toasts:t,pausedAt:r}=D(e);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(r)return;let o=Date.now(),n=t.map(i=>{if(i.duration===1/0)return;let p=(i.duration||0)+i.pauseDuration-(o-i.createdAt);if(p<0){i.visible&&c.dismiss(i.id);return}return setTimeout(()=>c.dismiss(i.id),p)});return()=>{n.forEach(i=>i&&clearTimeout(i))}},[t,r]);let s=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(()=>{r&&u({type:6,time:Date.now()})},[r]),a=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((o,n)=>{let{reverseOrder:i=!1,gutter:p=8,defaultPosition:d}=n||{},h=t.filter(m=>(m.position||d)===(o.position||d)&&m.height),v=h.findIndex(m=>m.id===o.id),S=h.filter((m,E)=>E<v&&m.visible).length;return h.filter(m=>m.visible).slice(...i?[S+1]:[0,S]).reduce((m,E)=>m+(E.height||0)+p,0)},[t]);return (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{t.forEach(o=>{if(o.dismissed)ee(o.id,o.removeDelay);else{let n=b.get(o.id);n&&(clearTimeout(n),b.delete(o.id))}})},[t]),{toasts:t,handlers:{updateHeight:K,startPause:X,endPause:s,calculateOffset:a}}};var oe=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,re=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,se=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,k=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${oe} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${re} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${se} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`;var ne=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,V=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${ne} 1s linear infinite;
`;var pe=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,de=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,_=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${pe} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${de} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`;var ue=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  position: absolute;
`,le=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,fe=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Te=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${fe} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,M=({toast:e})=>{let{icon:t,type:r,iconTheme:s}=e;return t!==void 0?typeof t=="string"?react__WEBPACK_IMPORTED_MODULE_0__.createElement(Te,null,t):t:r==="blank"?null:react__WEBPACK_IMPORTED_MODULE_0__.createElement(le,null,react__WEBPACK_IMPORTED_MODULE_0__.createElement(V,{...s}),r!=="loading"&&react__WEBPACK_IMPORTED_MODULE_0__.createElement(ue,null,r==="error"?react__WEBPACK_IMPORTED_MODULE_0__.createElement(k,{...s}):react__WEBPACK_IMPORTED_MODULE_0__.createElement(_,{...s})))};var ye=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ge=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,he="0%{opacity:0;} 100%{opacity:1;}",xe="0%{opacity:1;} 100%{opacity:0;}",be=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Se=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Ae=(e,t)=>{let s=e.includes("top")?1:-1,[a,o]=A()?[he,xe]:[ye(s),ge(s)];return{animation:t?`${(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)(a)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},C=react__WEBPACK_IMPORTED_MODULE_0__.memo(({toast:e,position:t,style:r,children:s})=>{let a=e.height?Ae(e.position||t||"top-center",e.visible):{opacity:0},o=react__WEBPACK_IMPORTED_MODULE_0__.createElement(M,{toast:e}),n=react__WEBPACK_IMPORTED_MODULE_0__.createElement(Se,{...e.ariaProps},f(e.message,e));return react__WEBPACK_IMPORTED_MODULE_0__.createElement(be,{className:e.className,style:{...a,...r,...e.style}},typeof s=="function"?s({icon:o,message:n}):react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment,null,o,n))});(0,goober__WEBPACK_IMPORTED_MODULE_1__.setup)(react__WEBPACK_IMPORTED_MODULE_0__.createElement);var ve=({id:e,className:t,style:r,onHeightUpdate:s,children:a})=>{let o=react__WEBPACK_IMPORTED_MODULE_0__.useCallback(n=>{if(n){let i=()=>{let p=n.getBoundingClientRect().height;s(e,p)};i(),new MutationObserver(i).observe(n,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{ref:o,className:t,style:r},a)},Ee=(e,t)=>{let r=e.includes("top"),s=r?{top:0}:{bottom:0},a=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:A()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...s,...a}},De=(0,goober__WEBPACK_IMPORTED_MODULE_1__.css)`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,R=16,Oe=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:s,children:a,containerStyle:o,containerClassName:n})=>{let{toasts:i,handlers:p}=O(r);return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{id:"_rht_toaster",style:{position:"fixed",zIndex:9999,top:R,left:R,right:R,bottom:R,pointerEvents:"none",...o},className:n,onMouseEnter:p.startPause,onMouseLeave:p.endPause},i.map(d=>{let h=d.position||t,v=p.calculateOffset(d,{reverseOrder:e,gutter:s,defaultPosition:t}),S=Ee(h,v);return react__WEBPACK_IMPORTED_MODULE_0__.createElement(ve,{id:d.id,key:d.id,onHeightUpdate:p.updateHeight,className:d.visible?De:"",style:S},d.type==="custom"?f(d.message,d):a?a(d):react__WEBPACK_IMPORTED_MODULE_0__.createElement(C,{toast:d,position:h}))}))};var Vt=c;
//# sourceMappingURL=index.mjs.map

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be in strict mode.
(() => {
"use strict";
/*!***********************!*\
  !*** ./src/js/app.js ***!
  \***********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/hooks */ "@wordpress/hooks");
/* harmony import */ var _wordpress_hooks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _actions_coupon__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @actions/coupon */ "../woo-point-of-sale/src/js/actions/coupon/index.js");


(0,_wordpress_hooks__WEBPACK_IMPORTED_MODULE_0__.addFilter)('wkwcpos_show_print_invoice_skip_popup_after_pay', 'woo-auto-print-invoice', function (is_print, order_data) {
  var dispatch = window.posStore.dispatch;
  setTimeout(function () {
    dispatch((0,_actions_coupon__WEBPACK_IMPORTED_MODULE_1__.getAllCouponWC)());
  }, 500);
  return false;
});
})();

var __webpack_export_target__ = this;
for(var i in __webpack_exports__) __webpack_export_target__[i] = __webpack_exports__[i];
if(__webpack_exports__.__esModule) Object.defineProperty(__webpack_export_target__, "__esModule", { value: true });
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQSxJQUFJO0FBQ0o7QUFDQSxHQUFHO0FBQ0g7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ1JBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0Esa0JBQWtCO0FBQ2xCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQSxVQUFVLDJFQUEyRTtBQUNyRixVQUFVLDZEQUE2RDtBQUN2RTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSyxJQUFJO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw0Q0FBNEMsT0FBTztBQUNuRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLDRDQUE0QyxPQUFPO0FBQ25EO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx3REFBd0Q7QUFDeEQ7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHdDQUF3QyxPQUFPO0FBQy9DO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw2Q0FBNkM7QUFDN0M7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsUUFBUSxXQUFXO0FBQ25CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEVBQUUsZ0JBQWdCO0FBQ2xCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNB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QUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakIsYUFBYTtBQUNiLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsaUJBQWlCO0FBQ2pCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1QsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSw0Q0FBNEMsU0FBUztBQUNyRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLE9BQU87QUFDL0I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNO0FBQ047QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxlQUFlO0FBQ2Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHVCQUF1Qix5REFBeUQ7QUFDaEY7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLE1BQU07QUFDTjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsTUFBTTtBQUNOO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxQ0FBcUM7QUFDckM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsOERBQThELG1CQUFtQjtBQUNqRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EscURBQXFELGlCQUFpQjtBQUN0RTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGFBQWE7QUFDYixTQUFTO0FBQ1Q7QUFDQSxTQUFTO0FBQ1Q7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQSwwQkFBMEIsMkVBQTJFO0FBQ3JHO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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QUNBLHNDQUFzQyx3REFBd0Q7QUFDOUY7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQ0FBZ0MsMEJBQTBCO0FBQzFEO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0EsOEVBQThFLDRDQUE0QztBQUMxSDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSx5Q0FBeUMsNENBQTRDO0FBQ3JGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxtQkFBbUIsT0FBTztBQUMxQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxxQ0FBcUM7QUFDckM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxpQkFBaUI7QUFDakI7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHlFQUF5RSw4Q0FBOEM7QUFDdkgsa0VBQWtFLDhDQUE4QztBQUNoSDtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLHFCQUFxQjtBQUNyQixhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQjtBQUNqQjtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2IsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esa0ZBQWtGO0FBQ2xGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNULEtBQUs7QUFDTDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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Q0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNULEtBQUs7QUFDTDtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0EsS0FBSztBQUNMOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBLFNBQVM7QUFDVCxLQUFLO0FBQ0w7O0FBRUE7QUFDQTtBQUNBLG9CQUFvQixXQUFXO0FBQy9CO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxvQkFBb0IsU0FBUztBQUM3QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFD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O0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0E7QUFDQSxhQUFhO0FBQ2I7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxnQkFBZ0I7QUFDaEI7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQSw2Q0FBNkMsWUFBWTtBQUN6RDtBQUNBLEtBQUs7QUFDTDtBQUNBLGlDQUFpQyxZQUFZO0FBQzdDO0FBQ0E7QUFDQSxTQUFTO0FBQ1QsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FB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Ozs7Ozs7Ozs7QUNONkM7QUFDSTtBQUVqREksMkRBQVMsQ0FBQyxpREFBaUQsRUFBRSx3QkFBd0IsRUFBRSxVQUFDQyxRQUFRLEVBQUVDLFVBQVUsRUFBSztFQUU3RyxJQUFRelksUUFBUSxHQUFLeUMsTUFBTSxDQUFDQyxRQUFRLENBQTVCMUMsUUFBUTtFQUVoQjBZLFVBQVUsQ0FBQyxZQUFNO0lBQ2IxWSxRQUFRLENBQUNvUywrREFBYyxDQUFDLENBQUMsQ0FBQztFQUM5QixDQUFDLEVBQUUsR0FBRyxDQUFDO0VBRVAsT0FBTyxLQUFLO0FBQ2hCLENBQUMsQ0FBQyxDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS8uLi93b28tcG9pbnQtb2Ytc2FsZS9zcmMvanMvYWN0aW9ucy9jYXJ0L2luZGV4LmpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi4vd29vLXBvaW50LW9mLXNhbGUvc3JjL2pzL2FjdGlvbnMvY291cG9uL2luZGV4LmpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi4vd29vLXBvaW50LW9mLXNhbGUvc3JjL2pzL2FjdGlvbnMvbG9hZGVyL2luZGV4LmpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi4vd29vLXBvaW50LW9mLXNhbGUvc3JjL2pzL2NvbmZpZy9pbmRleC5qcyIsIndlYnBhY2s6Ly93b28tYXV0by1wcmludC1pbnZvaWNlLy4uL3dvby1wb2ludC1vZi1zYWxlL3NyYy9qcy9kYXRhYmFzZS5qcyIsIndlYnBhY2s6Ly93b28tYXV0by1wcmludC1pbnZvaWNlLy4uL3dvby1wb2ludC1vZi1zYWxlL3NyYy9qcy9oYXNoLmpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi4vd29vLXBvaW50LW9mLXNhbGUvc3JjL2pzL3RyYW5zbGF0aW9uLmpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvZXh0ZXJuYWwgdGhpcyBcIlJlYWN0XCIiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS9leHRlcm5hbCB0aGlzIHtcInRoaXNcIjpbXCJ3cFwiLFwiaG9va3NcIl19Iiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvZXh0ZXJuYWwgdGhpcyB7XCJ0aGlzXCI6W1wid3BcIixcImkxOG5cIl19Iiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi4vd29vLXBvaW50LW9mLXNhbGUvbm9kZV9tb2R1bGVzL0BiYWJlbC9ydW50aW1lL2hlbHBlcnMvZXNtL2FzeW5jVG9HZW5lcmF0b3IuanMiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS8uLi93b28tcG9pbnQtb2Ytc2FsZS9ub2RlX21vZHVsZXMvQGJhYmVsL3J1bnRpbWUvaGVscGVycy9lc20vZGVmaW5lUHJvcGVydHkuanMiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS8uLi93b28tcG9pbnQtb2Ytc2FsZS9ub2RlX21vZHVsZXMvQGJhYmVsL3J1bnRpbWUvaGVscGVycy9lc20vdG9QcmltaXRpdmUuanMiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS8uLi93b28tcG9pbnQtb2Ytc2FsZS9ub2RlX21vZHVsZXMvQGJhYmVsL3J1bnRpbWUvaGVscGVycy9lc20vdG9Qcm9wZXJ0eUtleS5qcyIsIndlYnBhY2s6Ly93b28tYXV0by1wcmludC1pbnZvaWNlLy4uL3dvby1wb2ludC1vZi1zYWxlL25vZGVfbW9kdWxlcy9AYmFiZWwvcnVudGltZS9oZWxwZXJzL2VzbS90eXBlb2YuanMiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS8uLi93b28tcG9pbnQtb2Ytc2FsZS9ub2RlX21vZHVsZXMvZGV4aWUvZGlzdC9tb2Rlcm4vZGV4aWUubWpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi4vd29vLXBvaW50LW9mLXNhbGUvbm9kZV9tb2R1bGVzL2dvb2Jlci9kaXN0L2dvb2Jlci5tb2Rlcm4uanMiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS8uLi93b28tcG9pbnQtb2Ytc2FsZS9ub2RlX21vZHVsZXMvcmVhY3QtaG90LXRvYXN0L2Rpc3QvaW5kZXgubWpzIiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2Uvd2VicGFjay9ib290c3RyYXAiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS93ZWJwYWNrL3J1bnRpbWUvY29tcGF0IGdldCBkZWZhdWx0IGV4cG9ydCIsIndlYnBhY2s6Ly93b28tYXV0by1wcmludC1pbnZvaWNlL3dlYnBhY2svcnVudGltZS9kZWZpbmUgcHJvcGVydHkgZ2V0dGVycyIsIndlYnBhY2s6Ly93b28tYXV0by1wcmludC1pbnZvaWNlL3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vd29vLWF1dG8tcHJpbnQtaW52b2ljZS93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL3dvby1hdXRvLXByaW50LWludm9pY2UvLi9zcmMvanMvYXBwLmpzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IHRyYW5zbGF0aW9uIH0gZnJvbSBcIkB3a3djcG9zLXRyYW5zbGF0aW9uXCI7XHJcbmltcG9ydCB3a3djcG9zX3ZhcmlhYmxlIGZyb20gXCJAd2t3Y3Bvcy1jb25maWdcIjtcclxuaW1wb3J0IGRhdGFiYXNlIGZyb20gXCJAd2t3Y3Bvcy1kYXRhYmFzZVwiO1xyXG5pbXBvcnQgeyBQT1NQb3N0UmVxdWVzdCwgZ2V0VG9hc3REdXJhdGlvbiB9IGZyb20gXCJAd2t3Y3Bvcy1oYXNoXCI7XHJcbmltcG9ydCB7IGFwcGx5RmlsdGVycywgZG9BY3Rpb24gfSBmcm9tIFwiQHdvcmRwcmVzcy9ob29rc1wiO1xyXG5pbXBvcnQgeyBfXyB9IGZyb20gXCJAd29yZHByZXNzL2kxOG5cIjtcclxuaW1wb3J0IHRvYXN0IGZyb20gXCJyZWFjdC1ob3QtdG9hc3RcIjtcclxuaW1wb3J0IHsgc2V0TG9hZGVyIH0gZnJvbSBcIkBhY3Rpb25zL2xvYWRlclwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IEFERF9NRVRBX0RBVEFfSU5fUE9TX0NBUlQgPSBcIndrd2Nwb3NfYWRkX21ldGFfZGF0YV9pbl9wb3NfY2FydFwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IEFERF9NRVRBX0RBVEFfSU5fUE9TX1JFX0NBUlQgPVxyXG4gICAgXCJ3a3djcG9zX2FkZF9tZXRhX2RhdGFfaW5fcG9zX3JlX2NhcnRcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBQRVJGT1JNX0FDVElPTl9JTl9QT1NfUkVfQ0FSVCA9XHJcbiAgICBcIndrd2Nwb3NfcGVyZm9ybV9hY3Rpb25faW5fcG9zX3JlX2NhcnRcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBQRVJGT1JNX0FDVElPTl9JTl9QT1NfQ0FSVCA9IFwid2t3Y3Bvc19wZXJmb3JtX2FjdGlvbl9pbl9wb3NfY2FydFwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IEZJTFRFUl9SRU1PVkVfQ0FSVF9QUk9EVUNUID0gXCJ3a3djcG9zX2ZpbHRlcl9yZW1vdmVfY2FydF9wcm9kdWN0XCI7XHJcblxyXG5leHBvcnQgY29uc3QgQUREX0FERElUSU9OQUxfS0VZX0lOX0RCID0gXCJ3a3djcG9zX2FkZF9hZGRpdGlvbmFsX2tleV9pbl9kYlwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IEFERF9BRERJVElPTkFMX0tFWV9JTl9QUk9EVUNUX0RBVEEgPVxyXG4gICAgXCJ3a3djcG9zX2FkZF9hZGRpdGlvbmFsX2tleV9pbl9wcm9kdWN0X2RhdGFcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBQT1NfSE9MRF9DQVJUUyA9IFwiUE9TX0hPTERfQ0FSVFNcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBXS1dDUE9TX01BTkFHRV9QUk9EVUNUX01FVEFfSU5fQ0FSVCA9IFwid2t3Y3Bvc19tYW5hZ2VfcHJvZHVjdF9tZXRhX2luX2NhcnRcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBQT1NfQ0FSVCA9IFwiUE9TX0NBUlRcIjtcclxuXHJcbmV4cG9ydCBjb25zdCBXS1dDUE9TX1BFUkZPUk1fSVNfQ0FSVF9QVVQgPSBcIndrd2Nwb3NfcGVyZm9ybV9pc19jYXJ0X3B1dFwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IFVQREFURV9ESVNDT1VOVF9JTl9DQVJUX1RPVEFMID1cclxuICAgIFwid2t3Y3Bvc191cGRhdGVfZGlzY291bnRfaW5fY2FydF90b3RhbFwiO1xyXG5cclxuZXhwb3J0IGNvbnN0IFBFUkZPUk1fQUNUSU9OX09OX1NFVF9DQVJUX1BST0RVQ1RTID1cclxuICAgIFwid2t3Y3Bvc19wZXJmb3JtX2FjdGlvbl9vbl9zZXRfY2FydF9wcm9kdWN0c1wiO1xyXG5cclxuZXhwb3J0IGNvbnN0IFdLV0NQT1NfTU9ESUZZX0NBUlRfREFUQV9CRUZPUkVfUFVUX09OX0NBUlQgPVxyXG4gICAgXCJ3a3djcG9zX21vZGlmeV9jYXJ0X2RhdGFfYmVmb3JlX3B1dF9vbl9jYXJ0XCI7XHJcblxyXG5leHBvcnQgY29uc3QgV0tXQ1BPU19NT0RJRllfQ0FSVF9EQVRBX0JFRk9SRV9QVVRfT05fUkVfQ0FSVCA9XHJcbiAgICBcIndrd2Nwb3NfbW9kaWZ5X2NhcnRfZGF0YV9iZWZvcmVfcHV0X29uX3JlX2NhcnRcIjtcclxuZXhwb3J0IGNvbnN0IE1PRElGWV9HRVRfQ09VUE9OX0FNT1VOVF9EQVRBID1cclxuICAgIFwid2t3Y3Bvc19tb2RpZnlfZ2V0X2NvdXBvbl9hbW91bnRfZGF0YVwiO1xyXG5leHBvcnQgY29uc3QgTU9ESUZZX0dFVF9DT1VQT05fVEFYX0FNT1VOVF9EQVRBID1cclxuICAgIFwid2t3Y3Bvc19tb2RpZnlfZ2V0X2NvdXBvbl90YXhfYW1vdW50X2RhdGFcIjtcclxuXHJcbmV4cG9ydCB2YXIgdGF4X3JlZHVjZSA9IDA7XHJcblxyXG5leHBvcnQgY29uc3QgaW50ZXJzZWN0ID0gKGExLCBhMikgPT5cclxuICAgIGExLmZpbHRlcigodmFsdWUpID0+IGEyLm1hcCgoeCkgPT4gcGFyc2VJbnQoeCkpLmluY2x1ZGVzKHBhcnNlSW50KHZhbHVlKSkpO1xyXG5cclxuZXhwb3J0IGNvbnN0IHZhbGlkYXRlUHJvZHVjdFN0b2NrID0gKGNhcnRfbGlzdCkgPT4gKGRpc3BhdGNoKSA9PiB7XHJcbiAgICBjb25zdCBwb3N0RGF0YSA9IHtcclxuICAgICAgICBjYXJ0X2RhdGE6IEpTT04uc3RyaW5naWZ5KGNhcnRfbGlzdCksXHJcbiAgICB9O1xyXG5cclxuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgICAgICAgZGlzcGF0Y2goc2V0TG9hZGVyKHRydWUsIHRydWUsIHRyYW5zbGF0aW9uLmNoZWNraW5nX3N0b2NrKSk7XHJcblxyXG4gICAgICAgIFBPU1Bvc3RSZXF1ZXN0KHdrd2Nwb3NfdmFyaWFibGUuV0tfQ0hFQ0tfU1RPQ0tfRU5EUE9JTlQsIHBvc3REYXRhKS50aGVuKFxyXG4gICAgICAgICAgICAoanNvbikgPT4ge1xyXG4gICAgICAgICAgICAgICAgZGlzcGF0Y2goc2V0TG9hZGVyKGZhbHNlKSk7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKGpzb24ubm90X3ZhbGlkX3Byb2R1Y3RzICE9IHVuZGVmaW5lZCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoanNvbik7XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgKTtcclxuICAgIH0pO1xyXG59O1xyXG5cclxuZXhwb3J0IGNvbnN0IGRlbGV0ZU5vdFZhbGlkUHJvZHVjdHNGcm9tQ2FydCA9XHJcbiAgICAoZmluYWxfb2JqZWN0LCBjdXJyZW50X2NhcnRfaWQpID0+IChkaXNwYXRjaCwgZ2V0U3RhdGUpID0+IHtcclxuICAgICAgICBVcGRhdGVfQ2FydChmaW5hbF9vYmplY3QsIGN1cnJlbnRfY2FydF9pZCkudGhlbihmdW5jdGlvbiAodXBkYXRlZCkge1xyXG4gICAgICAgICAgICBpZiAodXBkYXRlZCkge1xyXG4gICAgICAgICAgICAgICAgbG9hZENhcnRQcm9kdWN0cyhjdXJyZW50X2NhcnRfaWQpLnRoZW4oKGRiY2FydCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChkYmNhcnQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID0gZ2V0X2NhcnRfdG90YWwoZGJjYXJ0LCBnZXRTdGF0ZSgpKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYXJ0ID0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogZGJjYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfdG90YWwgPSBnZXRfZW1wdHlfY2FydF90b3RhbCgpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBcIlwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoKHNldENhcnRQcm9kdWN0cyhjYXJ0KSk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG4gICAgfTtcclxuXHJcbmV4cG9ydCBjb25zdCBzZXRIb2xkQ2FydHMgPSAoaG9sZF9jYXJ0cykgPT4ge1xyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICB0eXBlOiBQT1NfSE9MRF9DQVJUUyxcclxuICAgICAgICBob2xkX2NhcnRzLFxyXG4gICAgfTtcclxufTtcclxuXHJcbmV4cG9ydCBjb25zdCBnZXRIb2xkQ2FydENvdW50ID0gKCkgPT4gKGRpc3BhdGNoKSA9PiB7XHJcbiAgICBkYXRhYmFzZVxyXG4gICAgICAgIC50YWJsZShcInBvc19ob2xkc1wiKVxyXG4gICAgICAgIC5jb3VudCgpXHJcbiAgICAgICAgLnRoZW4oKHJlcykgPT4ge1xyXG4gICAgICAgICAgICBkaXNwYXRjaChzZXRIb2xkQ2FydHMocmVzKSk7XHJcbiAgICAgICAgfSk7XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3Qgc2V0Q2FydFByb2R1Y3RzID0gKGNhcnQpID0+IHtcclxuICAgIGNvbnN0IGNoYW5uZWwgPSBuZXcgQnJvYWRjYXN0Q2hhbm5lbChcInBvcy1jYXJ0LWRhdGFcIik7XHJcbiAgICBjaGFubmVsLnBvc3RNZXNzYWdlKGNhcnQpO1xyXG5cclxuICAgIGxldCBwb3NTdGF0ZSA9IHdpbmRvdy5wb3NTdG9yZS5nZXRTdGF0ZSgpO1xyXG5cclxuICAgIGRvQWN0aW9uKFBFUkZPUk1fQUNUSU9OX09OX1NFVF9DQVJUX1BST0RVQ1RTLCBjYXJ0LCBwb3NTdGF0ZSk7XHJcblxyXG4gICAgcmV0dXJuIHtcclxuICAgICAgICB0eXBlOiBQT1NfQ0FSVCxcclxuICAgICAgICBjYXJ0LFxyXG4gICAgfTtcclxufTtcclxuZXhwb3J0IGNvbnN0IGdlbmVyYXRlVW5pcXVlVWlpZCA9ICgpID0+IHtcclxuXHJcbiAgICBsZXQgdXVpZCA9ICd4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eCcucmVwbGFjZSgvW3hdL2csIGZ1bmN0aW9uICgpIHtcclxuICAgICAgICByZXR1cm4gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogMTYpLnRvU3RyaW5nKDE2KTtcclxuICAgIH0pO1xyXG4gICAgbGV0IHV1aWRBcnJheSA9IHV1aWQuc3BsaXQoJycpO1xyXG4gICAgbGV0IG51bWJlck9mSHlwaGVucyA9IE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDUpICsgMTtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbnVtYmVyT2ZIeXBoZW5zOyBpKyspIHtcclxuICAgICAgICBsZXQgaW5zZXJ0UG9zID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdXVpZEFycmF5Lmxlbmd0aCk7XHJcbiAgICAgICAgdXVpZEFycmF5LnNwbGljZShpbnNlcnRQb3MsIDAsICctJyk7XHJcbiAgICB9XHJcbiAgICByZXR1cm4gdXVpZEFycmF5LmpvaW4oJycpO1xyXG59XHJcblxyXG5leHBvcnQgY29uc3QgY2xlYXJJbmRleERCID0gKGN1cnJlbnRfc3RhdGUpID0+IChkaXNwYXRjaCkgPT4ge1xyXG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcclxuICAgICAgICBkYXRhYmFzZS5wb3NfY2FydFxyXG4gICAgICAgICAgICAud2hlcmUoXCJjYXJ0X2lkXCIpXHJcbiAgICAgICAgICAgIC5lcXVhbHMoY3VycmVudF9zdGF0ZSlcclxuICAgICAgICAgICAgLmRlbGV0ZSgpXHJcbiAgICAgICAgICAgIC50aGVuKChyZXMpID0+IHtcclxuICAgICAgICAgICAgICAgIGRhdGFiYXNlLnBvc19jb3Vwb25cclxuICAgICAgICAgICAgICAgICAgICAud2hlcmUoXCJjYXJ0X2lkXCIpXHJcbiAgICAgICAgICAgICAgICAgICAgLmVxdWFscyhjdXJyZW50X3N0YXRlKVxyXG4gICAgICAgICAgICAgICAgICAgIC5kZWxldGUoKVxyXG4gICAgICAgICAgICAgICAgICAgIC50aGVuKChyZXMpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YWJhc2UucG9zX2Rpc2NvdW50XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAud2hlcmUoXCJjYXJ0X2lkXCIpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuZXF1YWxzKGN1cnJlbnRfc3RhdGUpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuZGVsZXRlKClcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC50aGVuKChyZXMpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKHRydWUpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgfSk7XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgZ2V0QWxsQ2FydFByb2R1Y3RzID0gKCkgPT4gKGRpc3BhdGNoLCBnZXRTdGF0ZSkgPT4ge1xyXG4gICAgbGV0IHVzZXIgPSBhcGlmX3NjcmlwdC5sb2dnZWRfaW47XHJcblxyXG4gICAgaWYgKHVzZXIgIT0gXCJcIikge1xyXG4gICAgICAgIGRhdGFiYXNlXHJcbiAgICAgICAgICAgIC50YWJsZShcInBvc19jdXJyZW50X2NhcnRcIilcclxuICAgICAgICAgICAgLnRvQXJyYXkoKVxyXG4gICAgICAgICAgICAudGhlbigocmVzcG9uc2UpID0+IHtcclxuICAgICAgICAgICAgICAgIGlmIChyZXNwb25zZS5sZW5ndGggPD0gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgIHZhciBjYXJ0X2lkID0gMDtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnRfaWQgPSByZXNwb25zZS5tYXAoKHZhbCwgaSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdmFsLmNhcnRfaWQ7XHJcbiAgICAgICAgICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGNhcnRfaWQgPSBjYXJ0X2lkWzBdO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIGxvYWRDYXJ0UHJvZHVjdHMoY2FydF9pZCkudGhlbigoZGJjYXJ0KSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGRiY2FydC5sZW5ndGgpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID0gZ2V0X2NhcnRfdG90YWwoZGJjYXJ0LCBnZXRTdGF0ZSgpKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYXJ0ID0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogZGJjYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfdG90YWwgPSBnZXRfZW1wdHlfY2FydF90b3RhbCgpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBcIlwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoKHNldENhcnRQcm9kdWN0cyhjYXJ0KSk7XHJcbiAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICB9XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgYWRkVG9DYXJ0ID1cclxuICAgIChcclxuICAgICAgICBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgcHJvZHVjdF9pZCxcclxuICAgICAgICBieV9iYXJjb2RlLFxyXG4gICAgICAgIGF0dHJpYnV0ZV92YWx1ZXMgPSBbXSxcclxuICAgICAgICBtb2RpZmllZFdlaWdodCA9IDAsXHJcbiAgICAgICAgcXVhbnRpdHkgPSAxLFxyXG4gICAgICAgIG1ldGE9e31cclxuICAgICkgPT5cclxuICAgICAgICAoZGlzcGF0Y2gsIGdldFN0YXRlKSA9PiB7XHJcblxyXG5cclxuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG4gICAgICAgICAgICBpZiAodHlwZW9mIHByb2R1Y3RfaWQgPT09IFwib2JqZWN0XCIpIHtcclxuICAgICAgICAgICAgICAgIHZhciB2aXJ0dWFsX3Byb2R1Y3QgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgaW1hZ2U6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIFwiPGltZyB3aWR0aD0xNTAgaGVpZ2h0PTE1MCBzcmM9XCIgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBhcGlmX3NjcmlwdC5hc3NldHMgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBcIi9pbWFnZXMvc2FtcGxlLXByb2R1Y3QucG5nIGNsYXNzPWF0dGFjaG1lbnQtdGh1bWJuYWlsIHNpemUtdGh1bWJuYWlsPlwiLFxyXG4gICAgICAgICAgICAgICAgICAgIHByaWNlOiBwcm9kdWN0X2lkLnByb2R1Y3RfcHJpY2UsXHJcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9pZDogTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOTk5KSArIDEwMCxcclxuICAgICAgICAgICAgICAgICAgICBzcGVjaWFsOiBwcm9kdWN0X2lkLnByb2R1Y3RfcHJpY2UsXHJcbiAgICAgICAgICAgICAgICAgICAgc3RvY2s6IDUwLFxyXG4gICAgICAgICAgICAgICAgICAgIHRheF9jbGFzczogXCJcIixcclxuICAgICAgICAgICAgICAgICAgICB0YXg6IHByb2R1Y3RfaWQucHJvZHVjdF90YXgsXHJcbiAgICAgICAgICAgICAgICAgICAgdGF4X2xhYmVsOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBhcGlmX3NjcmlwdC5sb2dnZWRfaW4udGF4X2Rpc3BsYXlfY2FydCAhPSBcImV4Y2xcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBcIihpbmNsLiB0YXgpXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogXCIoZXhjbC4gdGF4KVwiLFxyXG4gICAgICAgICAgICAgICAgICAgIHRpdGxlOiBwcm9kdWN0X2lkLnByb2R1Y3RfbmFtZSxcclxuICAgICAgICAgICAgICAgICAgICB2YXJpYXRpb25zOiBcImZhbHNlXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgdHlwZTogXCJjdXN0b21cIixcclxuICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgbG9hZENhcnRQcm9kdWN0cyhjdXJyZW50X2NhcnQpLnRoZW4oKGRhdGEpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoZGF0YS5sZW5ndGggPD0gMCkgdmFyIHNlbmRfZGF0YSA9IFtdO1xyXG4gICAgICAgICAgICAgICAgICAgIGVsc2UgdmFyIHNlbmRfZGF0YSA9IGRhdGE7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGxldCBwcm9kdWN0X2RhdGEgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNlbmRfZGF0YTogc2VuZF9kYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW50X2NhcnQ6IGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgdmlydHVhbF9wcm9kdWN0OiB2aXJ0dWFsX3Byb2R1Y3QsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlzX3ZpcnR1YWw6IHRydWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG1vZGlmaWVkV2VpZ2h0OiBtb2RpZmllZFdlaWdodCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgYXR0cmlidXRlX3ZhbHVlczogYXR0cmlidXRlX3ZhbHVlcyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgcXVhbnRpdHk6IHF1YW50aXR5LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaDogZGlzcGF0Y2gsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlOiBnZXRTdGF0ZSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgbWV0YTptZXRhLFxyXG4gICAgICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YSA9IGFwcGx5RmlsdGVycyhXS1dDUE9TX01BTkFHRV9QUk9EVUNUX01FVEFfSU5fQ0FSVCwgcHJvZHVjdF9kYXRhKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgbGV0IHJlc3VsdCA9IEFkZFByb2R1Y3RUb0luZGV4RGIocHJvZHVjdF9kYXRhKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKGN1cnJlbnRfY2FydCkudGhlbigoY2RhdGEpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjZGF0YSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF90b3RhbCA9IGdldF9jYXJ0X3RvdGFsKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0U3RhdGUoKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogY2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfdG90YWwgPSBnZXRfZW1wdHlfY2FydF90b3RhbCgpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogXCJcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG90YWw6IGZpbmFsX3RvdGFsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGF0Y2goc2V0Q2FydFByb2R1Y3RzKGNhcnQpKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoY2FydCk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgaWYgKHByb2R1Y3RfaWQpIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAocHJvZHVjdF9pZC50b1N0cmluZygpLmluZGV4T2YoXCImXCIpID09IC0xKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjb21wYXJlID0gXCJwcm9kdWN0X2lkXCI7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoYnlfYmFyY29kZSA9PSBcInNrdVwiKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb21wYXJlID0gXCJza3VcIjtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfaWQgPSBwYXJzZUludChwcm9kdWN0X2lkKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YWJhc2VcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC50YWJsZShcInBvc19wcm9kdWN0c1wiKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLndoZXJlKGNvbXBhcmUpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuZXF1YWxzKHByb2R1Y3RfaWQpXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAuYW5kKCh2YWx1ZSkgPT4gdmFsdWUuc3RvY2sgPiAwKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRvQXJyYXkoKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4oKGRicHJvZHVjdHMpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGJwcm9kdWN0cy5sZW5ndGgpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbG9hZENhcnRQcm9kdWN0cyhjdXJyZW50X2NhcnQpLnRoZW4oXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoZGF0YSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChkYXRhLmxlbmd0aCA8PSAwKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgc2VuZF9kYXRhID0gW107XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB2YXIgc2VuZF9kYXRhID0gZGF0YTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHByb2R1Y3QgPSBkYnByb2R1Y3RzWzBdO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0V2VpZ2h0ID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdC53ZWlnaHQgIT0gdW5kZWZpbmVkICYmXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3Qud2VpZ2h0ICE9IDBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgID8gcHJvZHVjdC53ZWlnaHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogbnVsbDtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAhbW9kaWZpZWRXZWlnaHQgJiZcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdFdlaWdodFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBqUXVlcnkuY29uZmlybSh7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aXRsZTogX18oXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJNb2RpZnkgV2VpZ2h0XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ3Y19wb3NcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb250ZW50OlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICc8ZGl2PiA8ZGl2IGNsYXNzPVwiZm9ybS1ncm91cFwiPicgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF9fKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIlByb2R1Y3QgV2VpZ2h0OlwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIndjX3Bvc1wiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiIFwiICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0V2VpZ2h0ICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LndlaWdodF91bml0ICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAnPHAgY2xhc3M9XCJwb3Mtd2VpZ2h0LWVycm9yXCI+PC9wPjxpbnB1dCBhdXRvZm9jdXMgdHlwZT1cIm51bWJlclwiIHN0ZXA9XCIuMDFcIiBtaW49XCIwXCIgbWF4PVwiJyArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdFdlaWdodCArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ1wiIGlkPVwibW9kaWZpZWRXZWlnaHRcIiBwbGFjZWhvbGRlcj1cIicgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF9fKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIkVudGVyIHdlaWdodCBpblwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIndjX3Bvc1wiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiIFwiICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LndlaWdodF91bml0ICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIiBcIiArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgX18oXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiKE1heCAzIGRlY2ltYWwgcGxhY2VzKVwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIndjX3Bvc1wiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICdcIiBjbGFzcz1cImZvcm0tY29udHJvbFwiPjwvZGl2PjwvZGl2PjwvZGl2PicsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNvbnRlbnRSZWFkeTpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbiAoKSB7fSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJ1dHRvbnM6IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhcHBseToge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0ZXh0OiB0cmFuc2xhdGlvbi5hZGRfdGV4dCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnRuQ2xhc3M6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInBvcy1idG4tcHJpbWFyeVwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhY3Rpb246IGZ1bmN0aW9uIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiI21vZGlmaWVkV2VpZ2h0XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSAhPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVuZGVmaW5lZFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGluaU1vZGlmaWVkV2VpZ2h0ID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiI21vZGlmaWVkV2VpZ2h0XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIWlzTmFOKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5pTW9kaWZpZWRXZWlnaHQudmFsdWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgJiZcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5pTW9kaWZpZWRXZWlnaHQudmFsdWUgPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgMCAmJlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoaW5pTW9kaWZpZWRXZWlnaHQudmFsdWUuc3BsaXQoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIi5cIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKVsxXSA9PVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdW5kZWZpbmVkIHx8XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmlNb2RpZmllZFdlaWdodC52YWx1ZS5zcGxpdChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIi5cIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIClbMV1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubGVuZ3RoIDw9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgMykgJiZcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5pTW9kaWZpZWRXZWlnaHQudmFsdWUgPD1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RXZWlnaHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHByb2R1Y3RfZGF0YSA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2VuZF9kYXRhOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZW5kX2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0OlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmlydHVhbF9wcm9kdWN0OlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYnByb2R1Y3RzWzBdLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzX3ZpcnR1YWw6IGZhbHNlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGlmaWVkV2VpZ2h0OlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmlNb2RpZmllZFdlaWdodC52YWx1ZSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkudG9GaXhlZChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAzLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhdHRyaWJ1dGVfdmFsdWVzOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhdHRyaWJ1dGVfdmFsdWVzLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1YW50aXR5OlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWFudGl0eSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaDpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGF0Y2gsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGU6IGdldFN0YXRlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1ldGE6bWV0YVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhID0gYXBwbHlGaWx0ZXJzKFdLV0NQT1NfTUFOQUdFX1BST0RVQ1RfTUVUQV9JTl9DQVJULCBwcm9kdWN0X2RhdGEpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHJlc3VsdCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBBZGRQcm9kdWN0VG9JbmRleERiKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlc3VsdFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxvYWRDYXJ0UHJvZHVjdHMoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKS50aGVuKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNkYXRhXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRfY2FydF90b3RhbChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldFN0YXRlKCksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG90YWw6IGZpbmFsX3RvdGFsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfdG90YWwgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldF9lbXB0eV9jYXJ0X3RvdGFsKCk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogXCJcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG90YWw6IGZpbmFsX3RvdGFsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGF0Y2goXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRDYXJ0UHJvZHVjdHMoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlc29sdmUoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiLnBvcy13ZWlnaHQtZXJyb3JcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKS5pbm5lckhUTUwgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgX18oXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJQbGVhc2UgZW50ZXIgYSB2YWxpZCB3ZWlnaHQuXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ3Y19wb3NcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYW5jZWw6IGZ1bmN0aW9uICgpIHt9LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHByb2R1Y3RfZGF0YSA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNlbmRfZGF0YTogc2VuZF9kYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0OiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aXJ0dWFsX3Byb2R1Y3Q6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGJwcm9kdWN0c1swXSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzX3ZpcnR1YWw6IGZhbHNlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9kaWZpZWRXZWlnaHQ6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9kaWZpZWRXZWlnaHQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhdHRyaWJ1dGVfdmFsdWVzOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGF0dHJpYnV0ZV92YWx1ZXMsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWFudGl0eTogcXVhbnRpdHksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaDogZGlzcGF0Y2gsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZTogZ2V0U3RhdGUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtZXRhOm1ldGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGEgPSBhcHBseUZpbHRlcnMoV0tXQ1BPU19NQU5BR0VfUFJPRFVDVF9NRVRBX0lOX0NBUlQsIHByb2R1Y3RfZGF0YSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCByZXN1bHQgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgQWRkUHJvZHVjdFRvSW5kZXhEYihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVzdWx0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkudGhlbigoY2RhdGEpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2RhdGEpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldF9jYXJ0X3RvdGFsKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNkYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldFN0YXRlKCksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogZmluYWxfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldF9lbXB0eV9jYXJ0X3RvdGFsKCk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Q6IFwiXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ZldGNoaW5nOiAxLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG90YWw6IGZpbmFsX3RvdGFsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGF0Y2goXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldENhcnRQcm9kdWN0cyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGNhcnQpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvYXN0LmVycm9yKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNsYXRpb24ubm9fc3RvY2tfYXZhaWxhYmxlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkOiBcIndrd2Nwb3Mtbm8tc3RvY2stYXZhaWxhYmxlXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHByb19vcHRpb25zID0gcHJvZHVjdF9pZC50b1N0cmluZygpLnNwbGl0KFwiJlwiKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwcm9kdWN0X2luZGV4ID0gcGFyc2VJbnQocHJvX29wdGlvbnNbMF0pO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIgcHJvX3Zhcl9pZCA9IHByb19vcHRpb25zW3Byb19vcHRpb25zLmxlbmd0aCAtIDFdO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YWJhc2VcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIC50YWJsZShcInBvc19wcm9kdWN0c1wiKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLndoZXJlKFwicHJvZHVjdF9pZFwiKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLmVxdWFscyhwcm9kdWN0X2luZGV4KVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRvQXJyYXkoKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4oKGRicHJvZHVjdHMpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGJwcm9kdWN0cykge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgcHJvZHVjdCA9IGRicHJvZHVjdHNbMF07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBwcm9kdWN0X3ZhcmlhdGlvbiA9IFtdO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LnZhcmlhdGlvbnMudmFyaWF0aW9uID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3QudmFyaWF0aW9ucy52YXJpYXRpb24uZmlsdGVyKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIChrZXksIGkpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF92YXJpYXRpb25baV0gPSBrZXk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChieV9iYXJjb2RlID09IFwic2t1XCIpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5LnZhcl9za3UgPT1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvX3Zhcl9pZCAmJlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleS5zdG9jayA+IDBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGAke2tleS52YXJfaWR9YCA9PVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgJHtwcm9fdmFyX2lkfWAgJiZcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXkuc3RvY2sgPiAwXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LnZhcmlhdGlvbnMudmFyaWF0aW9uLmxlbmd0aCA+IDBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKGN1cnJlbnRfY2FydCkudGhlbihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoZGF0YSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGF0YS5sZW5ndGggPD0gMClcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBzZW5kX2RhdGEgPSBbXTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB2YXIgc2VuZF9kYXRhID0gZGF0YTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHZhcmlhYmxlUHJvZHVjdFdlaWdodCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LnZhcmlhdGlvbnNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAudmFyaWF0aW9uWzBdLndlaWdodCAhPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVuZGVmaW5lZCAmJlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdC52YXJpYXRpb25zXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnZhcmlhdGlvblswXS53ZWlnaHQgIT1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAwXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBwcm9kdWN0LnZhcmlhdGlvbnNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnZhcmlhdGlvblswXVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAud2VpZ2h0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiBudWxsO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIW1vZGlmaWVkV2VpZ2h0ICYmXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXJpYWJsZVByb2R1Y3RXZWlnaHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBqUXVlcnkuY29uZmlybSh7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGl0bGU6IF9fKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIk1vZGlmeSBXZWlnaHRcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJ3Y19wb3NcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRlbnQ6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICc8ZGl2PiA8ZGl2IGNsYXNzPVwiZm9ybS1ncm91cFwiPicgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfXyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiUHJvZHVjdCBXZWlnaHQ6XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIndjX3Bvc1wiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCIgXCIgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXJpYWJsZVByb2R1Y3RXZWlnaHQgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LndlaWdodF91bml0ICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJzxwIGNsYXNzPVwicG9zLXdlaWdodC1lcnJvclwiPjwvcD48aW5wdXQgYXV0b2ZvY3VzIHR5cGU9XCJudW1iZXJcIiBzdGVwPVwiLjAxXCIgbWluPVwiMFwiIG1heD1cIicgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXJpYWJsZVByb2R1Y3RXZWlnaHQgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAnXCIgaWQ9XCJtb2RpZmllZFdlaWdodFwiIHBsYWNlaG9sZGVyPVwiJyArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF9fKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJFbnRlciB3ZWlnaHQgaW5cIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwid2NfcG9zXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIiBcIiArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3Qud2VpZ2h0X3VuaXQgK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIiBcIiArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIF9fKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCIoTWF4IDMgZGVjaW1hbCBwbGFjZXMpXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIndjX3Bvc1wiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJ1wiIGNsYXNzPVwiZm9ybS1jb250cm9sXCI+PC9kaXY+PC9kaXY+PC9kaXY+JyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbkNvbnRlbnRSZWFkeTpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb24gKCkge30sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnV0dG9uczoge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhcHBseToge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGV4dDogdHJhbnNsYXRpb24uYWRkX3RleHQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBidG5DbGFzczpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcInBvcy1idG4tcHJpbWFyeVwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWN0aW9uOiBmdW5jdGlvbiAoKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCIjbW9kaWZpZWRXZWlnaHRcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSAhPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1bmRlZmluZWRcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IG1vZGZpZWRXZWlnaHQgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIiNtb2RpZmllZFdlaWdodFwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIWlzTmFOKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGZpZWRXZWlnaHQudmFsdWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApICYmXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RmaWVkV2VpZ2h0LnZhbHVlID5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAwICYmXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAobW9kZmllZFdlaWdodC52YWx1ZS5zcGxpdChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIi5cIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIClbMV0gPT1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1bmRlZmluZWQgfHxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RmaWVkV2VpZ2h0LnZhbHVlLnNwbGl0KFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIi5cIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApWzFdXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC5sZW5ndGggPD1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgMykgJiZcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGZpZWRXZWlnaHQudmFsdWUgPD1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXJpYWJsZVByb2R1Y3RXZWlnaHRcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgcHJvZHVjdF9kYXRhID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNlbmRfZGF0YTpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNlbmRfZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0OlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aXJ0dWFsX3Byb2R1Y3Q6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc192aXJ0dWFsOiBmYWxzZSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9kaWZpZWRXZWlnaHQ6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlRmxvYXQoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGZpZWRXZWlnaHQudmFsdWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKS50b0ZpeGVkKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAzLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhdHRyaWJ1dGVfdmFsdWVzOlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYXR0cmlidXRlX3ZhbHVlcyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVhbnRpdHk6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWFudGl0eSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGlzcGF0Y2g6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF92YXJpYXRpb246XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X3ZhcmlhdGlvbixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZTogZ2V0U3RhdGUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1ldGE6bWV0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhID0gYXBwbHlGaWx0ZXJzKFdLV0NQT1NfTUFOQUdFX1BST0RVQ1RfTUVUQV9JTl9DQVJULCBwcm9kdWN0X2RhdGEpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHJlc3VsdCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgQWRkUHJvZHVjdFRvSW5kZXhEYihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKS50aGVuKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2RhdGFcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF90b3RhbCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldF9jYXJ0X3RvdGFsKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRTdGF0ZSgpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Q6IGNkYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0X2VtcHR5X2NhcnRfdG90YWwoKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBcIlwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRDYXJ0UHJvZHVjdHMoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwiLnBvcy13ZWlnaHQtZXJyb3JcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkuaW5uZXJIVE1MID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBfXyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgXCJQbGVhc2UgZW50ZXIgYSB2YWxpZCB3ZWlnaHQuXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFwid2NfcG9zXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhbmNlbDogZnVuY3Rpb24gKCkge30sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHByb2R1Y3RfZGF0YSA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZW5kX2RhdGE6IHNlbmRfZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW50X2NhcnQ6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aXJ0dWFsX3Byb2R1Y3Q6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3QsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNfdmlydHVhbDogZmFsc2UsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9kaWZpZWRXZWlnaHQ6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGlmaWVkV2VpZ2h0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGF0dHJpYnV0ZV92YWx1ZXM6XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGF0dHJpYnV0ZV92YWx1ZXMsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVhbnRpdHk6IHF1YW50aXR5LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoOiBkaXNwYXRjaCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X3ZhcmlhdGlvbjpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF92YXJpYXRpb24sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGU6IGdldFN0YXRlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1ldGE6bWV0YVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGEgPSBhcHBseUZpbHRlcnMoV0tXQ1BPU19NQU5BR0VfUFJPRFVDVF9NRVRBX0lOX0NBUlQsIHByb2R1Y3RfZGF0YSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgcmVzdWx0ID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBBZGRQcm9kdWN0VG9JbmRleERiKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKS50aGVuKChjZGF0YSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2RhdGEpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF90b3RhbCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0X2NhcnRfdG90YWwoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNkYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRTdGF0ZSgpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogY2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogZmluYWxfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRfZW1wdHlfY2FydF90b3RhbCgpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYXJ0ID0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Q6IFwiXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogZmluYWxfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldENhcnRQcm9kdWN0cyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShjYXJ0KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG9hc3QuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnNsYXRpb24ubm9fc3RvY2tfYXZhaWxhYmxlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWQ6IFwid2t3Y3Bvcy1uby1zdG9jay1hdmFpbGFibGVcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZWplY3QodHJhbnNsYXRpb24ubm9fc3RvY2tfYXZhaWxhYmxlKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdG9hc3QuZXJyb3IodHJhbnNsYXRpb24ucHJvZHVjdF9ub3RfZm91bmQsIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgaWQ6IFwid2t3Y3Bvcy1wcm9kdWN0LW5vdC1mb3VuZFwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkdXJhdGlvbjogZ2V0VG9hc3REdXJhdGlvbigpLFxyXG4gICAgICAgICAgICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICByZWplY3QodHJhbnNsYXRpb24ucHJvZHVjdF9ub3RfZm91bmQpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICB9O1xyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIEFkZFByb2R1Y3RUb0luZGV4RGIocHJvX2RhdGEpIHtcclxuXHJcbiAgICB2YXIgcHJvZHVjdHMgPSBwcm9fZGF0YS5zZW5kX2RhdGE7XHJcbiAgICB2YXIgY3VycmVudF9jYXJ0ID0gcHJvX2RhdGEuY3VycmVudF9jYXJ0O1xyXG4gICAgdmFyIHByb2R1Y3QgPSBwcm9fZGF0YS52aXJ0dWFsX3Byb2R1Y3Q7XHJcbiAgICB2YXIgaXN2aXJ0dWFsID0gcHJvX2RhdGEuaXNfdmlydHVhbDtcclxuICAgIHZhciBtb2RpZmllZFdlaWdodCA9IHByb19kYXRhLm1vZGlmaWVkV2VpZ2h0O1xyXG4gICAgdmFyIGF0dHJpYnV0ZV92YWx1ZXMgPSBwcm9fZGF0YS5hdHRyaWJ1dGVfdmFsdWVzO1xyXG4gICAgdmFyIHF1YW50aXR5ID0gcHJvX2RhdGEucXVhbnRpdHk7XHJcbiAgICB2YXIgdWZfcHJpY2UgPSAwO1xyXG5cclxuICAgIHZhciBwcm9kdWN0X3ByaWNlID0gcHJvZHVjdC5wcmljZTtcclxuICAgIHZhciBzbHVnID0gcHJvZHVjdC5zbHVnO1xyXG4gICAgdmFyIHNwZWNpYWxfcHJpY2UgPSBwcm9kdWN0LnNwZWNpYWw7XHJcbiAgICB2YXIgY2FydF9vcHRpb25zID0gcHJvZHVjdC52YXJpYXRpb25zO1xyXG4gICAgdmFyIHByb2R1Y3RfZGF0YSA9IFtdO1xyXG4gICAgdmFyIHN0b2NrID0gcHJvZHVjdC5zdG9jaztcclxuICAgIHZhciBwcm9kdWN0X3RheF9sYWJlbCA9IHByb2R1Y3QudGF4X2xhYmVsO1xyXG4gICAgdmFyIHByb2R1Y3RfdGF4ID0gcHJvZHVjdC50YXg7XHJcbiAgICB2YXIgcHJvZHVjdF9pZCA9IHByb2R1Y3QucHJvZHVjdF9pZDtcclxuICAgIHZhciBza2lwID0gZmFsc2U7XHJcbiAgICB2YXIgc3ltYm9sX3Bvc2l0aW9uID0gXCJMXCI7XHJcbiAgICB2YXIgcHJvZHVjdF9pbWFnZSA9IHByb2R1Y3QuaW1hZ2U7XHJcbiAgICB2YXIgcmVtb3ZlX2lkID0gcHJvZHVjdC5wcm9kdWN0X2lkO1xyXG4gICAgdmFyIHRpdGxlID0gcHJvZHVjdC50aXRsZTtcclxuICAgIGxldCBib3VnaHRXZWlnaHQgPSAwO1xyXG4gICAgbGV0IHByb2R1Y3RXZWlnaHQgPSBwcm9kdWN0LndlaWdodDtcclxuICAgIGxldCBkaXNjb3VudF9wZXJjZW50YWdlID0gMDtcclxuXHJcbiAgICBpZiAobW9kaWZpZWRXZWlnaHQpIHtcclxuICAgICAgICBpZiAoY2FydF9vcHRpb25zICE9IFwiZmFsc2VcIikge1xyXG4gICAgICAgICAgICBwcm9kdWN0V2VpZ2h0ID0gcHJvZHVjdC52YXJpYXRpb25zLnZhcmlhdGlvblswXS53ZWlnaHQ7XHJcbiAgICAgICAgICAgIGJvdWdodFdlaWdodCA9IHBhcnNlRmxvYXQocGFyc2VGbG9hdChtb2RpZmllZFdlaWdodCkudG9GaXhlZCgzKSk7XHJcbiAgICAgICAgICAgIGRpc2NvdW50X3BlcmNlbnRhZ2UgPVxyXG4gICAgICAgICAgICAgICAgKChwcm9kdWN0V2VpZ2h0IC0gYm91Z2h0V2VpZ2h0KSAqIDEwMCkgLyBwcm9kdWN0V2VpZ2h0O1xyXG4gICAgICAgICAgICBwcm9kdWN0LnZhcmlhdGlvbnMudmFyaWF0aW9uWzBdLnZhcl9wcmljZSAtPVxyXG4gICAgICAgICAgICAgICAgKGRpc2NvdW50X3BlcmNlbnRhZ2UgKlxyXG4gICAgICAgICAgICAgICAgICAgIHByb2R1Y3QudmFyaWF0aW9ucy52YXJpYXRpb25bMF0udmFyX3ByaWNlKSAvXHJcbiAgICAgICAgICAgICAgICAxMDA7XHJcbiAgICAgICAgICAgIHByb2R1Y3QudmFyaWF0aW9ucy52YXJpYXRpb25bMF0udmFyX3NhbGUgLT1cclxuICAgICAgICAgICAgICAgIChkaXNjb3VudF9wZXJjZW50YWdlICpcclxuICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LnZhcmlhdGlvbnMudmFyaWF0aW9uWzBdLnZhcl9zYWxlKSAvXHJcbiAgICAgICAgICAgICAgICAxMDA7XHJcbiAgICAgICAgICAgIHByb2R1Y3QudmFyaWF0aW9ucy52YXJpYXRpb25bMF0udGF4IC09XHJcbiAgICAgICAgICAgICAgICAoZGlzY291bnRfcGVyY2VudGFnZSAqIHByb2R1Y3QudmFyaWF0aW9ucy52YXJpYXRpb25bMF0udGF4KSAvXHJcbiAgICAgICAgICAgICAgICAxMDA7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgYm91Z2h0V2VpZ2h0ID0gcGFyc2VGbG9hdChwYXJzZUZsb2F0KG1vZGlmaWVkV2VpZ2h0KS50b0ZpeGVkKDMpKTtcclxuICAgICAgICAgICAgZGlzY291bnRfcGVyY2VudGFnZSA9XHJcbiAgICAgICAgICAgICAgICAoKHByb2R1Y3RXZWlnaHQgLSBib3VnaHRXZWlnaHQpICogMTAwKSAvIHByb2R1Y3RXZWlnaHQ7XHJcbiAgICAgICAgICAgIHNwZWNpYWxfcHJpY2UgLT0gKGRpc2NvdW50X3BlcmNlbnRhZ2UgKiBzcGVjaWFsX3ByaWNlKSAvIDEwMDtcclxuICAgICAgICAgICAgcHJvZHVjdF90YXggLT0gKGRpc2NvdW50X3BlcmNlbnRhZ2UgKiBwcm9kdWN0X3RheCkgLyAxMDA7XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIGlmIChjYXJ0X29wdGlvbnMgIT0gXCJmYWxzZVwiKSB7XHJcbiAgICAgICAgY2FydF9vcHRpb25zID0gcHJvZHVjdC52YXJpYXRpb25zLnZhcmlhdGlvblswXTtcclxuXHJcbiAgICAgICAgdGl0bGUgPSB0aXRsZSArIFwiIC0gXCI7XHJcbiAgICAgICAgbGV0IHZhcl9hdHRyID0gT2JqZWN0LnZhbHVlcyhwcm9kdWN0LnZhcmlhdGlvbnMudmFyaWF0aW9uWzBdLnZhcl9hdHRyKTtcclxuXHJcbiAgICAgICAgdmFyX2F0dHIuZm9yRWFjaCgodmFsdWUsIGluZGV4KSA9PiB7XHJcbiAgICAgICAgICAgIHRpdGxlID0gdGl0bGUgKyB2YWx1ZSArIFwiLCBcIjtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgdGl0bGUgPSB0aXRsZS5zbGljZSgwLCAtMik7XHJcblxyXG4gICAgICAgIHByb2R1Y3RfaW1hZ2UgPSBjYXJ0X29wdGlvbnMudmFyX2ltZztcclxuXHJcbiAgICAgICAgcHJvZHVjdF9wcmljZSA9IGNhcnRfb3B0aW9ucy52YXJfcHJpY2U7XHJcblxyXG4gICAgICAgIHNwZWNpYWxfcHJpY2UgPSBjYXJ0X29wdGlvbnMudmFyX3NhbGVcclxuICAgICAgICAgICAgPyBjYXJ0X29wdGlvbnMudmFyX3NhbGVcclxuICAgICAgICAgICAgOiBjYXJ0X29wdGlvbnMudmFyX3ByaWNlO1xyXG5cclxuICAgICAgICBzdG9jayA9IGNhcnRfb3B0aW9ucy5zdG9jaztcclxuXHJcbiAgICAgICAgcHJvZHVjdF90YXggPSBjYXJ0X29wdGlvbnMudGF4O1xyXG5cclxuICAgICAgICByZW1vdmVfaWQgPSBjYXJ0X29wdGlvbnMudmFyX2lkO1xyXG5cclxuICAgICAgICBzbHVnID0gY2FydF9vcHRpb25zLnZhcl9zbHVnO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChtb2RpZmllZFdlaWdodCkge1xyXG4gICAgICAgIHRpdGxlICs9IFwiLVwiICsgYm91Z2h0V2VpZ2h0ICsgcHJvZHVjdC53ZWlnaHRfdW5pdDtcclxuICAgIH1cclxuXHJcbiAgICBwcm9kdWN0X2RhdGEgPSAhIXByb2R1Y3RzPy5sZW5ndGggPiAwID8gQXJyYXkuZnJvbShwcm9kdWN0c1swXS5jYXJ0KSA6IFtdO1xyXG4gICAgaWYgKHByb2R1Y3RfZGF0YS5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgcHJvZHVjdF9kYXRhLmZvckVhY2goKHByb2R1Y3QpID0+IHtcclxuICAgICAgICAgICAgbGV0IHZhcmlhdGlvbiA9IEpTT04uc3RyaW5naWZ5KFxyXG4gICAgICAgICAgICAgICAgISFwcm9kdWN0Py5vcHRpb25zPy52YXJfYXR0clxyXG4gICAgICAgICAgICAgICAgICAgID8gcHJvZHVjdC5vcHRpb25zLnZhcl9hdHRyXHJcbiAgICAgICAgICAgICAgICAgICAgOiBcImZhbHNlXCIsXHJcbiAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgIGxldCBzZWxlY3RlZFZhcmlhdGlvbiA9IEpTT04uc3RyaW5naWZ5KFxyXG4gICAgICAgICAgICAgICAgISFjYXJ0X29wdGlvbnM/LnZhcl9hdHRyID8gY2FydF9vcHRpb25zLnZhcl9hdHRyIDogXCJmYWxzZVwiLFxyXG4gICAgICAgICAgICApO1xyXG5cclxuXHJcblxyXG4gICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0LnByb2R1Y3RfaWQgPT09IHByb2R1Y3RfaWQgJiZcclxuICAgICAgICAgICAgICAgIHZhcmlhdGlvbiA9PT0gc2VsZWN0ZWRWYXJpYXRpb24gJiZcclxuICAgICAgICAgICAgICAgICgoXCJcIiAhPT0gbW9kaWZpZWRXZWlnaHQgJiZcclxuICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KG1vZGlmaWVkV2VpZ2h0KSA9PT0gcHJvZHVjdC5ib3VnaHRXZWlnaHQpIHx8XHJcbiAgICAgICAgICAgICAgICAgICAgXCJcIiA9PT0gbW9kaWZpZWRXZWlnaHQpXHJcbiAgICAgICAgICAgICkge1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICBwYXJzZUludChzdG9jaykgPCBwcm9kdWN0LnF1YW50aXR5ICsgcXVhbnRpdHkgJiZcclxuICAgICAgICAgICAgICAgICAgICBwYXJzZUludChzdG9jaykgIT09IC0xXHJcbiAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICB0b2FzdC5lcnJvcih0cmFuc2xhdGlvbi5ub19zdG9ja19hdmFpbGFibGUsIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgaWQ6IFwid2t3Y3Bvcy1uby1zdG9jay1hdmFpbGFibGVcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgICAgICAgICBza2lwID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKEpTT04uc3RyaW5naWZ5KHByb19kYXRhLm1ldGEpICE9PSBKU09OLnN0cmluZ2lmeSghIXByb2R1Y3QubWV0YSA/IHByb2R1Y3QubWV0YTp7fSkpe1xyXG4gICAgICAgICAgICAgICAgICAgIHNraXAgPSBmYWxzZTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0LnRheCA9IHByb2R1Y3QudGF4IC8gcHJvZHVjdC5xdWFudGl0eTtcclxuICAgICAgICAgICAgICAgIHByb2R1Y3QucXVhbnRpdHkgKz0gcXVhbnRpdHk7XHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0LnVmX3RvdGFsID0gKHByb2R1Y3QucXVhbnRpdHkgKiBwcm9kdWN0LnVmKS50b0ZpeGVkKDIpO1xyXG4gICAgICAgICAgICAgICAgcHJvZHVjdC50YXggPSBwcm9kdWN0LnF1YW50aXR5ICogcHJvZHVjdC50YXg7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKGNhcnRfb3B0aW9ucyAhPSBcImZhbHNlXCIpIHtcclxuICAgICAgICAgICAgICAgICAgICBwcm9kdWN0Lm9wdGlvbnNbXCJ0YXhcIl0gPSBwcm9kdWN0LnRheDtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIHByb2R1Y3QudWZfdG90YWwgPSBwYXJzZUZsb2F0KHByb2R1Y3QudWZfdG90YWwpLnRvRml4ZWQoMik7XHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0LnRvdGFsID0gcHJvZHVjdC51Zl90b3RhbDtcclxuXHJcbiAgICAgICAgICAgICAgICBza2lwID0gdHJ1ZTtcclxuICAgICAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH0pO1xyXG5cclxuICAgICAgICBwcm9kdWN0X2RhdGEgPSBhcHBseUZpbHRlcnMoXHJcbiAgICAgICAgICAgIEFERF9NRVRBX0RBVEFfSU5fUE9TX1JFX0NBUlQsXHJcbiAgICAgICAgICAgIHByb2R1Y3RfZGF0YSxcclxuICAgICAgICAgICAgcHJvZHVjdCxcclxuICAgICAgICAgICAgcHJvX2RhdGEsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgZG9BY3Rpb24oXHJcbiAgICAgICAgICAgIFBFUkZPUk1fQUNUSU9OX0lOX1BPU19SRV9DQVJULFxyXG4gICAgICAgICAgICBwcm9kdWN0X2RhdGEsXHJcbiAgICAgICAgICAgIHByb2R1Y3QsXHJcbiAgICAgICAgICAgIHByb19kYXRhLFxyXG4gICAgICAgICAgICByZW1vdmVfaWQsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgdmFyIGNhcnRfZGF0YSA9IHtcclxuICAgICAgICAgICAgaWQ6IGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgY2FydF9pZDogY3VycmVudF9jYXJ0LFxyXG4gICAgICAgICAgICBjYXJ0OiBwcm9kdWN0X2RhdGEsXHJcbiAgICAgICAgfTtcclxuICAgIH1cclxuICAgIGlmIChza2lwID09IGZhbHNlKSB7XHJcbiAgICAgICAgaWYgKHNwZWNpYWxfcHJpY2UgIT0gMCkge1xyXG4gICAgICAgICAgICB1Zl9wcmljZSA9IHNwZWNpYWxfcHJpY2U7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgdWZfcHJpY2UgPSBwcm9kdWN0X3ByaWNlO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHN0b2NrIDwgcXVhbnRpdHkgJiYgc3RvY2sgIT0gLTEpIHtcclxuICAgICAgICAgICAgdG9hc3QuZXJyb3IodHJhbnNsYXRpb24ubm9fc3RvY2tfYXZhaWxhYmxlLCB7XHJcbiAgICAgICAgICAgICAgICBpZDogXCJ3a3djcG9zLW5vLXN0b2NrLWF2YWlsYWJsZVwiLFxyXG4gICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICBza2lwID0gdHJ1ZTtcclxuXHJcbiAgICAgICAgICAgIHJldHVybjtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGxldCBwcm9kdWN0X3F1YW50aXR5ID0gcXVhbnRpdHk7XHJcblxyXG4gICAgICAgIGxldCB1Zl9wcm9kdWN0X3RvdGFsID0gcHJvZHVjdF9xdWFudGl0eSAqIHVmX3ByaWNlO1xyXG5cclxuICAgICAgICB1Zl9wcm9kdWN0X3RvdGFsID0gcGFyc2VGbG9hdCh1Zl9wcm9kdWN0X3RvdGFsKS50b0ZpeGVkKDIpO1xyXG5cclxuICAgICAgICBpZiAoc3ltYm9sX3Bvc2l0aW9uID09IFwiTFwiKSB7XHJcbiAgICAgICAgICAgIHZhciBwcm9kdWN0X3RvdGFsID0gdWZfcHJvZHVjdF90b3RhbDtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgcHJvZHVjdF90b3RhbCA9IHVmX3Byb2R1Y3RfdG90YWw7XHJcbiAgICAgICAgfVxyXG4gICAgICAgIGxldCBvcmdUYXggPSAwO1xyXG5cclxuICAgICAgICBvcmdUYXggPSBwcm9kdWN0X3RheCAqIHF1YW50aXR5O1xyXG4gICAgICAgIGNvbnN0IG9yaWdpbmFsUHJvZHVjdFRheCA9IG9yZ1RheDtcclxuXHJcbiAgICAgICAgdmFyIHByb2R1Y3REYXRhID0ge1xyXG4gICAgICAgICAgICBpZDogcHJvZHVjdC5wcm9kdWN0X2lkLFxyXG4gICAgICAgICAgICBza3U6IHByb2R1Y3Quc2t1LFxyXG4gICAgICAgICAgICBzbHVnOiBzbHVnLFxyXG4gICAgICAgICAgICBpbWFnZTogcHJvZHVjdF9pbWFnZSxcclxuICAgICAgICAgICAgcHJvZHVjdF9pZDogcHJvZHVjdC5wcm9kdWN0X2lkLFxyXG4gICAgICAgICAgICBuYW1lOiB0aXRsZSxcclxuICAgICAgICAgICAgc3BlY2lhbDogc3BlY2lhbF9wcmljZSxcclxuICAgICAgICAgICAgcXVhbnRpdHk6IHByb2R1Y3RfcXVhbnRpdHksXHJcbiAgICAgICAgICAgIG9wdGlvbnM6IGNhcnRfb3B0aW9ucyxcclxuICAgICAgICAgICAgcHJpY2U6IHByb2R1Y3RfcHJpY2UsXHJcbiAgICAgICAgICAgIHJlbW92ZTogYCR7cmVtb3ZlX2lkfS0ke2dlbmVyYXRlVW5pcXVlVWlpZCgpfWAsXHJcbiAgICAgICAgICAgIGNhcnRJdGVtSWQ6IGAke3JlbW92ZV9pZH0tJHtnZW5lcmF0ZVVuaXF1ZVVpaWQoKX1gLFxyXG4gICAgICAgICAgICBvcmlnaW5hbFRheDogb3JpZ2luYWxQcm9kdWN0VGF4LFxyXG4gICAgICAgICAgICB0YXg6IG9yaWdpbmFsUHJvZHVjdFRheCxcclxuICAgICAgICAgICAgdGF4X2xhYmVsOiBwcm9kdWN0X3RheF9sYWJlbCxcclxuICAgICAgICAgICAgdGF4X2NsYXNzOiBwcm9kdWN0LnRheF9jbGFzcyxcclxuICAgICAgICAgICAgY2F0ZWdvcmllczogcHJvZHVjdC5jYXRlZ29yaWVzLFxyXG4gICAgICAgICAgICB0b3RhbDogcHJvZHVjdF90b3RhbCxcclxuICAgICAgICAgICAgdWY6IHVmX3ByaWNlLFxyXG4gICAgICAgICAgICB3ZWlnaHQ6IHByb2R1Y3Qud2VpZ2h0ID8gcHJvZHVjdC53ZWlnaHQgOiAwLFxyXG4gICAgICAgICAgICBsZW5ndGg6IHByb2R1Y3QubGVuZ3RoID8gcHJvZHVjdC5sZW5ndGggOiAwLFxyXG4gICAgICAgICAgICB3aWR0aDogcHJvZHVjdC53aWR0aCA/IHByb2R1Y3Qud2lkdGggOiAwLFxyXG4gICAgICAgICAgICBoZWlnaHQ6IHByb2R1Y3QuaGVpZ2h0ID8gcHJvZHVjdC5oZWlnaHQgOiAwLFxyXG4gICAgICAgICAgICBib3VnaHRXZWlnaHQ6IGJvdWdodFdlaWdodCxcclxuICAgICAgICAgICAgdWZfdG90YWw6IHVmX3Byb2R1Y3RfdG90YWwsXHJcbiAgICAgICAgICAgIHZpcnR1YWw6IGlzdmlydHVhbCxcclxuICAgICAgICAgICAgdHlwZTogcHJvZHVjdC50eXBlLFxyXG4gICAgICAgICAgICB3ZWlnaHRfdW5pdDogcHJvZHVjdC53ZWlnaHRfdW5pdCA/IHByb2R1Y3Qud2VpZ2h0X3VuaXQgOiAwLFxyXG4gICAgICAgICAgICBkaW1lbnNpb25fdW5pdDogcHJvZHVjdC5kaW1lbnNpb25fdW5pdCA/IHByb2R1Y3QuZGltZW5zaW9uX3VuaXQgOiAwLFxyXG4gICAgICAgICAgICBtZXRhOiBwcm9fZGF0YS5tZXRhLFxyXG4gICAgICAgIH07XHJcblxyXG5cclxuICAgICAgICBwcm9kdWN0RGF0YSA9IGFwcGx5RmlsdGVycyhcclxuICAgICAgICAgICAgQUREX01FVEFfREFUQV9JTl9QT1NfQ0FSVCxcclxuICAgICAgICAgICAgcHJvZHVjdERhdGEsXHJcbiAgICAgICAgICAgIHByb2R1Y3RfZGF0YSxcclxuICAgICAgICAgICAgcHJvZHVjdCxcclxuICAgICAgICAgICAgcHJvX2RhdGEsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgZG9BY3Rpb24oXHJcbiAgICAgICAgICAgIFBFUkZPUk1fQUNUSU9OX0lOX1BPU19DQVJULFxyXG4gICAgICAgICAgICBwcm9kdWN0RGF0YSxcclxuICAgICAgICAgICAgcHJvZHVjdCxcclxuICAgICAgICAgICAgcHJvX2RhdGEsXHJcbiAgICAgICAgICAgIHJlbW92ZV9pZCxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICB2YXIgYXJyYXlfcHVzaGVyID0gcHJvZHVjdF9kYXRhLmNvbmNhdChwcm9kdWN0RGF0YSk7XHJcbiAgICAgICAgLy8gb3IgbWFrZSBhIG5ldyBvbmVcclxuICAgICAgICB2YXIgY2FydF9kYXRhID0ge1xyXG4gICAgICAgICAgICBpZDogY3VycmVudF9jYXJ0LFxyXG4gICAgICAgICAgICBjYXJ0X2lkOiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICAgIGNhcnQ6IGFycmF5X3B1c2hlcixcclxuICAgICAgICB9O1xyXG4gICAgfVxyXG4gICAgbGV0IGlzX2NhcnRfcHV0ID0gYXBwbHlGaWx0ZXJzKFdLV0NQT1NfUEVSRk9STV9JU19DQVJUX1BVVCwgdHJ1ZSk7XHJcblxyXG4gICAgaWYgKGlzX2NhcnRfcHV0KSB7XHJcbiAgICAgICAgY2FydF9kYXRhID0gYXBwbHlGaWx0ZXJzKFxyXG4gICAgICAgICAgICBXS1dDUE9TX01PRElGWV9DQVJUX0RBVEFfQkVGT1JFX1BVVF9PTl9DQVJULFxyXG4gICAgICAgICAgICBjYXJ0X2RhdGEsXHJcbiAgICAgICAgICAgIHByb2R1Y3REYXRhLFxyXG4gICAgICAgICAgICBwcm9kdWN0X2RhdGEsXHJcbiAgICAgICAgICAgIHByb2R1Y3QsXHJcbiAgICAgICAgICAgIHByb19kYXRhLFxyXG4gICAgICAgICAgICByZW1vdmVfaWQsXHJcbiAgICAgICAgKTtcclxuXHJcbiAgICAgICAgZGF0YWJhc2UucG9zX2NhcnRcclxuICAgICAgICAgICAgLnB1dChjYXJ0X2RhdGEpXHJcbiAgICAgICAgICAgIC5jYXRjaChcIkRhdGFFcnJvclwiLCAoZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgLy8gRmFpbGVkIHdpdGggRGF0YUVycm9yXHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKFwiRGF0YSBlcnJvcjogXCIgKyBlLm1lc3NhZ2UpO1xyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAuY2F0Y2goRXJyb3IsIChlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAvLyBBbnkgb3RoZXIgZXJyb3IgZGVyaXZlZCBmcm9tIHN0YW5kYXJkIEVycm9yXHJcbiAgICAgICAgICAgICAgICBjb25zb2xlLmVycm9yKFwiRXJyb3I6IFwiICsgZS5tZXNzYWdlKTtcclxuICAgICAgICAgICAgfSlcclxuICAgICAgICAgICAgLmNhdGNoKChlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAvLyBPdGhlciBlcnJvciBzdWNoIGFzIGEgc3RyaW5nIHdhcyB0aHJvd25cclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoZSk7XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgfVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gbG9hZENhcnRQcm9kdWN0cyhjdXJyZW50X2NhcnQpIHtcclxuICAgIHJldHVybiBkYXRhYmFzZVxyXG4gICAgICAgIC50YWJsZShcInBvc19jYXJ0XCIpXHJcbiAgICAgICAgLndoZXJlKFwiY2FydF9pZFwiKVxyXG4gICAgICAgIC5lcXVhbHMoY3VycmVudF9jYXJ0KVxyXG4gICAgICAgIC50b0FycmF5KCk7XHJcbn1cclxuXHJcbmV4cG9ydCBjb25zdCBSZW1vdmVDYXJ0ID0gKGNhcnRfaWQsIG5ld19jYXJ0X2lkKSA9PiAoZGlzcGF0Y2gsIGdldFN0YXRlKSA9PiB7XHJcbiAgICBpZiAobmV3X2NhcnRfaWQgIT0gXCJcIikge1xyXG4gICAgICAgIGRhdGFiYXNlXHJcbiAgICAgICAgICAgIC50YWJsZShcInBvc19jYXJ0XCIpXHJcbiAgICAgICAgICAgIC53aGVyZShcImNhcnRfaWRcIilcclxuICAgICAgICAgICAgLmVxdWFscyhwYXJzZUludChjYXJ0X2lkKSlcclxuICAgICAgICAgICAgLmRlbGV0ZSgpXHJcbiAgICAgICAgICAgIC50aGVuKChyZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgaWYgKG5ld19jYXJ0X2lkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZGF0YWJhc2VcclxuICAgICAgICAgICAgICAgICAgICAgICAgLnRhYmxlKFwicG9zX2NhcnRcIilcclxuICAgICAgICAgICAgICAgICAgICAgICAgLnRvQXJyYXkoKVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAudGhlbigoZGJjYXJ0KSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGJjYXJ0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID0gZ2V0X2NhcnRfdG90YWwoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRiY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0U3RhdGUoKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogZGJjYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ZldGNoaW5nOiAxLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogZmluYWxfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID0gZ2V0X2VtcHR5X2NhcnRfdG90YWwoKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Q6IFwiXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoKHNldENhcnRQcm9kdWN0cyhjYXJ0KSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgZGF0YWJhc2VcclxuICAgICAgICAgICAgLnRhYmxlKFwicG9zX2NhcnRcIilcclxuICAgICAgICAgICAgLndoZXJlKFwiY2FydF9pZFwiKVxyXG4gICAgICAgICAgICAuZXF1YWxzKHBhcnNlSW50KGNhcnRfaWQpKVxyXG4gICAgICAgICAgICAuZGVsZXRlKClcclxuICAgICAgICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiB7fSk7XHJcbiAgICB9XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgR2V0QWxsQ2FydERCID0gKCkgPT4ge1xyXG4gICAgcmV0dXJuIGRhdGFiYXNlLnBvc19jYXJ0LnRvQXJyYXkoKS50aGVuKChyZXMpID0+IHtcclxuICAgICAgICByZXR1cm4gcmVzO1xyXG4gICAgfSk7XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgUmVtb3ZlQ2FydFByb2R1Y3QgPVxyXG4gICAgKGN1cnJlbnRfY2FydCwgcmVtb3ZlX2lkLCBtb2RpZmllZFdlaWdodCA9IFwiXCIsIHByb2R1Y3RfbmFtZSA9IFwiXCIpID0+XHJcbiAgICAoZGlzcGF0Y2gsIGdldFN0YXRlKSA9PiB7XHJcbiAgICAgICAgaWYgKHJlbW92ZV9pZCkge1xyXG4gICAgICAgICAgICBsZXQgcmVzID0gZGF0YWJhc2VcclxuICAgICAgICAgICAgICAgIC50YWJsZShcInBvc19jYXJ0XCIpXHJcbiAgICAgICAgICAgICAgICAud2hlcmUoXCJjYXJ0X2lkXCIpXHJcbiAgICAgICAgICAgICAgICAuZXF1YWxzKGN1cnJlbnRfY2FydClcclxuICAgICAgICAgICAgICAgIC50b0FycmF5KClcclxuICAgICAgICAgICAgICAgIC50aGVuKChyZXNwb25zZSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmIChyZXNwb25zZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVzcG9uc2VbMF0uY2FydCAhPSB1bmRlZmluZWQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCByZW1vdmVyID0gcmVzcG9uc2VbMF0uY2FydDtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZW1vdmVyID0gYXBwbHlGaWx0ZXJzKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIEZJTFRFUl9SRU1PVkVfQ0FSVF9QUk9EVUNULFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlbW92ZXIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVtb3ZlX2lkLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfb2JqZWN0ID0gcmVtb3Zlci5maWx0ZXIoKGl0ZW0pID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGl0ZW0ucmVtb3ZlID09IHJlbW92ZV9pZCAmJlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RpZmllZFdlaWdodCA9PSBpdGVtLmJvdWdodFdlaWdodFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZmluYWxfb2JqZWN0KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgVXBkYXRlX0NhcnQoZmluYWxfb2JqZWN0LCBjdXJyZW50X2NhcnQpLnRoZW4oXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uICh1cGRhdGVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAodXBkYXRlZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxvYWRDYXJ0UHJvZHVjdHMoY3VycmVudF9jYXJ0KS50aGVuKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoZGJjYXJ0KSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGJjYXJ0WzBdLmNhcnQubGVuZ3RoKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0X2NhcnRfdG90YWwoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYmNhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRTdGF0ZSgpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogZGJjYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ZldGNoaW5nOiAxLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogZmluYWxfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHN0YXRlID0gZ2V0U3RhdGUoKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS5kaXNjb3VudC5saXN0XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAubGVuZ3RoICE9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1bmRlZmluZWQgJiZcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGUuZGlzY291bnQubGlzdFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLmxlbmd0aCA+IDBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGUuZGlzY291bnQubGlzdC5mb3JFYWNoKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKG9iaikgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0ID09XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9iai5jYXJ0X2lkXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9iai5kaXNjb3VudCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7fTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0X2VtcHR5X2NhcnRfdG90YWwoKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Q6IFwiXCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldENhcnRQcm9kdWN0cyhjYXJ0KSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG4gICAgfTtcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBVcGRhdGVfQ2FydChmaW5hbF9vYmplY3QsIGN1cnJlbnRfY2FydCkge1xyXG4gICAgcmV0dXJuIGRhdGFiYXNlXHJcbiAgICAgICAgLnRhYmxlKFwicG9zX2NhcnRcIilcclxuICAgICAgICAud2hlcmUoXCJjYXJ0X2lkXCIpXHJcbiAgICAgICAgLmVxdWFscyhjdXJyZW50X2NhcnQpXHJcbiAgICAgICAgLm1vZGlmeSh7XHJcbiAgICAgICAgICAgIGNhcnQ6IGZpbmFsX29iamVjdCxcclxuICAgICAgICB9KTtcclxufVxyXG5cclxuZXhwb3J0IGNvbnN0IE1vZGlmeUhvbGRDYXJ0ID0gKGN1cnJlbnRfY2FydCkgPT4gKGRpc3BhdGNoLCBnZXRTdGF0ZSkgPT4ge1xyXG4gICAgbGV0IGNhcnRfb2JqID0ge1xyXG4gICAgICAgIGlkOiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgY2FydF9pZDogY3VycmVudF9jYXJ0LFxyXG4gICAgICAgIGNhcnQ6IFwiXCIsXHJcbiAgICB9O1xyXG5cclxuICAgIGRhdGFiYXNlXHJcbiAgICAgICAgLnRhYmxlKFwicG9zX2NhcnRcIilcclxuICAgICAgICAuYWRkKGNhcnRfb2JqKVxyXG4gICAgICAgIC50aGVuKChyZXMpID0+IHtcclxuICAgICAgICAgICAgaWYgKHJlcykge1xyXG4gICAgICAgICAgICAgICAgbGV0IGZpbmFsX3RvdGFsID0gZ2V0X2VtcHR5X2NhcnRfdG90YWwoKTtcclxuXHJcbiAgICAgICAgICAgICAgICBsZXQgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICBsaXN0OiBcIlwiLFxyXG4gICAgICAgICAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDEsXHJcbiAgICAgICAgICAgICAgICAgICAgdG90YWw6IGZpbmFsX3RvdGFsLFxyXG4gICAgICAgICAgICAgICAgfTtcclxuXHJcbiAgICAgICAgICAgICAgICBkaXNwYXRjaChzZXRDYXJ0UHJvZHVjdHMoY2FydCkpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgTW9kaWZ5Q2FydCA9XHJcbiAgICAoXHJcbiAgICAgICAgcXR5LFxyXG4gICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICBwcm9kdWN0X2lkLFxyXG4gICAgICAgIHZhcl9pZCA9IFwiXCIsXHJcbiAgICAgICAgbW9kaWZpZWRQcmljZSA9IFwiXCIsXHJcbiAgICAgICAgbW9kaWZpZWRXZWlnaHQgPSBcIlwiLFxyXG4gICAgICAgIHByb2R1Y3RfbmFtZSA9IFwiXCIsXHJcbiAgICAgICAgbW9kaWZpZWRRdWFudGl0eSA9IFwiXCIsXHJcbiAgICAgICAgbm90ZSA9IFwiXCIsXHJcbiAgICAgICAgY2FydEl0ZW1JZCA9ICcnLFxyXG4gICAgKSA9PlxyXG5cclxuICAgICAgICAoZGlzcGF0Y2gsIGdldFN0YXRlKSA9PiB7XHJcblxyXG4gICAgICAgIGlmIChwcm9kdWN0X2lkKSB7XHJcbiAgICAgICAgICAgIGRhdGFiYXNlXHJcbiAgICAgICAgICAgICAgICAudGFibGUoXCJwb3NfcHJvZHVjdHNcIilcclxuICAgICAgICAgICAgICAgIC53aGVyZShcInByb2R1Y3RfaWRcIilcclxuICAgICAgICAgICAgICAgIC5lcXVhbHMocHJvZHVjdF9pZClcclxuICAgICAgICAgICAgICAgIC50b0FycmF5KClcclxuICAgICAgICAgICAgICAgIC50aGVuKChkYnByb2R1Y3RzKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKGRicHJvZHVjdHMgJiYgdHlwZW9mIGRicHJvZHVjdHNbMF0gIT09IFwidW5kZWZpbmVkXCIpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgbG9hZENhcnRQcm9kdWN0cyhjdXJyZW50X2NhcnQpLnRoZW4oKGRhdGEpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChkYXRhLmxlbmd0aCA8PSAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIHNlbmRfZGF0YSA9IFtdO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgc2VuZF9kYXRhID0gZGF0YTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBwcm9kdWN0X2RhdGEgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2VuZF9kYXRhOiBzZW5kX2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0OiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmlydHVhbF9wcm9kdWN0OiBkYnByb2R1Y3RzWzBdLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1YW50aXR5OiBxdHksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyX2lkOiB2YXJfaWQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9kaWZpZWRQcmljZTogbW9kaWZpZWRQcmljZSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RpZmllZFdlaWdodDogbW9kaWZpZWRXZWlnaHQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9uYW1lOiBwcm9kdWN0X25hbWUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW9kaWZpZWRRdWFudGl0eTogbW9kaWZpZWRRdWFudGl0eSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaDogZGlzcGF0Y2gsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGU6IGdldFN0YXRlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vdGU6IG5vdGUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FydEl0ZW1JZDogY2FydEl0ZW1JZCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhID0gYXBwbHlGaWx0ZXJzKFdLV0NQT1NfTUFOQUdFX1BST0RVQ1RfTUVUQV9JTl9DQVJULCBwcm9kdWN0X2RhdGEpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YSA9IGFwcGx5RmlsdGVycyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBBRERfQURESVRJT05BTF9LRVlfSU5fUFJPRFVDVF9EQVRBLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYnByb2R1Y3RzLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgcmVzdWx0ID0gTW9kaWZ5UHJvZHVjdFRvSW5kZXhEYihwcm9kdWN0X2RhdGEpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKGN1cnJlbnRfY2FydCkudGhlbigoY2RhdGEpID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNkYXRhKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfdG90YWwgPSBnZXRfY2FydF90b3RhbChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXRTdGF0ZSgpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ZldGNoaW5nOiAxLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfdG90YWwgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldF9lbXB0eV9jYXJ0X3RvdGFsKCk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIGNhcnQgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbGlzdDogY2RhdGEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b3RhbDogZmluYWxfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkaXNwYXRjaChzZXRDYXJ0UHJvZHVjdHMoY2FydCkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBsb2FkQ2FydFByb2R1Y3RzKGN1cnJlbnRfY2FydCkudGhlbigoZGF0YSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGRhdGEubGVuZ3RoIDw9IDApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgc2VuZF9kYXRhID0gW107XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBzZW5kX2RhdGEgPSBkYXRhO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbGV0IHByb2R1Y3RfZGF0YSA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZW5kX2RhdGE6IHNlbmRfZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW50X2NhcnQ6IGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aXJ0dWFsX3Byb2R1Y3Q6IHByb2R1Y3RfaWQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcXVhbnRpdHk6IHF0eSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXJfaWQ6IHZhcl9pZCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RpZmllZFByaWNlOiBtb2RpZmllZFByaWNlLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG1vZGlmaWVkV2VpZ2h0OiBtb2RpZmllZFdlaWdodCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X25hbWU6IHByb2R1Y3RfbmFtZSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb2RpZmllZFF1YW50aXR5OiBtb2RpZmllZFF1YW50aXR5LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoOiBkaXNwYXRjaCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZTogZ2V0U3RhdGUsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2FydEl0ZW1JZDogY2FydEl0ZW1JZCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhID0gYXBwbHlGaWx0ZXJzKFdLV0NQT1NfTUFOQUdFX1BST0RVQ1RfTUVUQV9JTl9DQVJULCBwcm9kdWN0X2RhdGEpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCByZXN1bHQgPSBNb2RpZnlQcm9kdWN0VG9JbmRleERiKHByb2R1Y3RfZGF0YSk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlc3VsdCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxvYWRDYXJ0UHJvZHVjdHMoY3VycmVudF9jYXJ0KS50aGVuKChjZGF0YSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY2RhdGEpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF90b3RhbCA9IGdldF9jYXJ0X3RvdGFsKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNkYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldFN0YXRlKCksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhciBjYXJ0ID0ge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxpc3Q6IGNkYXRhLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDEsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG90YWw6IGZpbmFsX3RvdGFsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF90b3RhbCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0X2VtcHR5X2NhcnRfdG90YWwoKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgY2FydCA9IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsaXN0OiBjZGF0YSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0ZldGNoaW5nOiAxLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvdGFsOiBmaW5hbF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BhdGNoKHNldENhcnRQcm9kdWN0cyhjYXJ0KSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgIH07XHJcblxyXG5mdW5jdGlvbiBNb2RpZnlQcm9kdWN0VG9JbmRleERiKHByb19kYXRhKSB7XHJcbiAgICB2YXIgcHJvZHVjdHMgPSBwcm9fZGF0YS5zZW5kX2RhdGE7XHJcbiAgICB2YXIgY3VycmVudF9jYXJ0ID0gcHJvX2RhdGEuY3VycmVudF9jYXJ0O1xyXG4gICAgdmFyIHByb2R1Y3QgPSBwcm9fZGF0YS52aXJ0dWFsX3Byb2R1Y3Q7XHJcbiAgICB2YXIgcXR5ID0gcHJvX2RhdGEucXVhbnRpdHkgPyBwYXJzZUludChwcm9fZGF0YS5xdWFudGl0eSkgOiBcIlwiO1xyXG4gICAgdmFyIHZhcl9pZCA9IHByb19kYXRhLnZhcl9pZCA/IHByb19kYXRhLnZhcl9pZCA6IFwiXCI7XHJcbiAgICB2YXIgbW9kaWZpZWRQcmljZSA9XHJcbiAgICAgICAgcHJvX2RhdGEubW9kaWZpZWRQcmljZSB8fCAwID09PSBwcm9fZGF0YS5tb2RpZmllZFByaWNlXHJcbiAgICAgICAgICAgID8gcHJvX2RhdGEubW9kaWZpZWRQcmljZVxyXG4gICAgICAgICAgICA6IFwiXCI7XHJcbiAgICB2YXIgbW9kaWZpZWRXZWlnaHQgPSBwcm9fZGF0YS5tb2RpZmllZFdlaWdodCA/IHByb19kYXRhLm1vZGlmaWVkV2VpZ2h0IDogXCJcIjtcclxuICAgIHZhciBwcm9kdWN0X25hbWUgPSBwcm9fZGF0YS5wcm9kdWN0X25hbWUgPyBwcm9fZGF0YS5wcm9kdWN0X25hbWUgOiBcIlwiO1xyXG4gICAgdmFyIG1vZGlmaWVkUXVhbnRpdHkgPSBwcm9fZGF0YS5tb2RpZmllZFF1YW50aXR5XHJcbiAgICAgICAgPyBwcm9fZGF0YS5tb2RpZmllZFF1YW50aXR5XHJcbiAgICAgICAgOiBcIlwiO1xyXG4gICAgdmFyIGN1cnJlbnRfY2FydF9sZW5ndGggPSBPYmplY3Qua2V5cyhwcm9kdWN0c1swXS5jYXJ0KS5sZW5ndGg7XHJcbiAgICB2YXIgcHJvZHVjdF9kYXRhID0gcHJvZHVjdHNbMF0uY2FydDtcclxuICAgIHZhciBwcm9kdWN0X2luZGV4ID0gcHJvZHVjdDtcclxuICAgIHZhciBkaXNjb3VudF9wZXJjZW50YWdlID0gMDtcclxuICAgIGxldCBwcm9kdWN0V2VpZ2h0ID0gMDtcclxuICAgIGxldCB3ZWlnaHRfZGlzY291bnRfcGVyY2VudGFnZSA9IDA7XHJcbiAgICB2YXIgc2luZ2xlX3RheCA9IDA7XHJcbiAgICB2YXIgcmVtb3ZlX2lkID0gXCJcIjtcclxuICAgIGxldCBjYXJ0SXRlbUlkID0gcHJvX2RhdGEuY2FydEl0ZW1JZDtcclxuXHJcbiAgICBpZiAodHlwZW9mIHByb2R1Y3QgPT09IFwib2JqZWN0XCIpIHtcclxuICAgICAgICBwcm9kdWN0X2luZGV4ID0gcHJvZHVjdC5wcm9kdWN0X2lkO1xyXG4gICAgfVxyXG4gICAgdmFyIHN5bWJvbF9wb3NpdGlvbiA9IFwiTFwiO1xyXG4gICAgaWYgKHByb2R1Y3RzLmxlbmd0aCA8PSAwKSB7XHJcbiAgICAgICAgcHJvZHVjdF9kYXRhID0gW107XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAgIHByb2R1Y3RfZGF0YSA9IEFycmF5LmZyb20ocHJvZHVjdHNbMF0uY2FydCk7XHJcbiAgICB9XHJcblxyXG5cclxuICAgIGlmIChjdXJyZW50X2NhcnRfbGVuZ3RoKSB7XHJcbiAgICAgICAgZm9yICh2YXIgbCA9IDA7IGwgPCBwcm9kdWN0c1swXS5jYXJ0Lmxlbmd0aDsgbCsrKSB7XHJcbiAgICAgICAgICAgIHJlbW92ZV9pZCA9IHByb2R1Y3RfZGF0YVtsXVtcInJlbW92ZVwiXTtcclxuXHJcbiAgICAgICAgICAgIGRvQWN0aW9uKEFERF9BRERJVElPTkFMX0tFWV9JTl9EQiwgcHJvX2RhdGEsIHJlbW92ZV9pZCwgY2FydEl0ZW1JZCk7XHJcblxyXG4gICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJ2aXJ0dWFsXCJdID09IHRydWUgJiZcclxuICAgICAgICAgICAgICAgIGNhcnRJdGVtSWQgPT0gcHJvZHVjdF9kYXRhW2xdW1wiY2FydEl0ZW1JZFwiXVxyXG4gICAgICAgICAgICApIHtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAobW9kaWZpZWRRdWFudGl0eSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInF1YW50aXR5XCJdID0gbW9kaWZpZWRRdWFudGl0eTtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1wicXVhbnRpdHlcIl0gPSBxdHk7XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKHByb2R1Y3RfZGF0YVtsXVtcInF1YW50aXR5XCJdIDwgMSkge1xyXG4gICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF9vYmplY3QgPSBwcm9kdWN0X2RhdGEuZmlsdGVyKChpdGVtKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBpdGVtLnByb2R1Y3RfaWQgIT0gcHJvZHVjdF9pbmRleDtcclxuICAgICAgICAgICAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgVXBkYXRlX0NhcnQoZmluYWxfb2JqZWN0LCBjdXJyZW50X2NhcnQpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGlmICghIW1vZGlmaWVkUHJpY2UgfHwgMCA8PSBwYXJzZUZsb2F0KG1vZGlmaWVkUHJpY2UpKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1widWZcIl0gPSBtb2RpZmllZFByaWNlO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInVmX3RvdGFsXCJdID0gcGFyc2VGbG9hdChcclxuICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJxdWFudGl0eVwiXSAqIHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdLFxyXG4gICAgICAgICAgICAgICAgKS50b0ZpeGVkKDIpO1xyXG5cclxuICAgICAgICAgICAgICAgIGRpc2NvdW50X3BlcmNlbnRhZ2UgPVxyXG4gICAgICAgICAgICAgICAgICAgICgocHJvZHVjdF9kYXRhW2xdW1wic3BlY2lhbFwiXSAtIHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdKSAqXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDEwMCkgL1xyXG4gICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInNwZWNpYWxcIl07XHJcblxyXG4gICAgICAgICAgICAgICAgc2luZ2xlX3RheCA9IHBhcnNlRmxvYXQocHJvZHVjdF9kYXRhW2xdW1wib3JpZ2luYWxUYXhcIl0pO1xyXG5cclxuICAgICAgICAgICAgICAgIHNpbmdsZV90YXggLT0gKGRpc2NvdW50X3BlcmNlbnRhZ2UgKiBzaW5nbGVfdGF4KSAvIDEwMDtcclxuXHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJwcmljZVwiXSA9IHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdIC0gc2luZ2xlX3RheDtcclxuXHJcbiAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJ0YXhcIl0gPVxyXG4gICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInF1YW50aXR5XCJdICogc2luZ2xlX3RheDtcclxuXHJcbiAgICAgICAgICAgICAgICBpZiAoc3ltYm9sX3Bvc2l0aW9uID09IFwiTFwiKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1widG90YWxcIl0gPSBwcm9kdWN0X2RhdGFbbF1bXCJ1Zl90b3RhbFwiXTtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1widG90YWxcIl0gPSBwcm9kdWN0X2RhdGFbbF1bXCJ1Zl90b3RhbFwiXTtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICBjYXJ0SXRlbUlkID09IHByb2R1Y3RfZGF0YVtsXVtcImNhcnRJdGVtSWRcIl1cclxuICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgIHNpbmdsZV90YXggPSBwYXJzZUZsb2F0KHByb2R1Y3Qub3JpZ2luYWxUYXgpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICBpZiAobW9kaWZpZWRXZWlnaHQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdFdlaWdodCA9IHByb2R1Y3Qud2VpZ2h0O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB3ZWlnaHRfZGlzY291bnRfcGVyY2VudGFnZSA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAoKHByb2R1Y3RXZWlnaHQgLSBtb2RpZmllZFdlaWdodCkgKiAxMDApIC9cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RXZWlnaHQ7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3Quc3BlY2lhbCAtPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKHdlaWdodF9kaXNjb3VudF9wZXJjZW50YWdlICogcHJvZHVjdC5zcGVjaWFsKSAvXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAxMDA7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNpbmdsZV90YXggLT1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICh3ZWlnaHRfZGlzY291bnRfcGVyY2VudGFnZSAqIHNpbmdsZV90YXgpIC8gMTAwO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKCEhbW9kaWZpZWRQcmljZSB8fCAwIDw9IHBhcnNlRmxvYXQobW9kaWZpZWRQcmljZSkpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1widWZcIl0gPSBtb2RpZmllZFByaWNlO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgZGlzY291bnRfcGVyY2VudGFnZSA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICgocHJvZHVjdF9kYXRhW2xdW1wic3BlY2lhbFwiXSAtIHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdKSAqXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAxMDApIC9cclxuICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1wic3BlY2lhbFwiXTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgc2luZ2xlX3RheCAtPSAoZGlzY291bnRfcGVyY2VudGFnZSAqIHNpbmdsZV90YXgpIC8gMTAwO1xyXG5cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHZhcl9pZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBzaW5nbGVfdGF4ID0gcHJvZHVjdF9kYXRhW2xdW1wib3B0aW9uc1wiXVtcIm9yaWdpbmFsVGF4XCJdO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG1vZGlmaWVkUHJpY2UpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdID0gbW9kaWZpZWRQcmljZTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgZGlzY291bnRfcGVyY2VudGFnZSA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAoKHByb2R1Y3RfZGF0YVtsXVtcInNwZWNpYWxcIl0gLVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdKSAqXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgMTAwKSAvXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJzcGVjaWFsXCJdO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgc2luZ2xlX3RheCAtPSAoZGlzY291bnRfcGVyY2VudGFnZSAqIHNpbmdsZV90YXgpIC8gMTAwO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHByb2R1Y3RfZGF0YVtsXVtcIm9wdGlvbnNcIl0udmFyX2lkID09IHZhcl9pZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFyIG9wdGlvbl9zdG9jayA9IDA7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgalF1ZXJ5LmVhY2goXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdC52YXJpYXRpb25zLnZhcmlhdGlvbixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbiAoaSwgdmFsKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmICh2YWwudmFyX2lkID09IHZhcl9pZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uX3N0b2NrID0gdmFsLnN0b2NrO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG1vZGlmaWVkUXVhbnRpdHkpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob3B0aW9uX3N0b2NrIDwgbW9kaWZpZWRRdWFudGl0eSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b2FzdC5lcnJvcihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGAke3RyYW5zbGF0aW9uLm5vX3N0b2NrX2F2YWlsYWJsZX0gJHt0cmFuc2xhdGlvbi5mb3J9IC0gJHtwcm9kdWN0LnRpdGxlfSBvbmVgLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkOiBcIndrd2Nwb3Mtbm8tc3RvY2stYXZhaWxhYmxlLWZvci1wcm9kdWN0XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInF1YW50aXR5XCJdID0gbW9kaWZpZWRRdWFudGl0eTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG9wdGlvbl9zdG9jayA8IHF0eSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0b2FzdC5lcnJvcihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGAke3RyYW5zbGF0aW9uLm5vX3N0b2NrX2F2YWlsYWJsZX0gJHt0cmFuc2xhdGlvbi5mb3J9IC0gJHtwcm9kdWN0LnRpdGxlfSB0d29gLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlkOiBcIndrd2Nwb3Mtbm8tc3RvY2stYXZhaWxhYmxlLWZvci1wcm9kdWN0XCIsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInF1YW50aXR5XCJdID0gcXR5O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInRheFwiXSA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1wicXVhbnRpdHlcIl0gKiBzaW5nbGVfdGF4O1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChwcm9kdWN0X2RhdGFbbF1bXCJxdWFudGl0eVwiXSA8IDEpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBsZXQgZmluYWxfb2JqZWN0ID0gcHJvZHVjdF9kYXRhLmZpbHRlcihcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKGl0ZW0pID0+IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBpdGVtLnByb2R1Y3RfaWQgIT0gcHJvZHVjdF9pbmRleDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIFVwZGF0ZV9DYXJ0KGZpbmFsX29iamVjdCwgY3VycmVudF9jYXJ0KTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChtb2RpZmllZFdlaWdodCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdFdlaWdodCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1wib3B0aW9uc1wiXVtcIndlaWdodFwiXTtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdlaWdodF9kaXNjb3VudF9wZXJjZW50YWdlID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoKHByb2R1Y3RXZWlnaHQgLSBtb2RpZmllZFdlaWdodCkgKiAxMDApIC9cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0V2VpZ2h0O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2luZ2xlX3RheCAtPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICh3ZWlnaHRfZGlzY291bnRfcGVyY2VudGFnZSAqIHNpbmdsZV90YXgpIC8gMTAwO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJvcHRpb25zXCJdW1widGF4XCJdID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInF1YW50aXR5XCJdICogc2luZ2xlX3RheDtcclxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG1vZGlmaWVkUXVhbnRpdHkpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LnN0b2NrIDwgbW9kaWZpZWRRdWFudGl0eSAmJlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3Quc3RvY2sgIT0gLTFcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRvYXN0LmVycm9yKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBgJHt0cmFuc2xhdGlvbi5ub19zdG9ja19hdmFpbGFibGV9ICR7dHJhbnNsYXRpb24uZm9yfSAtICR7cHJvZHVjdC50aXRsZX0gdGhyZWVgLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZDogXCJ3a3djcG9zLW5vLXN0b2NrLWF2YWlsYWJsZS1mb3ItcHJvZHVjdFwiLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZHVyYXRpb246IGdldFRvYXN0RHVyYXRpb24oKSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJxdWFudGl0eVwiXSA9IG1vZGlmaWVkUXVhbnRpdHk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAocHJvZHVjdC5zdG9jayA8IHF0eSAmJiBwcm9kdWN0LnN0b2NrICE9IC0xKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdG9hc3QuZXJyb3IoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGAke3RyYW5zbGF0aW9uLm5vX3N0b2NrX2F2YWlsYWJsZX0gJHt0cmFuc2xhdGlvbi5mb3J9IC0gJHtwcm9kdWN0LnRpdGxlfSBmb3VyYCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWQ6IFwid2t3Y3Bvcy1uby1zdG9jay1hdmFpbGFibGUtZm9yLXByb2R1Y3RcIixcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBnZXRUb2FzdER1cmF0aW9uKCksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1wicXVhbnRpdHlcIl0gPSBxdHk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChwcm9kdWN0X2RhdGFbbF1bXCJxdWFudGl0eVwiXSA8IDEpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBmaW5hbF9vYmplY3QgPSBwcm9kdWN0X2RhdGEuZmlsdGVyKChpdGVtKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGl0ZW0ucHJvZHVjdF9pZCAhPSBwcm9kdWN0X2luZGV4O1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgVXBkYXRlX0NhcnQoZmluYWxfb2JqZWN0LCBjdXJyZW50X2NhcnQpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJyZWFrO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJ0YXhcIl0gPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1wicXVhbnRpdHlcIl0gKiBzaW5nbGVfdGF4O1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdF9kYXRhW2xdW1widWZfdG90YWxcIl0gPSBwYXJzZUZsb2F0KFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJxdWFudGl0eVwiXSAqIHByb2R1Y3RfZGF0YVtsXVtcInVmXCJdLFxyXG4gICAgICAgICAgICAgICAgICAgICkudG9GaXhlZCgyKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKHN5bWJvbF9wb3NpdGlvbiA9PSBcIkxcIikge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0X2RhdGFbbF1bXCJ0b3RhbFwiXSA9IHByb2R1Y3RfZGF0YVtsXVtcInVmX3RvdGFsXCJdO1xyXG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3RfZGF0YVtsXVtcInRvdGFsXCJdID0gcHJvZHVjdF9kYXRhW2xdW1widWZfdG90YWxcIl07XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgfVxyXG4gICAgcHJvZHVjdF9kYXRhID0gYXBwbHlGaWx0ZXJzKFxyXG4gICAgICAgIEFERF9NRVRBX0RBVEFfSU5fUE9TX1JFX0NBUlQsXHJcbiAgICAgICAgcHJvZHVjdF9kYXRhLFxyXG4gICAgICAgIHByb2R1Y3QsXHJcbiAgICAgICAgcHJvX2RhdGEsXHJcbiAgICApO1xyXG5cclxuICAgIGRvQWN0aW9uKFxyXG4gICAgICAgIFBFUkZPUk1fQUNUSU9OX0lOX1BPU19SRV9DQVJULFxyXG4gICAgICAgIHByb2R1Y3RfZGF0YSxcclxuICAgICAgICBwcm9kdWN0LFxyXG4gICAgICAgIHByb19kYXRhLFxyXG4gICAgICAgIHJlbW92ZV9pZCxcclxuICAgICk7XHJcblxyXG4gICAgdmFyIGNhcnRfZGF0YSA9IHtcclxuICAgICAgICBpZDogY3VycmVudF9jYXJ0LFxyXG4gICAgICAgIGNhcnRfaWQ6IGN1cnJlbnRfY2FydCxcclxuICAgICAgICBjYXJ0OiBwcm9kdWN0X2RhdGEsXHJcbiAgICB9O1xyXG4gICAgbGV0IGlzX2NhcnRfcHV0ID0gYXBwbHlGaWx0ZXJzKFdLV0NQT1NfUEVSRk9STV9JU19DQVJUX1BVVCwgdHJ1ZSk7XHJcblxyXG4gICAgaWYgKGlzX2NhcnRfcHV0KSB7XHJcbiAgICAgICAgY2FydF9kYXRhID0gYXBwbHlGaWx0ZXJzKFxyXG4gICAgICAgICAgICBXS1dDUE9TX01PRElGWV9DQVJUX0RBVEFfQkVGT1JFX1BVVF9PTl9SRV9DQVJULFxyXG4gICAgICAgICAgICBjYXJ0X2RhdGEsXHJcbiAgICAgICAgICAgIHByb2R1Y3RfZGF0YSxcclxuICAgICAgICAgICAgcHJvZHVjdCxcclxuICAgICAgICAgICAgcHJvX2RhdGEsXHJcbiAgICAgICAgICAgIHJlbW92ZV9pZCxcclxuICAgICAgICApO1xyXG5cclxuICAgICAgICBkYXRhYmFzZS5wb3NfY2FydFxyXG4gICAgICAgICAgICAucHV0KGNhcnRfZGF0YSlcclxuICAgICAgICAgICAgLmNhdGNoKFwiRGF0YUVycm9yXCIsIChlKSA9PiB7XHJcbiAgICAgICAgICAgICAgICAvLyBGYWlsZWQgd2l0aCBEYXRhRXJyb3JcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXCJEYXRhIGVycm9yOiBcIiArIGUubWVzc2FnZSk7XHJcbiAgICAgICAgICAgIH0pXHJcbiAgICAgICAgICAgIC5jYXRjaChFcnJvciwgKGUpID0+IHtcclxuICAgICAgICAgICAgICAgIC8vIEFueSBvdGhlciBlcnJvciBkZXJpdmVkIGZyb20gc3RhbmRhcmQgRXJyb3JcclxuICAgICAgICAgICAgICAgIGNvbnNvbGUuZXJyb3IoXCJFcnJvcjogXCIgKyBlLm1lc3NhZ2UpO1xyXG4gICAgICAgICAgICB9KVxyXG4gICAgICAgICAgICAuY2F0Y2goKGUpID0+IHtcclxuICAgICAgICAgICAgICAgIC8vIE90aGVyIGVycm9yIHN1Y2ggYXMgYSBzdHJpbmcgd2FzIHRocm93blxyXG4gICAgICAgICAgICAgICAgY29uc29sZS5lcnJvcihlKTtcclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgcmV0dXJuIHRydWU7XHJcbiAgICB9XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBnZXRfZW1wdHlfY2FydF90b3RhbCgpIHtcclxuICAgIHZhciBjYXJ0X3RvdGFsID0gcGFyc2VGbG9hdCgwKS50b0ZpeGVkKDIpO1xyXG4gICAgdmFyIGNhcnRfc3VidG90YWwgPSBwYXJzZUZsb2F0KDApLnRvRml4ZWQoMik7XHJcbiAgICB2YXIgdG90YWxfZGlzY291bnQgPSBwYXJzZUZsb2F0KDApLnRvRml4ZWQoMik7XHJcbiAgICB2YXIgdGF4X3RvdGFsID0gcGFyc2VGbG9hdCgwKS50b0ZpeGVkKDIpO1xyXG5cclxuICAgIHZhciB0b3RhbCA9IHtcclxuICAgICAgICBjYXJ0X3N1YnRvdGFsOiBjYXJ0X3N1YnRvdGFsLFxyXG4gICAgICAgIHRheF90b3RhbDogdGF4X3RvdGFsLFxyXG4gICAgICAgIHRvdGFsX2Rpc2NvdW50OiB0b3RhbF9kaXNjb3VudCxcclxuICAgICAgICBjYXJ0X3RvdGFsOiBjYXJ0X3RvdGFsLFxyXG4gICAgfTtcclxuXHJcbiAgICByZXR1cm4gdG90YWw7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBnZXRfY2FydF90b3RhbChkYmNhcnQgPSBcIlwiLCBzdGF0ZSkge1xyXG4gICAgdmFyIHN0YXRlX2NhcnQgPSBcIlwiO1xyXG4gICAgdmFyIGNhcnRfcHJvZHVjdHMgPSBcIlwiO1xyXG5cclxuICAgIGlmIChkYmNhcnQpIHtcclxuICAgICAgICBjYXJ0X3Byb2R1Y3RzID0gZGJjYXJ0O1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgICBzdGF0ZV9jYXJ0ID0gc3RhdGUuY2FydDtcclxuICAgICAgICBjYXJ0X3Byb2R1Y3RzID0gc3RhdGVfY2FydC5saXN0O1xyXG4gICAgfVxyXG5cclxuICAgIHZhciBzdGF0ZV9kaXNjb3VudCA9IHN0YXRlLmRpc2NvdW50Lmxpc3Q7XHJcbiAgICB2YXIgc3RhdGVfdGF4ID0gc3RhdGUudGF4Lmxpc3Q7XHJcblxyXG4gICAgdmFyIHN0YXRlX2NvdXBvbiA9IHN0YXRlLmNvdXBvbi5saXN0O1xyXG4gICAgdmFyIHN0YXRlX3Byb2R1Y3RzID0gc3RhdGUucHJvZHVjdHMubGlzdDtcclxuXHJcbiAgICB2YXIgY3VycmVudF9jYXJ0ID0gc3RhdGUuY3VycmVudF9jYXJ0O1xyXG5cclxuICAgIHZhciBjYXJ0X3RvdGFsID0gMDtcclxuICAgIHZhciB0YXhfdG90YWwgPSAwO1xyXG4gICAgdmFyIHRvdGFsX2Rpc2NvdW50ID0gMDtcclxuXHJcbiAgICB2YXIgdGF4ID0ge307XHJcblxyXG4gICAgdmFyIHBvc19jYXJ0ID0gXCJcIjtcclxuICAgIHZhciB1Zl9jYXJ0X3RvdGFsID0gMDtcclxuICAgIHZhciB1Zl9jYXJ0X3VmX3RvdGFsID0gMDtcclxuICAgIHZhciBjYXJ0X3N1YnRvdGFsID0gMDtcclxuICAgIHZhciB0YXhfYW10ID0gMDtcclxuICAgIHZhciBkaXNjb3VudF90YXggPSAwO1xyXG4gICAgdmFyIGNvdXBvbl90YXggPSAwO1xyXG5cclxuICAgIHZhciBjb3Vwb25fYW1vdW50ID0gMDtcclxuXHJcbiAgICB2YXIgc3ltYm9sX3Bvc2l0aW9uID0gXCJMXCI7XHJcblxyXG4gICAgdmFyIGZpbmFsX2Ftb3VudCA9IDA7XHJcblxyXG4gICAgaWYgKGNhcnRfcHJvZHVjdHMubGVuZ3RoKSB7XHJcbiAgICAgICAgY2FydF9wcm9kdWN0cyA9IGNhcnRfcHJvZHVjdHMuZmlsdGVyKChvYmopID0+IHtcclxuICAgICAgICAgICAgcmV0dXJuIG9iai5jYXJ0X2lkID09IGN1cnJlbnRfY2FydDtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgcG9zX2NhcnQgPSBjYXJ0X3Byb2R1Y3RzWzBdLmNhcnQ7XHJcblxyXG4gICAgICAgIGlmIChwb3NfY2FydCAhPSB1bmRlZmluZWQgJiYgcG9zX2NhcnQubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICB2YXIgdWZfdG90YWwgPSBwb3NfY2FydC5tYXAoKHZhbCwgaSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgcmV0dXJuICEhcGFyc2VGbG9hdCh2YWwudWZfdG90YWwpXHJcbiAgICAgICAgICAgICAgICAgICAgPyBwYXJzZUZsb2F0KHZhbC51Zl90b3RhbClcclxuICAgICAgICAgICAgICAgICAgICA6IDA7XHJcbiAgICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgICAgdmFyIGNhcnRfdWZfdG90YWwgPSBwb3NfY2FydC5tYXAoKHZhbCwgaSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgbGV0IHVmVG90YWwgPSAhIXBhcnNlRmxvYXQodmFsLnVmX3RvdGFsKVxyXG4gICAgICAgICAgICAgICAgICAgID8gcGFyc2VGbG9hdCh2YWwudWZfdG90YWwpXHJcbiAgICAgICAgICAgICAgICAgICAgOiAwO1xyXG4gICAgICAgICAgICAgICAgbGV0IHRheCA9ICEhcGFyc2VGbG9hdCh2YWwudGF4KSA/IHBhcnNlRmxvYXQodmFsLnRheCkgOiAwO1xyXG5cclxuICAgICAgICAgICAgICAgIHJldHVybiB1ZlRvdGFsICsgdGF4O1xyXG4gICAgICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgICAgIHRheF9hbXQgPSBwb3NfY2FydC5tYXAoKHZhbCwgaSkgPT4ge1xyXG4gICAgICAgICAgICAgICAgaWYgKHZhbC5vcHRpb25zID09IFwiZmFsc2VcIikge1xyXG4gICAgICAgICAgICAgICAgICAgIGxldCBUdGF4ID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdCh0YXhfYW10KSArIHBhcnNlRmxvYXQodmFsLnRheCkudG9GaXhlZCgyKTtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gVHRheDsgLy90YXggY2FsY3VsYXRpb25cclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgbGV0IFR0YXggPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KHRheF9hbXQpICtcclxuICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdCh2YWwub3B0aW9ucy50YXgpLnRvRml4ZWQoMik7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBUdGF4OyAvL3RheCBjYWxjdWxhdGlvblxyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgdGF4X2FtdCA9IHRheF9hbXQucmVkdWNlKGZ1bmN0aW9uIChrLCBsKSB7XHJcbiAgICAgICAgICAgICAgICByZXR1cm4gcGFyc2VGbG9hdChrKSArIHBhcnNlRmxvYXQobCk7XHJcbiAgICAgICAgICAgIH0sIDApO1xyXG4gICAgICAgICAgICBpZiAodWZfdG90YWwpIHtcclxuICAgICAgICAgICAgICAgIHVmX2NhcnRfdG90YWwgPSB1Zl90b3RhbC5yZWR1Y2UoZnVuY3Rpb24gKGEsIGIpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gcGFyc2VGbG9hdChhKSArIHBhcnNlRmxvYXQoYik7XHJcbiAgICAgICAgICAgICAgICB9LCAwKTtcclxuXHJcbiAgICAgICAgICAgICAgICB1Zl9jYXJ0X3VmX3RvdGFsID0gY2FydF91Zl90b3RhbC5yZWR1Y2UoZnVuY3Rpb24gKGEsIGIpIHtcclxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gcGFyc2VGbG9hdChhKSArIHBhcnNlRmxvYXQoYik7XHJcbiAgICAgICAgICAgICAgICB9LCAwKTtcclxuXHJcbiAgICAgICAgICAgICAgICBjYXJ0X3N1YnRvdGFsID0gdWZfY2FydF90b3RhbC50b0ZpeGVkKDIpO1xyXG4gICAgICAgICAgICAgICAgdGF4X3JlZHVjZSA9IDA7XHJcbiAgICAgICAgICAgICAgICBpZiAoc3RhdGVfY291cG9uLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICBjb3Vwb25fYW1vdW50ID0gZ2V0X2NvdXBvbl9hbXQoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlX2NvdXBvbixcclxuICAgICAgICAgICAgICAgICAgICAgICAgcG9zX2NhcnQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgdWZfY2FydF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGVfcHJvZHVjdHMsXHJcbiAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICBpZiAodGF4X2FtdCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGF4X3JlZHVjZSArPSBnZXRfcmVkdWNlX3RheF9hbXQoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZV9jb3Vwb24sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwb3NfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRheF9hbXQsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZV9wcm9kdWN0cyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlX3RheCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBpZiAoc3RhdGVfZGlzY291bnQubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGxldCB0ZXN0Qm9vbCA9IGNhcnRfZmluYWxfdG90YWwoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHVmX2NhcnRfdWZfdG90YWwsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGVfZGlzY291bnQsXHJcbiAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICBsZXQgdGVzdEJvb2wxID0gY2FydF9maW5hbF90b3RhbChcclxuICAgICAgICAgICAgICAgICAgICAgICAgdWZfY2FydF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVudF9jYXJ0LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZV9kaXNjb3VudCxcclxuICAgICAgICAgICAgICAgICAgICApO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICBpZiAodGF4X2FtdCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdGF4X3JlZHVjZSArPSB0ZXN0Qm9vbC5kaXNjb3VudCAtIHRlc3RCb29sMS5kaXNjb3VudDtcclxuICAgICAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIHVmX2NhcnRfdG90YWwgPSBwYXJzZUZsb2F0KHRlc3RCb29sMS50b3RhbCk7XHJcbiAgICAgICAgICAgICAgICAgICAgdG90YWxfZGlzY291bnQgPSB0ZXN0Qm9vbDEuZGlzY291bnQ7XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgdGF4X2FtdCA9IHRheF9yZWR1Y2UgPiAwID8gdGF4X2FtdCAtIHRheF9yZWR1Y2UgOiB0YXhfYW10O1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChjb3Vwb25fYW1vdW50ID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgIGlmICh1Zl9jYXJ0X3RvdGFsID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmaW5hbF9hbW91bnQgPSB1Zl9jYXJ0X3RvdGFsIC0gY291cG9uX2Ftb3VudDtcclxuICAgICAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBmaW5hbF9hbW91bnQgPSAwO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICAgICAgZmluYWxfYW1vdW50ID0gZmluYWxfYW1vdW50LnRvRml4ZWQoMik7XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIGZpbmFsX2Ftb3VudCA9IHVmX2NhcnRfdG90YWw7XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgc3RhdGVfdGF4ID0gT2JqZWN0LnZhbHVlcyhzdGF0ZV90YXgpO1xyXG4gICAgICAgICAgICAgICAgaWYgKHN0YXRlX3RheC5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGF4ID0gY2FsY3VsYXRlX3RheChcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGVfdGF4LFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZV9kaXNjb3VudCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGVfY291cG9uLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjYXJ0X3N1YnRvdGFsLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBwb3NfY2FydCxcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGVfcHJvZHVjdHMsXHJcbiAgICAgICAgICAgICAgICAgICAgKTtcclxuICAgICAgICAgICAgICAgICAgICBjb3Vwb25fdGF4ID0gdGF4LmNvdXBvbl90YXg7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGRpc2NvdW50X3RheCA9IHRheC5kaXNjb3VudF90YXg7XHJcbiAgICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKGZpbmFsX2Ftb3VudCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoc3RhdGVfZGlzY291bnQubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjYXJ0X3RvdGFsID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlRmxvYXQoZmluYWxfYW1vdW50KSAtXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KGRpc2NvdW50X3RheCkgLVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdChjb3Vwb25fdGF4KSArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KHRheF9hbXQpO1xyXG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhcnRfdG90YWwgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdCh0YXhfYW10KSArXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KGZpbmFsX2Ftb3VudCkgLVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdChkaXNjb3VudF90YXgpIC1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlRmxvYXQoY291cG9uX3RheCk7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgICAgICB0YXhfYW10ID1cclxuICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VGbG9hdCh0YXhfYW10KSAtXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlRmxvYXQoZGlzY291bnRfdGF4KSAtXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlRmxvYXQoY291cG9uX3RheCk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIGlmICh0YXhfYW10IDwgMCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB0YXhfYW10ID0gcGFyc2VGbG9hdCgwKS50b0ZpeGVkKDIpO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgY2FydF90b3RhbCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUZsb2F0KHRheF9hbXQpICsgcGFyc2VGbG9hdChmaW5hbF9hbW91bnQpO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY2FydF90b3RhbCA9IHBhcnNlRmxvYXQoZmluYWxfYW1vdW50KTtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICB0YXhfdG90YWwgPSBwYXJzZUZsb2F0KHRheF9hbXQpLnRvRml4ZWQoMik7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKGZpbmFsX2Ftb3VudCA8IDApIHtcclxuICAgICAgICAgICAgICAgICAgICBjYXJ0X3RvdGFsID0gcGFyc2VJbnQoMCkudG9GaXhlZCgyKTtcclxuICAgICAgICAgICAgICAgICAgICB0b3RhbF9kaXNjb3VudCA9IHBhcnNlSW50KDApLnRvRml4ZWQoMik7XHJcbiAgICAgICAgICAgICAgICAgICAgdGF4X3RvdGFsID0gcGFyc2VGbG9hdCh0YXhfYW10KS50b0ZpeGVkKDIpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIGlmIChwYXJzZUZsb2F0KHRheF90b3RhbCkgPCAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGF4X3RvdGFsID0gMDtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICB2YXIgdG90YWwgPSB7XHJcbiAgICAgICAgICAgICAgICAgICAgY2FydF9zdWJ0b3RhbDogY2FydF9zdWJ0b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICB0YXhfdG90YWw6IHRheF90b3RhbCxcclxuICAgICAgICAgICAgICAgICAgICB0b3RhbF9kaXNjb3VudDogdG90YWxfZGlzY291bnQsXHJcbiAgICAgICAgICAgICAgICAgICAgY2FydF90b3RhbDogY2FydF90b3RhbCxcclxuICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICB2YXIgdG90YWwgPSBnZXRfZW1wdHlfY2FydF90b3RhbCgpO1xyXG4gICAgICAgIH1cclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgdmFyIHRvdGFsID0gZ2V0X2VtcHR5X2NhcnRfdG90YWwoKTtcclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gdG90YWw7XHJcbn1cclxuXHJcbmZ1bmN0aW9uIGNhbGN1bGF0ZV90YXgoXHJcbiAgICB0YXhlcyxcclxuICAgIHN0YXRlX2Rpc2NvdW50LFxyXG4gICAgc3RhdGVfY291cG9uLFxyXG4gICAgdWZfY2FydF90b3RhbCxcclxuICAgIHBvc19jYXJ0LFxyXG4gICAgcG9zX3Byb2R1Y3RzLFxyXG4pIHtcclxuICAgIHZhciByZXR1cm5fdGF4ID0ge307XHJcbiAgICB2YXIgY291cG9uX3RheCA9IDA7XHJcbiAgICB2YXIgZGlzY291bnRfdGF4ID0gMDtcclxuXHJcbiAgICB2YXIgY2F0ZWdvcnlfYXJyYXkgPSBbXTtcclxuICAgIGlmIChcclxuICAgICAgICB0YXhlcyAhPT0gdW5kZWZpbmVkICYmXHJcbiAgICAgICAgdGF4ZXMgIT09IFwidW5kZWZpbmVkXCIgJiZcclxuICAgICAgICBPYmplY3Qua2V5cyh0YXhlcykubGVuZ3RoICE9IDBcclxuICAgICkge1xyXG4gICAgICAgIHRheGVzLmZvckVhY2goZnVuY3Rpb24gKHRheCkge1xyXG4gICAgICAgICAgICBpZiAoc3RhdGVfZGlzY291bnQubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICAgdmFyIGRpc2NvdW50ID0gc3RhdGVfZGlzY291bnRbMF0uZGlzY291bnQ7XHJcbiAgICAgICAgICAgICAgICBpZiAoZGlzY291bnQudHlwZSA9PSBcInBlcmNlbnRhZ2VcIikge1xyXG4gICAgICAgICAgICAgICAgICAgIGxldCBhbXQgPSB1Zl9jYXJ0X3RvdGFsICogKGRpc2NvdW50LmFtb3VudCAvIDEwMCk7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgIC8vIGRpc2NvdW50X3RheCA9IGRpc2NvdW50X3RheCArICh0YXgucmF0ZSkgKiAoYW10IC8gMTAwKTtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKHN0YXRlX2NvdXBvbi5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgICB2YXIgcG9zX2NvdXBvbiA9IHN0YXRlX2NvdXBvblswXS5jb3Vwb247XHJcblxyXG4gICAgICAgICAgICAgICAgalF1ZXJ5LmVhY2gocG9zX2NvdXBvbiwgZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcclxuICAgICAgICAgICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHBvc19jYXJ0Lmxlbmd0aDsgaSsrKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhciBvbmVfdGltZSA9IHRydWU7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICBqUXVlcnkuZWFjaChwb3NfcHJvZHVjdHMsIGZ1bmN0aW9uIChrZXksIHZhbHVlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAodmFsdWUucHJvZHVjdF9pZCA9PSBwb3NfY2FydFtpXVtcInByb2R1Y3RfaWRcIl0pIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjYXRlZ29yeV9hcnJheSA9IHZhbHVlLmNhdGVnb3JpZXM7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWUucHJvZHVjdF9jYXRlZ29yaWVzLmZvckVhY2goZnVuY3Rpb24gKGVsZW1lbnQpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhdGVnb3J5X2FycmF5LmZvckVhY2goZnVuY3Rpb24gKGNhdF9pZCkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChlbGVtZW50ID09IGNhdF9pZCAmJiBvbmVfdGltZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAodmFsdWUucHJpY2UgIT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAodmFsdWUudHlwZSA9PSBcInBlcmNlbnRcIikge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9uZV90aW1lID0gZmFsc2U7XHJcblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGxldCBhbXQgPVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1Zl9jYXJ0X3RvdGFsICpcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKHZhbHVlLnByaWNlIC8gMTAwKTtcclxuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY291cG9uX3RheCA9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvdXBvbl90YXggK1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXgucmF0ZSAqIChhbXQgLyAxMDApO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIGlmICh2YWx1ZS50eXBlID09IFwiZml4ZWRfY2FydFwiKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY291cG9uX3RheCA9IHZhbHVlLmNvdXBfdGF4O1xyXG5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBvbmVfdGltZSA9IGZhbHNlO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHZhciByZXR1cm5fdGF4ID0ge1xyXG4gICAgICAgICAgICBjb3Vwb25fdGF4OiBjb3Vwb25fdGF4LFxyXG4gICAgICAgICAgICBkaXNjb3VudF90YXg6IGRpc2NvdW50X3RheCxcclxuICAgICAgICB9O1xyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiByZXR1cm5fdGF4O1xyXG59XHJcblxyXG5mdW5jdGlvbiBjYXJ0X2ZpbmFsX3RvdGFsKGNhcnRfdG90YWwsIGN1cnJlbnRfY2FydCwgZGlzYykge1xyXG4gICAgdmFyIGdjYXJ0X3RvdGFsID0gY2FydF90b3RhbDtcclxuXHJcbiAgICB2YXIgdWZfdG90YWxfZGlzY291bnQgPSAwO1xyXG5cclxuICAgIGlmIChkaXNjWzBdLmNhcnRfaWQgPT0gY3VycmVudF9jYXJ0KSB7XHJcbiAgICAgICAgdmFyIGRpc2NvdW50ID0gZGlzY1swXS5kaXNjb3VudDtcclxuXHJcbiAgICAgICAgaWYgKCFqUXVlcnkuaXNFbXB0eU9iamVjdChkaXNjb3VudCkpIHtcclxuICAgICAgICAgICAgaWYgKGRpc2NvdW50LnR5cGUgPT0gXCJwZXJjZW50YWdlXCIpIHtcclxuICAgICAgICAgICAgICAgIGxldCBhbXQgPSBkaXNjb3VudC5hbW91bnQ7XHJcblxyXG4gICAgICAgICAgICAgICAgdmFyIHVmX3RvdGFsX2Rpc2NvdW50ID0gKGFtdCAvIDEwMCkgKiBjYXJ0X3RvdGFsO1xyXG5cclxuICAgICAgICAgICAgICAgIGlmIChjYXJ0X3RvdGFsIC0gdWZfdG90YWxfZGlzY291bnQgPiAwKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZ2NhcnRfdG90YWwgPSBjYXJ0X3RvdGFsIC0gdWZfdG90YWxfZGlzY291bnQ7XHJcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgICAgICAgICAgIGdjYXJ0X3RvdGFsID0gcGFyc2VGbG9hdCgwKTtcclxuICAgICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgICBnY2FydF90b3RhbCA9IGdjYXJ0X3RvdGFsLnRvRml4ZWQoMik7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICB2YXIgdWZfdG90YWxfZGlzY291bnQgPSBkaXNjb3VudC5hbW91bnQ7XHJcblxyXG4gICAgICAgICAgICAgICAgaWYgKGNhcnRfdG90YWwgLSB1Zl90b3RhbF9kaXNjb3VudCA+IDApIHtcclxuICAgICAgICAgICAgICAgICAgICBnY2FydF90b3RhbCA9IGNhcnRfdG90YWwgLSB1Zl90b3RhbF9kaXNjb3VudDtcclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgZ2NhcnRfdG90YWwgPSBwYXJzZUZsb2F0KDApO1xyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIGdjYXJ0X3RvdGFsID0gZ2NhcnRfdG90YWwudG9GaXhlZCgyKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICAgdmFyIHVmX3RvdGFsX2Rpc2NvdW50ID0gMDtcclxuXHJcbiAgICAgICAgaWYgKGNhcnRfdG90YWwgLSB1Zl90b3RhbF9kaXNjb3VudCA+IDApIHtcclxuICAgICAgICAgICAgZ2NhcnRfdG90YWwgPSBjYXJ0X3RvdGFsIC0gdWZfdG90YWxfZGlzY291bnQ7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgZ2NhcnRfdG90YWwgPSBwYXJzZUZsb2F0KDApO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgZ2NhcnRfdG90YWwgPSBnY2FydF90b3RhbC50b0ZpeGVkKDIpO1xyXG4gICAgfVxyXG5cclxuICAgIGxldCB0ZW1PYmogPSB7XHJcbiAgICAgICAgdG90YWw6IGdjYXJ0X3RvdGFsLFxyXG4gICAgICAgIGRpc2NvdW50OiB1Zl90b3RhbF9kaXNjb3VudCxcclxuICAgIH07XHJcblxyXG4gICAgdGVtT2JqID0gYXBwbHlGaWx0ZXJzKFxyXG4gICAgICAgIFVQREFURV9ESVNDT1VOVF9JTl9DQVJUX1RPVEFMLFxyXG4gICAgICAgIHRlbU9iaixcclxuICAgICAgICBjYXJ0X3RvdGFsLFxyXG4gICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICBkaXNjLFxyXG4gICAgKTtcclxuXHJcbiAgICByZXR1cm4gdGVtT2JqO1xyXG59XHJcblxyXG5mdW5jdGlvbiBnZXRfY291cG9uX2FtdChcclxuICAgIGNvdXBvbnMsXHJcbiAgICBwb3NfY2FydCxcclxuICAgIGN1cnJlbnRfY2FydCxcclxuICAgIHVmX2NhcnRfdG90YWwsXHJcbiAgICBwb3NfcHJvZHVjdHMsXHJcbikge1xyXG4gICAgdmFyIGNvdXBvbl9hbW91bnQgPSAwO1xyXG5cclxuICAgIHZhciBmYWtlX2NhcnQgPSBjb3Vwb25zWzBdLmNhcnRfaWQ7XHJcblxyXG4gICAgaWYgKGZha2VfY2FydCA9PSBjdXJyZW50X2NhcnQpIHtcclxuICAgICAgICB2YXIgcG9zX2NvdXBvbiA9IGNvdXBvbnNbMF0uY291cG9uO1xyXG5cclxuICAgICAgICBwb3NfY291cG9uLmZvckVhY2goKGNvdXBvbikgPT4ge1xyXG4gICAgICAgICAgICBsZXQgdmFsaWRDYXJ0ID0gZmFsc2U7XHJcbiAgICAgICAgICAgIHBvc19jYXJ0LmZvckVhY2goKHByb2R1Y3QpID0+IHtcclxuICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAoISFjb3Vwb24ucHJvZHVjdF9pZHMubGVuZ3RoIHx8XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICEhY291cG9uLnByb2R1Y3RfY2F0ZWdvcmllcy5sZW5ndGgpICYmXHJcbiAgICAgICAgICAgICAgICAgICAgIXByb2R1Y3QudmlydHVhbFxyXG4gICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb3Vwb24ucHJvZHVjdF9pZHMuaW5jbHVkZXMoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUludChwcm9kdWN0LnByb2R1Y3RfaWQpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICApIHx8XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGludGVyc2VjdChjb3Vwb24ucHJvZHVjdF9jYXRlZ29yaWVzLCBwcm9kdWN0LmNhdGVnb3JpZXMpXHJcbiAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbGlkQ2FydCA9IHRydWU7XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICB2YWxpZENhcnQgPSB0cnVlO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgICAgaWYgKHZhbGlkQ2FydCkge1xyXG4gICAgICAgICAgICAgICAgaWYgKFwiZml4ZWRfY2FydFwiID09PSBjb3Vwb24udHlwZSkge1xyXG4gICAgICAgICAgICAgICAgICAgIGNvdXBvbl9hbW91bnQgKz0gcGFyc2VGbG9hdChjb3Vwb24ucHJpY2UpO1xyXG4gICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICBjb3Vwb25fYW1vdW50ICs9IHBhcnNlRmxvYXQoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIChjb3Vwb24ucHJpY2UgKiB1Zl9jYXJ0X3RvdGFsKSAvIDEwMCxcclxuICAgICAgICAgICAgICAgICAgICApO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIGFwcGx5RmlsdGVycyhcclxuICAgICAgICBNT0RJRllfR0VUX0NPVVBPTl9BTU9VTlRfREFUQSxcclxuICAgICAgICBjb3Vwb25fYW1vdW50LFxyXG4gICAgICAgIGNvdXBvbnMsXHJcbiAgICAgICAgcG9zX2NhcnQsXHJcbiAgICAgICAgY3VycmVudF9jYXJ0LFxyXG4gICAgICAgIHVmX2NhcnRfdG90YWwsXHJcbiAgICApO1xyXG59XHJcblxyXG5mdW5jdGlvbiBnZXRfcmVkdWNlX3RheF9hbXQoXHJcbiAgICBjb3Vwb25zLFxyXG4gICAgcG9zX2NhcnQsXHJcbiAgICBjdXJyZW50X2NhcnQsXHJcbiAgICB1Zl9jYXJ0X3RvdGFsLFxyXG4gICAgcG9zX3Byb2R1Y3RzLFxyXG4gICAgdGF4ZXMsXHJcbikge1xyXG4gICAgbGV0IHRheF9hbW91bnQgPSAwO1xyXG4gICAgdmFyIGZha2VfY2FydCA9IGNvdXBvbnNbMF0uY2FydF9pZDtcclxuXHJcbiAgICBpZiAoZmFrZV9jYXJ0ID09IGN1cnJlbnRfY2FydCkge1xyXG4gICAgICAgIHZhciBwb3NfY291cG9uID0gY291cG9uc1swXS5jb3Vwb247XHJcblxyXG4gICAgICAgIHBvc19jb3Vwb24uZm9yRWFjaCgoY291cG9uLCBrZXkpID0+IHtcclxuICAgICAgICAgICAgbGV0IHRvdGFsSXRlbXMgPSBwb3NfY2FydC5yZWR1Y2UoKHRvdGFsSXRlbSwgcHJvZHVjdCkgPT4ge1xyXG4gICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICghIWNvdXBvbi5wcm9kdWN0X2lkcy5sZW5ndGggfHxcclxuICAgICAgICAgICAgICAgICAgICAgICAgISFjb3Vwb24ucHJvZHVjdF9jYXRlZ29yaWVzLmxlbmd0aCkgJiZcclxuICAgICAgICAgICAgICAgICAgICAhcHJvZHVjdC52aXJ0dWFsXHJcbiAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICBpZiAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvdXBvbi5wcm9kdWN0X2lkcy5pbmNsdWRlcyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlSW50KHByb2R1Y3QucHJvZHVjdF9pZCksXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICkgfHxcclxuICAgICAgICAgICAgICAgICAgICAgICAgaW50ZXJzZWN0KGNvdXBvbi5wcm9kdWN0X2NhdGVnb3JpZXMsIHByb2R1Y3QuY2F0ZWdvcmllcylcclxuICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgdG90YWxJdGVtICs9IHBhcnNlSW50KHByb2R1Y3QucXVhbnRpdHkpO1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdG90YWxJdGVtICs9IHBhcnNlSW50KHByb2R1Y3QucXVhbnRpdHkpO1xyXG4gICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgcmV0dXJuIHRvdGFsSXRlbTtcclxuICAgICAgICAgICAgfSwgMCk7XHJcbiAgICAgICAgICAgIHBvc19jYXJ0LmZvckVhY2goKHByb2R1Y3QpID0+IHtcclxuICAgICAgICAgICAgICAgIGxldCByVGF4ID0gMDtcclxuICAgICAgICAgICAgICAgIGxldCBjb3Vwb25BbW91bnQgPVxyXG4gICAgICAgICAgICAgICAgICAgIFwiZml4ZWRfY2FydFwiID09PSBjb3Vwb24udHlwZVxyXG4gICAgICAgICAgICAgICAgICAgICAgICA/IChwYXJzZUZsb2F0KGNvdXBvbi5wcmljZSkgLyB0b3RhbEl0ZW1zKSAqXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgcGFyc2VJbnQocHJvZHVjdC5xdWFudGl0eSlcclxuICAgICAgICAgICAgICAgICAgICAgICAgOiAodWZfY2FydF90b3RhbCAqIHBhcnNlRmxvYXQoY291cG9uLnByaWNlKSkgLyAxMDA7XHJcbiAgICAgICAgICAgICAgICBsZXQgdGF4RGF0YSA9XHJcbiAgICAgICAgICAgICAgICAgICAgISF0YXhlcy5sZW5ndGggJiZcclxuICAgICAgICAgICAgICAgICAgICB0YXhlcy5maWx0ZXIoKHRheCkgPT4gdGF4LnRheF9jbGFzcyA9PT0gcHJvZHVjdC50YXhfY2xhc3MpO1xyXG4gICAgICAgICAgICAgICAgaWYgKCEhdGF4RGF0YSAmJiAhIXRheERhdGEubGVuZ3RoKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgdGF4RGF0YSA9IHRheERhdGEuYXQoMCk7XHJcbiAgICAgICAgICAgICAgICAgICAgaWYgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAoISFjb3Vwb24ucHJvZHVjdF9pZHMubGVuZ3RoIHx8XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAhIWNvdXBvbi5wcm9kdWN0X2NhdGVnb3JpZXMubGVuZ3RoKSAmJlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAhcHJvZHVjdC52aXJ0dWFsXHJcbiAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvdXBvbi5wcm9kdWN0X2lkcy5pbmNsdWRlcyhcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJzZUludChwcm9kdWN0LnByb2R1Y3RfaWQpLFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgKSB8fFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgISFpbnRlcnNlY3QoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY291cG9uLnByb2R1Y3RfY2F0ZWdvcmllcyxcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0LmNhdGVnb3JpZXMsXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICApLmxlbmd0aFxyXG4gICAgICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChcImZpeGVkX2NhcnRcIiA9PT0gY291cG9uLnR5cGUpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByVGF4ICs9IChjb3Vwb25BbW91bnQgKiB0YXhEYXRhLnJhdGUpIC8gMTAwO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByVGF4ICs9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIChjb3Vwb25BbW91bnQgLyB0b3RhbEl0ZW1zKSAqXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlSW50KHByb2R1Y3QucXVhbnRpdHkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKFwiZml4ZWRfY2FydFwiID09PSBjb3Vwb24udHlwZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgclRheCArPSAoY291cG9uQW1vdW50ICogdGF4RGF0YS5yYXRlKSAvIDEwMDtcclxuICAgICAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJUYXggKz1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAoY291cG9uQW1vdW50IC8gdG90YWxJdGVtcykgKlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBhcnNlSW50KHByb2R1Y3QucXVhbnRpdHkpO1xyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIHRheF9hbW91bnQgKz0gclRheDtcclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgcmV0dXJuIGFwcGx5RmlsdGVycyhcclxuICAgICAgICBNT0RJRllfR0VUX0NPVVBPTl9UQVhfQU1PVU5UX0RBVEEsXHJcbiAgICAgICAgdGF4X2Ftb3VudCxcclxuICAgICAgICBjb3Vwb25zLFxyXG4gICAgICAgIHBvc19jYXJ0LFxyXG4gICAgICAgIGN1cnJlbnRfY2FydCxcclxuICAgICAgICB1Zl9jYXJ0X3RvdGFsLFxyXG4gICAgICAgIHRheGVzLFxyXG4gICAgKTtcclxufVxyXG4iLCJpbXBvcnQgZGF0YWJhc2UgZnJvbSAnQHdrd2Nwb3MtZGF0YWJhc2UnO1xyXG5pbXBvcnQgeyB0cmFuc2xhdGlvbiB9IGZyb20gJ0B3a3djcG9zLXRyYW5zbGF0aW9uJztcclxuaW1wb3J0IHsgZ2V0QWxsQ2FydFByb2R1Y3RzIH0gZnJvbSAnLi4vY2FydCc7XHJcbmltcG9ydCB7IGdldFRvYXN0RHVyYXRpb24gfSBmcm9tICdAd2t3Y3Bvcy1oYXNoJztcclxuaW1wb3J0IHRvYXN0IGZyb20gJ3JlYWN0LWhvdC10b2FzdCc7XHJcblxyXG5leHBvcnQgY29uc3QgUE9TX0NPVVBPTiA9ICdQT1NfQ09VUE9OJztcclxuXHJcblxyXG5leHBvcnQgY29uc3Qgc2V0Q291cG9uID0gKGNvdXBvbikgPT4ge1xyXG5cclxuICAgIHJldHVybiB7XHJcbiAgICAgICAgdHlwZTogUE9TX0NPVVBPTixcclxuICAgICAgICBjb3Vwb25cclxuICAgIH1cclxuXHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgZ2V0QWxsQ291cG9uV0MgPSAoKSA9PiAoZGlzcGF0Y2gpID0+IHtcclxuXHJcbiAgTG9hZENvdXBvbnNJbmRleERCKCkudGhlbigocmVzdWx0KSA9PiB7XHJcblxyXG4gICAgaWYgKHJlc3VsdC5sZW5ndGggPiAwKSB7XHJcblxyXG4gICAgICB2YXIgY291cG9uID0ge1xyXG4gICAgICAgIGxpc3Q6IHJlc3VsdCxcclxuICAgICAgICBpc0ZldGNoaW5nOiAxXHJcbiAgICAgIH07XHJcblxyXG4gICAgfSBlbHNlIHtcclxuXHJcbiAgICAgIHZhciBjb3Vwb24gPSB7XHJcbiAgICAgICAgbGlzdDogJycsXHJcbiAgICAgICAgaXNGZXRjaGluZzogMVxyXG4gICAgICB9O1xyXG5cclxuICAgIH1cclxuXHJcbiAgICBkaXNwYXRjaChzZXRDb3Vwb24oY291cG9uKSk7XHJcblxyXG4gIH0pO1xyXG5cclxufTtcclxuXHJcblxyXG5mdW5jdGlvbiBMb2FkQ291cG9uc0luZGV4REIoKSB7XHJcblxyXG4gIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcblxyXG4gICAgZGF0YWJhc2UudGFibGUoJ3Bvc19jb3Vwb24nKS50b0FycmF5KCkudGhlbigoY29EYXRhKSA9PiB7XHJcblxyXG4gICAgICByZXNvbHZlKGNvRGF0YSk7XHJcblxyXG4gICAgfSk7XHJcblxyXG4gIH0pO1xyXG5cclxuXHJcbn1cclxuXHJcbmV4cG9ydCBjb25zdCBBcHBseUNvdXBvbiA9IChjb3Vwb24pID0+IChkaXNwYXRjaCwgZ2V0U3RhdGUpID0+IHtcclxuXHJcbiAgbGV0IGN1cnJlbnRfY2FydCA9IGdldFN0YXRlKCkuY3VycmVudF9jYXJ0O1xyXG5cclxuICAgIExvYWRDb3Vwb25zSW5kZXhEQigpLnRoZW4oKHJlcykgPT4ge1xyXG5cclxuXHJcblxyXG4gICAgaWYgKHJlcy5sZW5ndGggPiAwKSB7XHJcblxyXG4gICAgICB2YXIgY2hlY2tDb3Vwb25BbHJlYWR5QXBwbGllZCA9IHJlc1swXS5jb3Vwb24uZmlsdGVyKG9iaiA9PiB7XHJcblxyXG4gICAgICAgIHJldHVybiBjb3Vwb24uY29kZSA9PSBvYmouY29kZTtcclxuXHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgICBpZiAoY2hlY2tDb3Vwb25BbHJlYWR5QXBwbGllZC5sZW5ndGggPT0gMCkge1xyXG5cclxuICAgICAgICAgICAgcmVzWzBdLmNvdXBvbi5wdXNoKGNvdXBvbik7XHJcblxyXG4gICAgICAgICAgICByZXR1cm4gZGF0YWJhc2UudGFibGUoJ3Bvc19jb3Vwb24nKS53aGVyZShcImNhcnRfaWRcIikuZXF1YWxzKGN1cnJlbnRfY2FydCkubW9kaWZ5KHtcclxuICAgICAgICAgICAgICAgIGNvdXBvbjogcmVzWzBdLmNvdXBvblxyXG4gICAgICAgICAgICB9KS50aGVuKChjb0RhdGEpID0+IHtcclxuXHJcbiAgICAgICAgICAgIGlmIChjb0RhdGEpIHtcclxuXHJcbiAgICAgICAgICAgICAgICBsZXQgY291cCA9IHtcclxuICAgICAgICAgICAgICAgICAgICBsaXN0OiByZXMsXHJcbiAgICAgICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMVxyXG4gICAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAgIHRvYXN0LnN1Y2Nlc3ModHJhbnNsYXRpb24uY291cG9uX2FwcGxpZWRfdGV4dCwge1xyXG4gICAgICAgICAgICAgICAgICAgIGlkOiAnd2t3Y3Bvcy1uby1zdG9jay1hdmFpbGFibGUnLFxyXG4gICAgICAgICAgICAgICAgICAgIGR1cmF0aW9uOiBnZXRUb2FzdER1cmF0aW9uKCksXHJcbiAgICAgICAgICAgICAgICB9KTtcclxuXHJcblxyXG5cclxuICAgICAgICAgICAgICAgIGRpc3BhdGNoKHNldENvdXBvbihjb3VwKSk7XHJcbiAgICAgICAgICAgICAgICBkaXNwYXRjaChnZXRBbGxDYXJ0UHJvZHVjdHMoKSk7XHJcblxyXG4gICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcblxyXG4gICAgICAgICAgICB0b2FzdC5lcnJvcih0cmFuc2xhdGlvbi5jb3Vwb25fYWxyZWFkeV9hcHBsaWVkLCB7XHJcbiAgICAgICAgICAgICAgICBpZDogJ3drd2Nwb3MtY291cG9uLWFscmVhZHktYXBwbGllZCcsXHJcbiAgICAgICAgICAgICAgICBkdXJhdGlvbjogZ2V0VG9hc3REdXJhdGlvbigpLFxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgfSBlbHNlIHtcclxuXHJcbiAgICAgIGxldCBsZXREYkRhdGEgPSB7XHJcbiAgICAgICAgaWQ6IGN1cnJlbnRfY2FydCxcclxuICAgICAgICBjYXJ0X2lkOiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgY291cG9uOiBbY291cG9uXVxyXG4gICAgICB9XHJcblxyXG4gICAgICByZXR1cm4gZGF0YWJhc2UudGFibGUoJ3Bvc19jb3Vwb24nKS5wdXQobGV0RGJEYXRhKS50aGVuKChjb0RhdGEpID0+IHtcclxuXHJcbiAgICAgICAgbGV0IGNvdXAgPSB7XHJcbiAgICAgICAgICAgIGxpc3Q6IFtsZXREYkRhdGFdLFxyXG4gICAgICAgICAgICBpc0ZldGNoaW5nOiAxXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICB0b2FzdC5zdWNjZXNzKHRyYW5zbGF0aW9uLmNvdXBvbl9hcHBsaWVkX3RleHQsIHtcclxuICAgICAgICAgICAgaWQ6ICd3a3djcG9zLW5vLXN0b2NrLWF2YWlsYWJsZScsXHJcbiAgICAgICAgICAgIGR1cmF0aW9uOiBnZXRUb2FzdER1cmF0aW9uKCksXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGRpc3BhdGNoKHNldENvdXBvbihjb3VwKSk7XHJcbiAgICAgICAgZGlzcGF0Y2goZ2V0QWxsQ2FydFByb2R1Y3RzKCkpO1xyXG5cclxuICAgICAgfSk7XHJcblxyXG4gICAgfVxyXG5cclxuICB9KTtcclxuXHJcbn1cclxuXHJcbmV4cG9ydCBjb25zdCBSZW1vdmVDb3Vwb24gPSAoY3VycmVudF9jYXJ0LCBjb3Vwb25jb2RlKSA9PiAoZGlzcGF0Y2gpID0+IHtcclxuXHJcbiAgTG9hZENvdXBvbnNJbmRleERCKCkudGhlbigocmVzKSA9PiB7XHJcblxyXG4gICAgaWYgKHJlcy5sZW5ndGggPiAwKSB7XHJcblxyXG4gICAgICBsZXQgbGF0ZXN0X2NvdXBvbiA9IHJlc1swXS5jb3Vwb24uZmlsdGVyKChjb3VwKSA9PiB7XHJcblxyXG4gICAgICAgIHJldHVybiBjb3VwLmNvZGUgIT0gY291cG9uY29kZTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgICByZXR1cm4gZGF0YWJhc2UudGFibGUoJ3Bvc19jb3Vwb24nKS53aGVyZShcImNhcnRfaWRcIikuZXF1YWxzKGN1cnJlbnRfY2FydCkubW9kaWZ5KHtcclxuICAgICAgICBjb3Vwb246IGxhdGVzdF9jb3Vwb25cclxuICAgICAgfSkudGhlbigoY29EYXRhKSA9PiB7XHJcbiAgICAgICAgaWYgKGNvRGF0YSkge1xyXG4gICAgICAgICAgcmVzWzBdLmNvdXBvbiA9IGxhdGVzdF9jb3Vwb247XHJcblxyXG4gICAgICAgICAgbGV0IGNvdXAgPSB7XHJcbiAgICAgICAgICAgIGxpc3Q6IHJlcyxcclxuICAgICAgICAgICAgaXNGZXRjaGluZzogMVxyXG4gICAgICAgICAgfVxyXG5cclxuICAgICAgICAgIGRpc3BhdGNoKHNldENvdXBvbihjb3VwKSk7XHJcbiAgICAgICAgICBkaXNwYXRjaChnZXRBbGxDYXJ0UHJvZHVjdHMoKSk7XHJcblxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgIH0pO1xyXG5cclxuICAgIH1cclxuXHJcbiAgfSk7XHJcblxyXG59XHJcblxyXG5leHBvcnQgY29uc3QgQXBwbHlDdXN0b21lckNvdXBvbiA9IChjb3Vwb24pID0+IChkaXNwYXRjaCwgZ2V0U3RhdGUpID0+IHtcclxuXHJcbiAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcclxuXHJcbiAgICBsZXQgY3VycmVudF9jYXJ0ID0gZ2V0U3RhdGUoKS5jdXJyZW50X2NhcnQ7XHJcblxyXG4gICAgdmFyIHJlc3VsdCA9IExvYWRDb3Vwb25zSW5kZXhEQigpLnRoZW4oKHJlcykgPT4ge1xyXG5cclxuICAgICAgaWYoICFjb3Vwb24gKSB7XHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAocmVzLmxlbmd0aCA+IDApIHtcclxuXHJcbiAgICAgICAgdmFyIGNoZWNrQ291cG9uQWxyZWFkeUFwcGxpZWQgPSByZXNbMF0uY291cG9uLmZpbHRlcihvYmogPT4ge1xyXG5cclxuICAgICAgICAgIHJldHVybiBjb3Vwb24uY29kZSA9PSBvYmouY29kZTtcclxuXHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIGlmIChjaGVja0NvdXBvbkFscmVhZHlBcHBsaWVkLmxlbmd0aCA9PSAwKSB7XHJcblxyXG4gICAgICAgICAgcmVzWzBdLmNvdXBvbi5wdXNoKGNvdXBvbik7XHJcblxyXG4gICAgICAgICAgcmV0dXJuIGRhdGFiYXNlLnRhYmxlKCdwb3NfY291cG9uJykud2hlcmUoXCJjYXJ0X2lkXCIpLmVxdWFscyhjdXJyZW50X2NhcnQpLm1vZGlmeSh7XHJcbiAgICAgICAgICAgIGNvdXBvbjogcmVzWzBdLmNvdXBvblxyXG4gICAgICAgICAgfSkudGhlbigoY29EYXRhKSA9PiB7XHJcblxyXG4gICAgICAgICAgICBpZiAoY29EYXRhKSB7XHJcblxyXG4gICAgICAgICAgICAgIGxldCBjb3VwID0ge1xyXG4gICAgICAgICAgICAgICAgbGlzdDogcmVzLFxyXG4gICAgICAgICAgICAgICAgaXNGZXRjaGluZzogMVxyXG4gICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgZGlzcGF0Y2goc2V0Q291cG9uKGNvdXApKTtcclxuICAgICAgICAgICAgICBkaXNwYXRjaChnZXRBbGxDYXJ0UHJvZHVjdHMoKSk7XHJcblxyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgfSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgfSBlbHNlIHtcclxuXHJcbiAgICAgICAgbGV0IGxldERiRGF0YSA9IHtcclxuICAgICAgICAgIGlkOiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICBjYXJ0X2lkOiBjdXJyZW50X2NhcnQsXHJcbiAgICAgICAgICBjb3Vwb246IFtjb3Vwb25dXHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICByZXR1cm4gZGF0YWJhc2UudGFibGUoJ3Bvc19jb3Vwb24nKS5wdXQobGV0RGJEYXRhKS50aGVuKChjb0RhdGEpID0+IHtcclxuXHJcbiAgICAgICAgICBsZXQgY291cCA9IHtcclxuICAgICAgICAgICAgbGlzdDogW2xldERiRGF0YV0sXHJcbiAgICAgICAgICAgIGlzRmV0Y2hpbmc6IDFcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBkaXNwYXRjaChzZXRDb3Vwb24oY291cCkpO1xyXG4gICAgICAgICAgZGlzcGF0Y2goZ2V0QWxsQ2FydFByb2R1Y3RzKCkpO1xyXG5cclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHJldHVybiBmYWxzZTtcclxuXHJcbiAgICB9KTtcclxuXHJcbiAgICByZXNvbHZlKCByZXN1bHQgKTtcclxuXHJcbiAgfSk7XHJcblxyXG59XHJcbiIsImNvbnN0IFBPU19MT0FERVIgPSAnUE9TX0xPQURFUic7XG4vKipcbiAqIEhhbmRsZSBsb2FkZXIuXG4gKiBcbiAqIEBwYXJhbSAge3N0YXR1c30gYm9vbCBTdGF0dXMuXG4gKiBAcGFyYW0gIHtmdWxsc2NyZWVufSBib29sIGZ1bGxzY3JlZW4gc3RhdHVzLlxuICogQHBhcmFtICB7dGV4dH0gc3RyaW5nIExvYWRpbmcgdGV4dC5cbiAqIEByZXR1cm5zIFxuICovXG5leHBvcnQgY29uc3Qgc2V0TG9hZGVyID0gKHN0YXR1cyA9IGZhbHNlLCBmdWxsc2NyZWVuID0gZmFsc2UsIHRleHQgPSAnJykgPT4gZGlzcGF0Y2ggPT4ge1xuICAgIGxldCBsb2FkZXIgPSB7IHN0YXR1czogc3RhdHVzLCBmdWxsc2NyZWVuOiBmdWxsc2NyZWVuLCB0ZXh0OiB0ZXh0IH07XG4gICAgZGlzcGF0Y2goeyB0eXBlOiBQT1NfTE9BREVSLCBsb2FkZXIgfSk7XG59XG4iLCJjb25zdCBHTE9CQUxfVkFSSUFCTEVTID0gd2luZG93Lndrd2Nwb3NfdmFyaWFibGVzO1xuZXhwb3J0IGRlZmF1bHQgR0xPQkFMX1ZBUklBQkxFUzsiLCJpbXBvcnQgRGV4aWUgZnJvbSAnZGV4aWUnO1xuaW1wb3J0IHsgYXBwbHlGaWx0ZXJzIH0gZnJvbSAnQHdvcmRwcmVzcy9ob29rcyc7XG5cbmV4cG9ydCBjb25zdCBEQVRBQkFTRV9NT0RJRllfVEFCTEVTX0ZJTFRFUiA9ICd3a3djcG9zX21vZGlmeV9kYXRhYmFzZV90YWJsZXMnO1xuXG5jb25zdCBkYXRhYmFzZSA9IG5ldyBEZXhpZSgncG9zJyk7XG5cbmNvbnN0IHRhYmxlcyA9IGFwaWZfc2NyaXB0LmluZGV4X3RhYmxlcztcblxuZGF0YWJhc2UudmVyc2lvbigxKS5zdG9yZXModGFibGVzKTtcblxuXG5cbmFwcGx5RmlsdGVycyhEQVRBQkFTRV9NT0RJRllfVEFCTEVTX0ZJTFRFUiwgZGF0YWJhc2UpO1xuXG4vLyBQdXQgc29tZSBkYXRhIGludG8gaXRcbmRhdGFiYXNlLnBvc190ZW1wLnB1dCh7aWQ6IDB9KS50aGVuIChmdW5jdGlvbigpe1xuXG4gIC8vIFRoZW4gd2hlbiBkYXRhIGlzIHN0b3JlZCwgcmVhZCBmcm9tIGl0XG4gICAgcmV0dXJuIGRhdGFiYXNlLnBvc190ZW1wLmdldCgwKTtcblxufSkudGhlbihmdW5jdGlvbiAoY3VycmVudF9jYXJ0KSB7XG5cbn0pLmNhdGNoKGZ1bmN0aW9uKGVycm9yKSB7XG4gICAgLy8gRmluYWxseSBkb24ndCBmb3JnZXQgdG8gY2F0Y2ggYW55IGVycm9yXG4gICAgLy8gdGhhdCBjb3VsZCBoYXZlIGhhcHBlbmVkIGFueXdoZXJlIGluIHRoZVxuICAgIC8vIGNvZGUgYmxvY2tzIGFib3ZlLlxuICAgIGFsZXJ0IChcIk9vb3BzOiBcIiArIGVycm9yKTtcbn0pO1xuXG5leHBvcnQgZGVmYXVsdCBkYXRhYmFzZTtcbiIsImltcG9ydCB7IGFwcGx5RmlsdGVycyB9IGZyb20gXCJAd29yZHByZXNzL2hvb2tzXCI7XG5pbXBvcnQgd2t3Y3Bvc192YXJpYWJsZSBmcm9tIFwiLi9jb25maWdcIjtcblxuY29uc3QgTU9ESUZZX1RPQVNUX1NIT1dfRFVSQVRJT04gPSBcIndrd2Nwb3NfbW9kaWZ5X3RvYXN0X3Nob3dfZHVyYXRpb25cIjtcblxuZXhwb3J0IGNvbnN0IEdlbmVyYXRlSGFzaCA9IChzZXNzaW9uX2lkLCBBUElEQVRBID0gXCJcIikgPT4ge1xuICAgIHJldHVybiAhIXNlc3Npb25faWQgPyBzZXNzaW9uX2lkIDogR2V0U2Vzc2lvbklkKCk7XG59O1xuXG5leHBvcnQgY29uc3QgR2V0U2Vzc2lvbklkID0gKCkgPT4ge1xuICAgIGlmIChsb2NhbFN0b3JhZ2UpIHtcbiAgICAgICAgcmV0dXJuIGxvY2FsU3RvcmFnZS5nZXRJdGVtKFwiV0tXQ1BPU19BUElfU0VTU0lPTl9JRFwiKTtcbiAgICB9IGVsc2Uge1xuICAgICAgICByZXR1cm4gXCJcIjtcbiAgICB9XG59O1xuXG5leHBvcnQgY29uc3QgUE9TR2V0UmVxdWVzdCA9ICh1cmwsIEFQSURBVEEgPSBcIlwiKSA9PiB7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgbGV0IHNlc3Npb25faWQgPSBHZXRTZXNzaW9uSWQoKTtcbiAgICAgICAgbGV0IGhhc2ggPSBzZXNzaW9uX2lkID8gR2VuZXJhdGVIYXNoKHNlc3Npb25faWQsIEFQSURBVEEpIDogXCJcIjtcblxuICAgICAgICBmZXRjaCh1cmwsIHtcbiAgICAgICAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICAgICAgICAgIGhlYWRlcnM6IG5ldyBIZWFkZXJzKHtcbiAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICAgICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgICAgICAgIGF1dGhrZXk6IGhhc2gsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgfSlcbiAgICAgICAgICAgIC50aGVuKChyZXNwb25zZSkgPT4gcmVzcG9uc2UuanNvbigpKVxuICAgICAgICAgICAgLnRoZW4oKGpzb24pID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoT2JqZWN0LmtleXMoanNvbikubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgICAgICAgICAgICBqc29uLnN1Y2Nlc3MgPT09IGZhbHNlICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAhIWpzb24/LnNlc3Npb25faWQgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgIGpzb24uc3RhdHVzID09PSA0MDFcbiAgICAgICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBfc2V0U2Vzc2lvbihqc29uLnNlc3Npb25faWQpO1xuXG4gICAgICAgICAgICAgICAgICAgICAgICBQT1NHZXRSZXF1ZXN0KHVybCwgQVBJREFUQSkudGhlbigocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGpzb24pO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIC5jYXRjaCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZShbXSk7XG4gICAgICAgICAgICB9KTtcbiAgICB9KTtcbn07XG5cbmV4cG9ydCBjb25zdCBQT1NQb3N0UmVxdWVzdCA9ICh1cmwsIHBvc3QsIEFQSURBVEEgPSBcIlwiKSA9PiB7XG4gICAgcG9zdC5sb2dnZWRfaW5fdXNlcl9pZCA9IGFwaWZfc2NyaXB0LmxvZ2dlZF9pbi51c2VyX2lkO1xuXG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgbGV0IHNlc3Npb25faWQgPSBHZXRTZXNzaW9uSWQoKTtcblxuICAgICAgICBsZXQgaGFzaCA9IHNlc3Npb25faWQgPyBHZW5lcmF0ZUhhc2goc2Vzc2lvbl9pZCwgQVBJREFUQSkgOiBcIlwiO1xuXG4gICAgICAgIGZldGNoKHVybCwge1xuICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgIGhlYWRlcnM6IG5ldyBIZWFkZXJzKHtcbiAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICAgICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgICAgICAgIGF1dGhrZXk6IGhhc2gsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHBvc3QpLFxuICAgICAgICB9KVxuICAgICAgICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkpXG4gICAgICAgICAgICAudGhlbigoanNvbikgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChPYmplY3Qua2V5cyhqc29uKS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAgICAgICAgIGpzb24uc3VjY2VzcyA9PT0gZmFsc2UgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICEhanNvbj8uc2Vzc2lvbl9pZCAmJlxuICAgICAgICAgICAgICAgICAgICAgICAganNvbi5zdGF0dXMgPT09IDQwMVxuICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF9zZXRTZXNzaW9uKGpzb24uc2Vzc2lvbl9pZCk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIFBPU1Bvc3RSZXF1ZXN0KHVybCwgcG9zdCwgQVBJREFUQSkudGhlbigocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKGpzb24pO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgcmVzb2x2ZShqc29uKTtcbiAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAuY2F0Y2goKCkgPT4ge1xuICAgICAgICAgICAgICAgIHJlc29sdmUoW10pO1xuICAgICAgICAgICAgfSk7XG4gICAgfSk7XG59O1xuXG4vKipcbiAqXG4gKiBAcGFyYW0gc3RyaW5nIHVybCBSZXF1ZXN0IFVSTC5cbiAqIEBwYXJhbSBvYmplY3QgZm9ybURhdGEgRm9ybURhdGEgT2JqZWN0XG4gKiBAcmV0dXJuc1xuICovXG5leHBvcnQgY29uc3QgUE9TUG9zdFJlcXVlc3RXaXRoRmlsZVVwbG9hZGVyID0gKHVybCwgZm9ybURhdGEpID0+IHtcbiAgICBmb3JtRGF0YS5hcHBlbmQoXCJsb2dnZWRfaW5fdXNlcl9pZFwiLCBhcGlmX3NjcmlwdC5sb2dnZWRfaW4udXNlcl9pZCk7XG5cbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICBsZXQgc2Vzc2lvbl9pZCA9IEdldFNlc3Npb25JZCgpO1xuXG4gICAgICAgIGxldCBoYXNoID0gc2Vzc2lvbl9pZCA/IEdlbmVyYXRlSGFzaChzZXNzaW9uX2lkKSA6IFwiXCI7XG5cbiAgICAgICAgZmV0Y2godXJsLCB7XG4gICAgICAgICAgICBtZXRob2Q6IFwiUE9TVFwiLFxuICAgICAgICAgICAgY29udGVudFR5cGU6IGZhbHNlLFxuICAgICAgICAgICAgcHJvY2Vzc0RhdGE6IGZhbHNlLFxuICAgICAgICAgICAgaGVhZGVyczogbmV3IEhlYWRlcnMoe1xuICAgICAgICAgICAgICAgIGF1dGhrZXk6IGhhc2gsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIGJvZHk6IGZvcm1EYXRhLFxuICAgICAgICB9KVxuICAgICAgICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkpXG4gICAgICAgICAgICAudGhlbigoanNvbikgPT4ge1xuICAgICAgICAgICAgICAgIHJlc29sdmUoanNvbik7XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAgICAgICByZXNvbHZlKFtdKTtcbiAgICAgICAgICAgIH0pO1xuICAgIH0pO1xufTtcblxuZXhwb3J0IGNvbnN0IFBPU0dldFNlc3Npb25JRFJlcXVlc3QgPSAodXJsKSA9PiB7XG4gICAgY29uc3QgcG9zdCA9IHtcbiAgICAgICAgbG9nZ2VkX2luX3VzZXJfaWQ6IGFwaWZfc2NyaXB0LmxvZ2dlZF9pbi51c2VyX2lkLFxuICAgIH07XG5cbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICBsZXQgc2Vzc2lvbl9pZCA9IEdldFNlc3Npb25JZCgpO1xuICAgICAgICBsZXQgaGFzaCA9IHNlc3Npb25faWQgPyBHZW5lcmF0ZUhhc2goc2Vzc2lvbl9pZCkgOiBcIlwiO1xuXG4gICAgICAgIGZldGNoKHVybCwge1xuICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcbiAgICAgICAgICAgIGhlYWRlcnM6IG5ldyBIZWFkZXJzKHtcbiAgICAgICAgICAgICAgICBcIkNvbnRlbnQtVHlwZVwiOiBcImFwcGxpY2F0aW9uL2pzb25cIixcbiAgICAgICAgICAgICAgICBBY2NlcHQ6IFwiYXBwbGljYXRpb24vanNvblwiLFxuICAgICAgICAgICAgICAgIGF1dGhrZXk6IGhhc2gsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIGJvZHk6IEpTT04uc3RyaW5naWZ5KHBvc3QpLFxuICAgICAgICB9KVxuICAgICAgICAgICAgLnRoZW4oKHJlc3BvbnNlKSA9PiByZXNwb25zZS5qc29uKCkpXG4gICAgICAgICAgICAudGhlbigoanNvbikgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChcbiAgICAgICAgICAgICAgICAgICAganNvbi5zdWNjZXNzID09PSBmYWxzZSAmJlxuICAgICAgICAgICAgICAgICAgICAhIWpzb24/LnNlc3Npb25faWQgJiZcbiAgICAgICAgICAgICAgICAgICAganNvbi5zdGF0dXMgPT09IDQwMVxuICAgICAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICAgICAgICBfc2V0U2Vzc2lvbihqc29uLnNlc3Npb25faWQpO1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKFtdKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlKFtdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KVxuICAgICAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAgICAgICByZXNvbHZlKFtdKTtcbiAgICAgICAgICAgIH0pO1xuICAgIH0pO1xufTtcblxuZXhwb3J0IGNvbnN0IGdldFRvYXN0RHVyYXRpb24gPSAoKSA9PiB7XG4gICAgbGV0IGR1cmF0aW9uID0gYXBpZl9zY3JpcHQud2t3Y3Bvc190b2FzdF9kdXJhdGlvbjtcblxuICAgIGR1cmF0aW9uID0gcGFyc2VJbnQoZHVyYXRpb24pID8gcGFyc2VJbnQoZHVyYXRpb24pIDogMjAwMDtcblxuICAgIHJldHVybiBhcHBseUZpbHRlcnMoTU9ESUZZX1RPQVNUX1NIT1dfRFVSQVRJT04sIGR1cmF0aW9uKTtcbn07XG5cbmNvbnN0IF9zZXRTZXNzaW9uID0gKHNlc3Npb25faWQpID0+IHtcbiAgICBpZiAobG9jYWxTdG9yYWdlKSB7XG4gICAgICAgIGxvY2FsU3RvcmFnZS5zZXRJdGVtKFwiV0tXQ1BPU19BUElfU0VTU0lPTl9JRFwiLCBzZXNzaW9uX2lkKTtcbiAgICB9XG59O1xuXG4vKipcbiAqIEdldCBqd3QgdG9rZW4gdG8gY29ubmVjdCBzb2NrZXQuXG4gKlxuICogQHJldHVybnMgSnd0IHRva2VuIG9yIGZhbHNlIGlmIHRva2VuIG5vdCBmb3VuZC5cbiAqL1xuZXhwb3J0IGNvbnN0IGdldFRva2VuID0gYXN5bmMgKEFQSSA9IFwiXCIpID0+IHtcbiAgICBsZXQgdG9rZW4gPSBmYWxzZTtcbiAgICBsZXQgQVBJREFUQSA9IHdrd2Nwb3NfdmFyaWFibGU7XG4gICAgaWYgKEFQSSAhPT0gXCJcIikge1xuICAgICAgICBBUElEQVRBID0gQVBJO1xuICAgIH1cbiAgICBhd2FpdCBQT1NQb3N0UmVxdWVzdChBUElEQVRBLldLX0dFVF9KV1RfVE9LRU5fRU5EUE9JTlQsIHt9LCBBUElEQVRBKS50aGVuKFxuICAgICAgICAocmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIHRva2VuID1cbiAgICAgICAgICAgICAgICAhIXJlc3BvbnNlICYmICFyZXNwb25zZT8uZXJyb3IgJiYgISFyZXNwb25zZT8udG9rZW5cbiAgICAgICAgICAgICAgICAgICAgPyByZXNwb25zZS50b2tlblxuICAgICAgICAgICAgICAgICAgICA6IGZhbHNlO1xuICAgICAgICB9LFxuICAgICk7XG4gICAgcmV0dXJuIHRva2VuO1xufTtcblxuLyoqXG4gKiBHZXQgdG9rZW4gZGF0YS5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gdG9rZW4gSldUIHRva2VuLlxuICpcbiAqIEByZXR1cm5zIHtvYmplY3R8Ym9vbH0gdG9rZW5EYXRhIFRva2VuIGRhdGEgb3IgZmFsc2UuXG4gKi9cbmV4cG9ydCBjb25zdCBnZXRUb2tlbkRhdGEgPSAodG9rZW4pID0+IHtcbiAgICBsZXQgdG9rZW5EYXRhID0gZmFsc2U7XG4gICAgbGV0IHBheWxvYWQgPSB0b2tlbi5zcGxpdChcIi5cIik7XG4gICAgcGF5bG9hZCA9ICEhcGF5bG9hZD8ubGVuZ3RoICYmIHBheWxvYWQubGVuZ3RoID4gMiA/IHBheWxvYWRbMV0gOiBmYWxzZTtcblxuICAgIGlmIChwYXlsb2FkKSB7XG4gICAgICAgIHRva2VuRGF0YSA9IEpTT04ucGFyc2UoYXRvYihwYXlsb2FkKSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHRva2VuRGF0YTtcbn07XG5cbi8qKlxuICogIEZldGNoIHJlcXVlc3QuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IG1ldGhvZCBSZXF1ZXN0IG1ldGhvZC5cbiAqIEBwYXJhbSB7c3RyaW5nfSB1cmwgUmVxdWVzdCB1cmwuXG4gKiBAcGFyYW0ge29iamVjdH0gYm9keSBSZXF1ZXN0IG9iamVjdC5cbiAqIEBwYXJhbSB7b2JqZWN0fSBoZWFkZXJzIFJlcXVlc3QgaGVhZGVycy5cbiAqXG4gKiBAcmV0dXJucyB7b2JqZWN0IHwgZXJyb3IgfSBSZXNwb25zZS5cbiAqL1xuY29uc3QgZmV0Y2hSZXF1ZXN0ID0gYXN5bmMgKFxuICAgIG1ldGhvZCA9IFwiUE9TVFwiLFxuICAgIHVybCA9IFwiXCIsXG4gICAgYm9keSA9IHt9LFxuICAgIGhlYWRlcnMgPSB7fSxcbikgPT4ge1xuICAgIHRyeSB7XG4gICAgICAgIGxldCByZXF1ZXN0RGF0YSA9IHtcbiAgICAgICAgICAgIG1ldGhvZDogbWV0aG9kLFxuICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkXCIsXG4gICAgICAgICAgICAgICAgXCJDYWNoZS1Db250cm9sXCI6IFwibm8tY2FjaGVcIixcbiAgICAgICAgICAgICAgICAuLi5oZWFkZXJzLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGJvZHk6IG5ldyBVUkxTZWFyY2hQYXJhbXMoYm9keSksXG4gICAgICAgIH07XG5cbiAgICAgICAgbGV0IHJlc3BvbnNlID0gYXdhaXQgZmV0Y2godXJsLCByZXF1ZXN0RGF0YSkudGhlbigocmVzcG9uc2UpID0+XG4gICAgICAgICAgICByZXNwb25zZS5vayA/IHJlc3BvbnNlLmpzb24oKSA6IGZhbHNlLFxuICAgICAgICApO1xuXG4gICAgICAgIHJldHVybiByZXNwb25zZTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICB9XG59O1xuIiwidmFyIHZhcmlhYmxlX2FycmF5ID0gYXBpZl9zY3JpcHQucG9zX3RyO1xudmFyIHRyYW5zbGF0aW9ucyA9IHZhcmlhYmxlX2FycmF5O1xudHJhbnNsYXRpb25zLmN1cnJlbmN5X2NvZGUgPSBcIlwiO1xudHJhbnNsYXRpb25zLnVzZXJfbG9naW4gPSAwO1xudHJhbnNsYXRpb25zLnBhZ2UgPSAwO1xuXG5leHBvcnQgY29uc3QgdHJhbnNsYXRpb24gPSB0cmFuc2xhdGlvbnM7XG4iLCJtb2R1bGUuZXhwb3J0cyA9IChmdW5jdGlvbigpIHsgcmV0dXJuIHRoaXNbXCJSZWFjdFwiXTsgfSgpKTsiLCJtb2R1bGUuZXhwb3J0cyA9IChmdW5jdGlvbigpIHsgcmV0dXJuIHRoaXNbXCJ3cFwiXVtcImhvb2tzXCJdOyB9KCkpOyIsIm1vZHVsZS5leHBvcnRzID0gKGZ1bmN0aW9uKCkgeyByZXR1cm4gdGhpc1tcIndwXCJdW1wiaTE4blwiXTsgfSgpKTsiLCJmdW5jdGlvbiBhc3luY0dlbmVyYXRvclN0ZXAobiwgdCwgZSwgciwgbywgYSwgYykge1xuICB0cnkge1xuICAgIHZhciBpID0gblthXShjKSxcbiAgICAgIHUgPSBpLnZhbHVlO1xuICB9IGNhdGNoIChuKSB7XG4gICAgcmV0dXJuIHZvaWQgZShuKTtcbiAgfVxuICBpLmRvbmUgPyB0KHUpIDogUHJvbWlzZS5yZXNvbHZlKHUpLnRoZW4ociwgbyk7XG59XG5mdW5jdGlvbiBfYXN5bmNUb0dlbmVyYXRvcihuKSB7XG4gIHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgdmFyIHQgPSB0aGlzLFxuICAgICAgZSA9IGFyZ3VtZW50cztcbiAgICByZXR1cm4gbmV3IFByb21pc2UoZnVuY3Rpb24gKHIsIG8pIHtcbiAgICAgIHZhciBhID0gbi5hcHBseSh0LCBlKTtcbiAgICAgIGZ1bmN0aW9uIF9uZXh0KG4pIHtcbiAgICAgICAgYXN5bmNHZW5lcmF0b3JTdGVwKGEsIHIsIG8sIF9uZXh0LCBfdGhyb3csIFwibmV4dFwiLCBuKTtcbiAgICAgIH1cbiAgICAgIGZ1bmN0aW9uIF90aHJvdyhuKSB7XG4gICAgICAgIGFzeW5jR2VuZXJhdG9yU3RlcChhLCByLCBvLCBfbmV4dCwgX3Rocm93LCBcInRocm93XCIsIG4pO1xuICAgICAgfVxuICAgICAgX25leHQodm9pZCAwKTtcbiAgICB9KTtcbiAgfTtcbn1cbmV4cG9ydCB7IF9hc3luY1RvR2VuZXJhdG9yIGFzIGRlZmF1bHQgfTsiLCJpbXBvcnQgdG9Qcm9wZXJ0eUtleSBmcm9tIFwiLi90b1Byb3BlcnR5S2V5LmpzXCI7XG5mdW5jdGlvbiBfZGVmaW5lUHJvcGVydHkoZSwgciwgdCkge1xuICByZXR1cm4gKHIgPSB0b1Byb3BlcnR5S2V5KHIpKSBpbiBlID8gT2JqZWN0LmRlZmluZVByb3BlcnR5KGUsIHIsIHtcbiAgICB2YWx1ZTogdCxcbiAgICBlbnVtZXJhYmxlOiAhMCxcbiAgICBjb25maWd1cmFibGU6ICEwLFxuICAgIHdyaXRhYmxlOiAhMFxuICB9KSA6IGVbcl0gPSB0LCBlO1xufVxuZXhwb3J0IHsgX2RlZmluZVByb3BlcnR5IGFzIGRlZmF1bHQgfTsiLCJpbXBvcnQgX3R5cGVvZiBmcm9tIFwiLi90eXBlb2YuanNcIjtcbmZ1bmN0aW9uIHRvUHJpbWl0aXZlKHQsIHIpIHtcbiAgaWYgKFwib2JqZWN0XCIgIT0gX3R5cGVvZih0KSB8fCAhdCkgcmV0dXJuIHQ7XG4gIHZhciBlID0gdFtTeW1ib2wudG9QcmltaXRpdmVdO1xuICBpZiAodm9pZCAwICE9PSBlKSB7XG4gICAgdmFyIGkgPSBlLmNhbGwodCwgciB8fCBcImRlZmF1bHRcIik7XG4gICAgaWYgKFwib2JqZWN0XCIgIT0gX3R5cGVvZihpKSkgcmV0dXJuIGk7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihcIkBAdG9QcmltaXRpdmUgbXVzdCByZXR1cm4gYSBwcmltaXRpdmUgdmFsdWUuXCIpO1xuICB9XG4gIHJldHVybiAoXCJzdHJpbmdcIiA9PT0gciA/IFN0cmluZyA6IE51bWJlcikodCk7XG59XG5leHBvcnQgeyB0b1ByaW1pdGl2ZSBhcyBkZWZhdWx0IH07IiwiaW1wb3J0IF90eXBlb2YgZnJvbSBcIi4vdHlwZW9mLmpzXCI7XG5pbXBvcnQgdG9QcmltaXRpdmUgZnJvbSBcIi4vdG9QcmltaXRpdmUuanNcIjtcbmZ1bmN0aW9uIHRvUHJvcGVydHlLZXkodCkge1xuICB2YXIgaSA9IHRvUHJpbWl0aXZlKHQsIFwic3RyaW5nXCIpO1xuICByZXR1cm4gXCJzeW1ib2xcIiA9PSBfdHlwZW9mKGkpID8gaSA6IGkgKyBcIlwiO1xufVxuZXhwb3J0IHsgdG9Qcm9wZXJ0eUtleSBhcyBkZWZhdWx0IH07IiwiZnVuY3Rpb24gX3R5cGVvZihvKSB7XG4gIFwiQGJhYmVsL2hlbHBlcnMgLSB0eXBlb2ZcIjtcblxuICByZXR1cm4gX3R5cGVvZiA9IFwiZnVuY3Rpb25cIiA9PSB0eXBlb2YgU3ltYm9sICYmIFwic3ltYm9sXCIgPT0gdHlwZW9mIFN5bWJvbC5pdGVyYXRvciA/IGZ1bmN0aW9uIChvKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBvO1xuICB9IDogZnVuY3Rpb24gKG8pIHtcbiAgICByZXR1cm4gbyAmJiBcImZ1bmN0aW9uXCIgPT0gdHlwZW9mIFN5bWJvbCAmJiBvLmNvbnN0cnVjdG9yID09PSBTeW1ib2wgJiYgbyAhPT0gU3ltYm9sLnByb3RvdHlwZSA/IFwic3ltYm9sXCIgOiB0eXBlb2YgbztcbiAgfSwgX3R5cGVvZihvKTtcbn1cbmV4cG9ydCB7IF90eXBlb2YgYXMgZGVmYXVsdCB9OyIsIi8qXG4gKiBEZXhpZS5qcyAtIGEgbWluaW1hbGlzdGljIHdyYXBwZXIgZm9yIEluZGV4ZWREQlxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cbiAqXG4gKiBCeSBEYXZpZCBGYWhsYW5kZXIsIGRhdmlkLmZhaGxhbmRlckBnbWFpbC5jb21cbiAqXG4gKiBWZXJzaW9uIDMuMi43LCBXZWQgTWFyIDIwIDIwMjRcbiAqXG4gKiBodHRwczovL2RleGllLm9yZ1xuICpcbiAqIEFwYWNoZSBMaWNlbnNlIFZlcnNpb24gMi4wLCBKYW51YXJ5IDIwMDQsIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9cbiAqL1xuIFxuY29uc3QgX2dsb2JhbCA9IHR5cGVvZiBnbG9iYWxUaGlzICE9PSAndW5kZWZpbmVkJyA/IGdsb2JhbFRoaXMgOlxuICAgIHR5cGVvZiBzZWxmICE9PSAndW5kZWZpbmVkJyA/IHNlbGYgOlxuICAgICAgICB0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyA/IHdpbmRvdyA6XG4gICAgICAgICAgICBnbG9iYWw7XG5cbmNvbnN0IGtleXMgPSBPYmplY3Qua2V5cztcbmNvbnN0IGlzQXJyYXkgPSBBcnJheS5pc0FycmF5O1xuaWYgKHR5cGVvZiBQcm9taXNlICE9PSAndW5kZWZpbmVkJyAmJiAhX2dsb2JhbC5Qcm9taXNlKSB7XG4gICAgX2dsb2JhbC5Qcm9taXNlID0gUHJvbWlzZTtcbn1cbmZ1bmN0aW9uIGV4dGVuZChvYmosIGV4dGVuc2lvbikge1xuICAgIGlmICh0eXBlb2YgZXh0ZW5zaW9uICE9PSAnb2JqZWN0JylcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICBrZXlzKGV4dGVuc2lvbikuZm9yRWFjaChmdW5jdGlvbiAoa2V5KSB7XG4gICAgICAgIG9ialtrZXldID0gZXh0ZW5zaW9uW2tleV07XG4gICAgfSk7XG4gICAgcmV0dXJuIG9iajtcbn1cbmNvbnN0IGdldFByb3RvID0gT2JqZWN0LmdldFByb3RvdHlwZU9mO1xuY29uc3QgX2hhc093biA9IHt9Lmhhc093blByb3BlcnR5O1xuZnVuY3Rpb24gaGFzT3duKG9iaiwgcHJvcCkge1xuICAgIHJldHVybiBfaGFzT3duLmNhbGwob2JqLCBwcm9wKTtcbn1cbmZ1bmN0aW9uIHByb3BzKHByb3RvLCBleHRlbnNpb24pIHtcbiAgICBpZiAodHlwZW9mIGV4dGVuc2lvbiA9PT0gJ2Z1bmN0aW9uJylcbiAgICAgICAgZXh0ZW5zaW9uID0gZXh0ZW5zaW9uKGdldFByb3RvKHByb3RvKSk7XG4gICAgKHR5cGVvZiBSZWZsZWN0ID09PSBcInVuZGVmaW5lZFwiID8ga2V5cyA6IFJlZmxlY3Qub3duS2V5cykoZXh0ZW5zaW9uKS5mb3JFYWNoKGtleSA9PiB7XG4gICAgICAgIHNldFByb3AocHJvdG8sIGtleSwgZXh0ZW5zaW9uW2tleV0pO1xuICAgIH0pO1xufVxuY29uc3QgZGVmaW5lUHJvcGVydHkgPSBPYmplY3QuZGVmaW5lUHJvcGVydHk7XG5mdW5jdGlvbiBzZXRQcm9wKG9iaiwgcHJvcCwgZnVuY3Rpb25PckdldFNldCwgb3B0aW9ucykge1xuICAgIGRlZmluZVByb3BlcnR5KG9iaiwgcHJvcCwgZXh0ZW5kKGZ1bmN0aW9uT3JHZXRTZXQgJiYgaGFzT3duKGZ1bmN0aW9uT3JHZXRTZXQsIFwiZ2V0XCIpICYmIHR5cGVvZiBmdW5jdGlvbk9yR2V0U2V0LmdldCA9PT0gJ2Z1bmN0aW9uJyA/XG4gICAgICAgIHsgZ2V0OiBmdW5jdGlvbk9yR2V0U2V0LmdldCwgc2V0OiBmdW5jdGlvbk9yR2V0U2V0LnNldCwgY29uZmlndXJhYmxlOiB0cnVlIH0gOlxuICAgICAgICB7IHZhbHVlOiBmdW5jdGlvbk9yR2V0U2V0LCBjb25maWd1cmFibGU6IHRydWUsIHdyaXRhYmxlOiB0cnVlIH0sIG9wdGlvbnMpKTtcbn1cbmZ1bmN0aW9uIGRlcml2ZShDaGlsZCkge1xuICAgIHJldHVybiB7XG4gICAgICAgIGZyb206IGZ1bmN0aW9uIChQYXJlbnQpIHtcbiAgICAgICAgICAgIENoaWxkLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUoUGFyZW50LnByb3RvdHlwZSk7XG4gICAgICAgICAgICBzZXRQcm9wKENoaWxkLnByb3RvdHlwZSwgXCJjb25zdHJ1Y3RvclwiLCBDaGlsZCk7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIGV4dGVuZDogcHJvcHMuYmluZChudWxsLCBDaGlsZC5wcm90b3R5cGUpXG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgfTtcbn1cbmNvbnN0IGdldE93blByb3BlcnR5RGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3I7XG5mdW5jdGlvbiBnZXRQcm9wZXJ0eURlc2NyaXB0b3Iob2JqLCBwcm9wKSB7XG4gICAgY29uc3QgcGQgPSBnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3Iob2JqLCBwcm9wKTtcbiAgICBsZXQgcHJvdG87XG4gICAgcmV0dXJuIHBkIHx8IChwcm90byA9IGdldFByb3RvKG9iaikpICYmIGdldFByb3BlcnR5RGVzY3JpcHRvcihwcm90bywgcHJvcCk7XG59XG5jb25zdCBfc2xpY2UgPSBbXS5zbGljZTtcbmZ1bmN0aW9uIHNsaWNlKGFyZ3MsIHN0YXJ0LCBlbmQpIHtcbiAgICByZXR1cm4gX3NsaWNlLmNhbGwoYXJncywgc3RhcnQsIGVuZCk7XG59XG5mdW5jdGlvbiBvdmVycmlkZShvcmlnRnVuYywgb3ZlcnJpZGVkRmFjdG9yeSkge1xuICAgIHJldHVybiBvdmVycmlkZWRGYWN0b3J5KG9yaWdGdW5jKTtcbn1cbmZ1bmN0aW9uIGFzc2VydChiKSB7XG4gICAgaWYgKCFiKVxuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJBc3NlcnRpb24gRmFpbGVkXCIpO1xufVxuZnVuY3Rpb24gYXNhcCQxKGZuKSB7XG4gICAgaWYgKF9nbG9iYWwuc2V0SW1tZWRpYXRlKVxuICAgICAgICBzZXRJbW1lZGlhdGUoZm4pO1xuICAgIGVsc2VcbiAgICAgICAgc2V0VGltZW91dChmbiwgMCk7XG59XG5mdW5jdGlvbiBhcnJheVRvT2JqZWN0KGFycmF5LCBleHRyYWN0b3IpIHtcbiAgICByZXR1cm4gYXJyYXkucmVkdWNlKChyZXN1bHQsIGl0ZW0sIGkpID0+IHtcbiAgICAgICAgdmFyIG5hbWVBbmRWYWx1ZSA9IGV4dHJhY3RvcihpdGVtLCBpKTtcbiAgICAgICAgaWYgKG5hbWVBbmRWYWx1ZSlcbiAgICAgICAgICAgIHJlc3VsdFtuYW1lQW5kVmFsdWVbMF1dID0gbmFtZUFuZFZhbHVlWzFdO1xuICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgIH0sIHt9KTtcbn1cbmZ1bmN0aW9uIHRyeUNhdGNoKGZuLCBvbmVycm9yLCBhcmdzKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgZm4uYXBwbHkobnVsbCwgYXJncyk7XG4gICAgfVxuICAgIGNhdGNoIChleCkge1xuICAgICAgICBvbmVycm9yICYmIG9uZXJyb3IoZXgpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIGdldEJ5S2V5UGF0aChvYmosIGtleVBhdGgpIHtcbiAgICBpZiAodHlwZW9mIGtleVBhdGggPT09ICdzdHJpbmcnICYmIGhhc093bihvYmosIGtleVBhdGgpKVxuICAgICAgICByZXR1cm4gb2JqW2tleVBhdGhdO1xuICAgIGlmICgha2V5UGF0aClcbiAgICAgICAgcmV0dXJuIG9iajtcbiAgICBpZiAodHlwZW9mIGtleVBhdGggIT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHZhciBydiA9IFtdO1xuICAgICAgICBmb3IgKHZhciBpID0gMCwgbCA9IGtleVBhdGgubGVuZ3RoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICB2YXIgdmFsID0gZ2V0QnlLZXlQYXRoKG9iaiwga2V5UGF0aFtpXSk7XG4gICAgICAgICAgICBydi5wdXNoKHZhbCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJ2O1xuICAgIH1cbiAgICB2YXIgcGVyaW9kID0ga2V5UGF0aC5pbmRleE9mKCcuJyk7XG4gICAgaWYgKHBlcmlvZCAhPT0gLTEpIHtcbiAgICAgICAgdmFyIGlubmVyT2JqID0gb2JqW2tleVBhdGguc3Vic3RyKDAsIHBlcmlvZCldO1xuICAgICAgICByZXR1cm4gaW5uZXJPYmogPT0gbnVsbCA/IHVuZGVmaW5lZCA6IGdldEJ5S2V5UGF0aChpbm5lck9iaiwga2V5UGF0aC5zdWJzdHIocGVyaW9kICsgMSkpO1xuICAgIH1cbiAgICByZXR1cm4gdW5kZWZpbmVkO1xufVxuZnVuY3Rpb24gc2V0QnlLZXlQYXRoKG9iaiwga2V5UGF0aCwgdmFsdWUpIHtcbiAgICBpZiAoIW9iaiB8fCBrZXlQYXRoID09PSB1bmRlZmluZWQpXG4gICAgICAgIHJldHVybjtcbiAgICBpZiAoJ2lzRnJvemVuJyBpbiBPYmplY3QgJiYgT2JqZWN0LmlzRnJvemVuKG9iaikpXG4gICAgICAgIHJldHVybjtcbiAgICBpZiAodHlwZW9mIGtleVBhdGggIT09ICdzdHJpbmcnICYmICdsZW5ndGgnIGluIGtleVBhdGgpIHtcbiAgICAgICAgYXNzZXJ0KHR5cGVvZiB2YWx1ZSAhPT0gJ3N0cmluZycgJiYgJ2xlbmd0aCcgaW4gdmFsdWUpO1xuICAgICAgICBmb3IgKHZhciBpID0gMCwgbCA9IGtleVBhdGgubGVuZ3RoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoW2ldLCB2YWx1ZVtpXSk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICAgIHZhciBwZXJpb2QgPSBrZXlQYXRoLmluZGV4T2YoJy4nKTtcbiAgICAgICAgaWYgKHBlcmlvZCAhPT0gLTEpIHtcbiAgICAgICAgICAgIHZhciBjdXJyZW50S2V5UGF0aCA9IGtleVBhdGguc3Vic3RyKDAsIHBlcmlvZCk7XG4gICAgICAgICAgICB2YXIgcmVtYWluaW5nS2V5UGF0aCA9IGtleVBhdGguc3Vic3RyKHBlcmlvZCArIDEpO1xuICAgICAgICAgICAgaWYgKHJlbWFpbmluZ0tleVBhdGggPT09IFwiXCIpXG4gICAgICAgICAgICAgICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzQXJyYXkob2JqKSAmJiAhaXNOYU4ocGFyc2VJbnQoY3VycmVudEtleVBhdGgpKSlcbiAgICAgICAgICAgICAgICAgICAgICAgIG9iai5zcGxpY2UoY3VycmVudEtleVBhdGgsIDEpO1xuICAgICAgICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICAgICAgICBkZWxldGUgb2JqW2N1cnJlbnRLZXlQYXRoXTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgICAgICBvYmpbY3VycmVudEtleVBhdGhdID0gdmFsdWU7XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICB2YXIgaW5uZXJPYmogPSBvYmpbY3VycmVudEtleVBhdGhdO1xuICAgICAgICAgICAgICAgIGlmICghaW5uZXJPYmogfHwgIWhhc093bihvYmosIGN1cnJlbnRLZXlQYXRoKSlcbiAgICAgICAgICAgICAgICAgICAgaW5uZXJPYmogPSAob2JqW2N1cnJlbnRLZXlQYXRoXSA9IHt9KTtcbiAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgoaW5uZXJPYmosIHJlbWFpbmluZ0tleVBhdGgsIHZhbHVlKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAgICAgaWYgKGlzQXJyYXkob2JqKSAmJiAhaXNOYU4ocGFyc2VJbnQoa2V5UGF0aCkpKVxuICAgICAgICAgICAgICAgICAgICBvYmouc3BsaWNlKGtleVBhdGgsIDEpO1xuICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgZGVsZXRlIG9ialtrZXlQYXRoXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICBvYmpba2V5UGF0aF0gPSB2YWx1ZTtcbiAgICAgICAgfVxuICAgIH1cbn1cbmZ1bmN0aW9uIGRlbEJ5S2V5UGF0aChvYmosIGtleVBhdGgpIHtcbiAgICBpZiAodHlwZW9mIGtleVBhdGggPT09ICdzdHJpbmcnKVxuICAgICAgICBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoLCB1bmRlZmluZWQpO1xuICAgIGVsc2UgaWYgKCdsZW5ndGgnIGluIGtleVBhdGgpXG4gICAgICAgIFtdLm1hcC5jYWxsKGtleVBhdGgsIGZ1bmN0aW9uIChrcCkge1xuICAgICAgICAgICAgc2V0QnlLZXlQYXRoKG9iaiwga3AsIHVuZGVmaW5lZCk7XG4gICAgICAgIH0pO1xufVxuZnVuY3Rpb24gc2hhbGxvd0Nsb25lKG9iaikge1xuICAgIHZhciBydiA9IHt9O1xuICAgIGZvciAodmFyIG0gaW4gb2JqKSB7XG4gICAgICAgIGlmIChoYXNPd24ob2JqLCBtKSlcbiAgICAgICAgICAgIHJ2W21dID0gb2JqW21dO1xuICAgIH1cbiAgICByZXR1cm4gcnY7XG59XG5jb25zdCBjb25jYXQgPSBbXS5jb25jYXQ7XG5mdW5jdGlvbiBmbGF0dGVuKGEpIHtcbiAgICByZXR1cm4gY29uY2F0LmFwcGx5KFtdLCBhKTtcbn1cbmNvbnN0IGludHJpbnNpY1R5cGVOYW1lcyA9IFwiQmlnVWludDY0QXJyYXksQmlnSW50NjRBcnJheSxBcnJheSxCb29sZWFuLFN0cmluZyxEYXRlLFJlZ0V4cCxCbG9iLEZpbGUsRmlsZUxpc3QsRmlsZVN5c3RlbUZpbGVIYW5kbGUsRmlsZVN5c3RlbURpcmVjdG9yeUhhbmRsZSxBcnJheUJ1ZmZlcixEYXRhVmlldyxVaW50OENsYW1wZWRBcnJheSxJbWFnZUJpdG1hcCxJbWFnZURhdGEsTWFwLFNldCxDcnlwdG9LZXlcIlxuICAgIC5zcGxpdCgnLCcpLmNvbmNhdChmbGF0dGVuKFs4LCAxNiwgMzIsIDY0XS5tYXAobnVtID0+IFtcIkludFwiLCBcIlVpbnRcIiwgXCJGbG9hdFwiXS5tYXAodCA9PiB0ICsgbnVtICsgXCJBcnJheVwiKSkpKS5maWx0ZXIodCA9PiBfZ2xvYmFsW3RdKTtcbmNvbnN0IGludHJpbnNpY1R5cGVzID0gaW50cmluc2ljVHlwZU5hbWVzLm1hcCh0ID0+IF9nbG9iYWxbdF0pO1xuYXJyYXlUb09iamVjdChpbnRyaW5zaWNUeXBlTmFtZXMsIHggPT4gW3gsIHRydWVdKTtcbmxldCBjaXJjdWxhclJlZnMgPSBudWxsO1xuZnVuY3Rpb24gZGVlcENsb25lKGFueSkge1xuICAgIGNpcmN1bGFyUmVmcyA9IHR5cGVvZiBXZWFrTWFwICE9PSAndW5kZWZpbmVkJyAmJiBuZXcgV2Vha01hcCgpO1xuICAgIGNvbnN0IHJ2ID0gaW5uZXJEZWVwQ2xvbmUoYW55KTtcbiAgICBjaXJjdWxhclJlZnMgPSBudWxsO1xuICAgIHJldHVybiBydjtcbn1cbmZ1bmN0aW9uIGlubmVyRGVlcENsb25lKGFueSkge1xuICAgIGlmICghYW55IHx8IHR5cGVvZiBhbnkgIT09ICdvYmplY3QnKVxuICAgICAgICByZXR1cm4gYW55O1xuICAgIGxldCBydiA9IGNpcmN1bGFyUmVmcyAmJiBjaXJjdWxhclJlZnMuZ2V0KGFueSk7XG4gICAgaWYgKHJ2KVxuICAgICAgICByZXR1cm4gcnY7XG4gICAgaWYgKGlzQXJyYXkoYW55KSkge1xuICAgICAgICBydiA9IFtdO1xuICAgICAgICBjaXJjdWxhclJlZnMgJiYgY2lyY3VsYXJSZWZzLnNldChhbnksIHJ2KTtcbiAgICAgICAgZm9yICh2YXIgaSA9IDAsIGwgPSBhbnkubGVuZ3RoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICBydi5wdXNoKGlubmVyRGVlcENsb25lKGFueVtpXSkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGVsc2UgaWYgKGludHJpbnNpY1R5cGVzLmluZGV4T2YoYW55LmNvbnN0cnVjdG9yKSA+PSAwKSB7XG4gICAgICAgIHJ2ID0gYW55O1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgY29uc3QgcHJvdG8gPSBnZXRQcm90byhhbnkpO1xuICAgICAgICBydiA9IHByb3RvID09PSBPYmplY3QucHJvdG90eXBlID8ge30gOiBPYmplY3QuY3JlYXRlKHByb3RvKTtcbiAgICAgICAgY2lyY3VsYXJSZWZzICYmIGNpcmN1bGFyUmVmcy5zZXQoYW55LCBydik7XG4gICAgICAgIGZvciAodmFyIHByb3AgaW4gYW55KSB7XG4gICAgICAgICAgICBpZiAoaGFzT3duKGFueSwgcHJvcCkpIHtcbiAgICAgICAgICAgICAgICBydltwcm9wXSA9IGlubmVyRGVlcENsb25lKGFueVtwcm9wXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJ2O1xufVxuY29uc3QgeyB0b1N0cmluZyB9ID0ge307XG5mdW5jdGlvbiB0b1N0cmluZ1RhZyhvKSB7XG4gICAgcmV0dXJuIHRvU3RyaW5nLmNhbGwobykuc2xpY2UoOCwgLTEpO1xufVxuY29uc3QgaXRlcmF0b3JTeW1ib2wgPSB0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyA/XG4gICAgU3ltYm9sLml0ZXJhdG9yIDpcbiAgICAnQEBpdGVyYXRvcic7XG5jb25zdCBnZXRJdGVyYXRvck9mID0gdHlwZW9mIGl0ZXJhdG9yU3ltYm9sID09PSBcInN5bWJvbFwiID8gZnVuY3Rpb24gKHgpIHtcbiAgICB2YXIgaTtcbiAgICByZXR1cm4geCAhPSBudWxsICYmIChpID0geFtpdGVyYXRvclN5bWJvbF0pICYmIGkuYXBwbHkoeCk7XG59IDogZnVuY3Rpb24gKCkgeyByZXR1cm4gbnVsbDsgfTtcbmNvbnN0IE5PX0NIQVJfQVJSQVkgPSB7fTtcbmZ1bmN0aW9uIGdldEFycmF5T2YoYXJyYXlMaWtlKSB7XG4gICAgdmFyIGksIGEsIHgsIGl0O1xuICAgIGlmIChhcmd1bWVudHMubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIGlmIChpc0FycmF5KGFycmF5TGlrZSkpXG4gICAgICAgICAgICByZXR1cm4gYXJyYXlMaWtlLnNsaWNlKCk7XG4gICAgICAgIGlmICh0aGlzID09PSBOT19DSEFSX0FSUkFZICYmIHR5cGVvZiBhcnJheUxpa2UgPT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgcmV0dXJuIFthcnJheUxpa2VdO1xuICAgICAgICBpZiAoKGl0ID0gZ2V0SXRlcmF0b3JPZihhcnJheUxpa2UpKSkge1xuICAgICAgICAgICAgYSA9IFtdO1xuICAgICAgICAgICAgd2hpbGUgKCh4ID0gaXQubmV4dCgpKSwgIXguZG9uZSlcbiAgICAgICAgICAgICAgICBhLnB1c2goeC52YWx1ZSk7XG4gICAgICAgICAgICByZXR1cm4gYTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYXJyYXlMaWtlID09IG51bGwpXG4gICAgICAgICAgICByZXR1cm4gW2FycmF5TGlrZV07XG4gICAgICAgIGkgPSBhcnJheUxpa2UubGVuZ3RoO1xuICAgICAgICBpZiAodHlwZW9mIGkgPT09ICdudW1iZXInKSB7XG4gICAgICAgICAgICBhID0gbmV3IEFycmF5KGkpO1xuICAgICAgICAgICAgd2hpbGUgKGktLSlcbiAgICAgICAgICAgICAgICBhW2ldID0gYXJyYXlMaWtlW2ldO1xuICAgICAgICAgICAgcmV0dXJuIGE7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIFthcnJheUxpa2VdO1xuICAgIH1cbiAgICBpID0gYXJndW1lbnRzLmxlbmd0aDtcbiAgICBhID0gbmV3IEFycmF5KGkpO1xuICAgIHdoaWxlIChpLS0pXG4gICAgICAgIGFbaV0gPSBhcmd1bWVudHNbaV07XG4gICAgcmV0dXJuIGE7XG59XG5jb25zdCBpc0FzeW5jRnVuY3Rpb24gPSB0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJ1xuICAgID8gKGZuKSA9PiBmbltTeW1ib2wudG9TdHJpbmdUYWddID09PSAnQXN5bmNGdW5jdGlvbidcbiAgICA6ICgpID0+IGZhbHNlO1xuXG52YXIgZGVidWcgPSB0eXBlb2YgbG9jYXRpb24gIT09ICd1bmRlZmluZWQnICYmXG4gICAgL14oaHR0cHxodHRwcyk6XFwvXFwvKGxvY2FsaG9zdHwxMjdcXC4wXFwuMFxcLjEpLy50ZXN0KGxvY2F0aW9uLmhyZWYpO1xuZnVuY3Rpb24gc2V0RGVidWcodmFsdWUsIGZpbHRlcikge1xuICAgIGRlYnVnID0gdmFsdWU7XG4gICAgbGlicmFyeUZpbHRlciA9IGZpbHRlcjtcbn1cbnZhciBsaWJyYXJ5RmlsdGVyID0gKCkgPT4gdHJ1ZTtcbmNvbnN0IE5FRURTX1RIUk9XX0ZPUl9TVEFDSyA9ICFuZXcgRXJyb3IoXCJcIikuc3RhY2s7XG5mdW5jdGlvbiBnZXRFcnJvcldpdGhTdGFjaygpIHtcbiAgICBpZiAoTkVFRFNfVEhST1dfRk9SX1NUQUNLKVxuICAgICAgICB0cnkge1xuICAgICAgICAgICAgZ2V0RXJyb3JXaXRoU3RhY2suYXJndW1lbnRzO1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCk7XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIHJldHVybiBlO1xuICAgICAgICB9XG4gICAgcmV0dXJuIG5ldyBFcnJvcigpO1xufVxuZnVuY3Rpb24gcHJldHR5U3RhY2soZXhjZXB0aW9uLCBudW1JZ25vcmVkRnJhbWVzKSB7XG4gICAgdmFyIHN0YWNrID0gZXhjZXB0aW9uLnN0YWNrO1xuICAgIGlmICghc3RhY2spXG4gICAgICAgIHJldHVybiBcIlwiO1xuICAgIG51bUlnbm9yZWRGcmFtZXMgPSAobnVtSWdub3JlZEZyYW1lcyB8fCAwKTtcbiAgICBpZiAoc3RhY2suaW5kZXhPZihleGNlcHRpb24ubmFtZSkgPT09IDApXG4gICAgICAgIG51bUlnbm9yZWRGcmFtZXMgKz0gKGV4Y2VwdGlvbi5uYW1lICsgZXhjZXB0aW9uLm1lc3NhZ2UpLnNwbGl0KCdcXG4nKS5sZW5ndGg7XG4gICAgcmV0dXJuIHN0YWNrLnNwbGl0KCdcXG4nKVxuICAgICAgICAuc2xpY2UobnVtSWdub3JlZEZyYW1lcylcbiAgICAgICAgLmZpbHRlcihsaWJyYXJ5RmlsdGVyKVxuICAgICAgICAubWFwKGZyYW1lID0+IFwiXFxuXCIgKyBmcmFtZSlcbiAgICAgICAgLmpvaW4oJycpO1xufVxuXG52YXIgZGV4aWVFcnJvck5hbWVzID0gW1xuICAgICdNb2RpZnknLFxuICAgICdCdWxrJyxcbiAgICAnT3BlbkZhaWxlZCcsXG4gICAgJ1ZlcnNpb25DaGFuZ2UnLFxuICAgICdTY2hlbWEnLFxuICAgICdVcGdyYWRlJyxcbiAgICAnSW52YWxpZFRhYmxlJyxcbiAgICAnTWlzc2luZ0FQSScsXG4gICAgJ05vU3VjaERhdGFiYXNlJyxcbiAgICAnSW52YWxpZEFyZ3VtZW50JyxcbiAgICAnU3ViVHJhbnNhY3Rpb24nLFxuICAgICdVbnN1cHBvcnRlZCcsXG4gICAgJ0ludGVybmFsJyxcbiAgICAnRGF0YWJhc2VDbG9zZWQnLFxuICAgICdQcmVtYXR1cmVDb21taXQnLFxuICAgICdGb3JlaWduQXdhaXQnXG5dO1xudmFyIGlkYkRvbUVycm9yTmFtZXMgPSBbXG4gICAgJ1Vua25vd24nLFxuICAgICdDb25zdHJhaW50JyxcbiAgICAnRGF0YScsXG4gICAgJ1RyYW5zYWN0aW9uSW5hY3RpdmUnLFxuICAgICdSZWFkT25seScsXG4gICAgJ1ZlcnNpb24nLFxuICAgICdOb3RGb3VuZCcsXG4gICAgJ0ludmFsaWRTdGF0ZScsXG4gICAgJ0ludmFsaWRBY2Nlc3MnLFxuICAgICdBYm9ydCcsXG4gICAgJ1RpbWVvdXQnLFxuICAgICdRdW90YUV4Y2VlZGVkJyxcbiAgICAnU3ludGF4JyxcbiAgICAnRGF0YUNsb25lJ1xuXTtcbnZhciBlcnJvckxpc3QgPSBkZXhpZUVycm9yTmFtZXMuY29uY2F0KGlkYkRvbUVycm9yTmFtZXMpO1xudmFyIGRlZmF1bHRUZXh0cyA9IHtcbiAgICBWZXJzaW9uQ2hhbmdlZDogXCJEYXRhYmFzZSB2ZXJzaW9uIGNoYW5nZWQgYnkgb3RoZXIgZGF0YWJhc2UgY29ubmVjdGlvblwiLFxuICAgIERhdGFiYXNlQ2xvc2VkOiBcIkRhdGFiYXNlIGhhcyBiZWVuIGNsb3NlZFwiLFxuICAgIEFib3J0OiBcIlRyYW5zYWN0aW9uIGFib3J0ZWRcIixcbiAgICBUcmFuc2FjdGlvbkluYWN0aXZlOiBcIlRyYW5zYWN0aW9uIGhhcyBhbHJlYWR5IGNvbXBsZXRlZCBvciBmYWlsZWRcIixcbiAgICBNaXNzaW5nQVBJOiBcIkluZGV4ZWREQiBBUEkgbWlzc2luZy4gUGxlYXNlIHZpc2l0IGh0dHBzOi8vdGlueXVybC5jb20veTJ1dXZza2JcIlxufTtcbmZ1bmN0aW9uIERleGllRXJyb3IobmFtZSwgbXNnKSB7XG4gICAgdGhpcy5fZSA9IGdldEVycm9yV2l0aFN0YWNrKCk7XG4gICAgdGhpcy5uYW1lID0gbmFtZTtcbiAgICB0aGlzLm1lc3NhZ2UgPSBtc2c7XG59XG5kZXJpdmUoRGV4aWVFcnJvcikuZnJvbShFcnJvcikuZXh0ZW5kKHtcbiAgICBzdGFjazoge1xuICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLl9zdGFjayB8fFxuICAgICAgICAgICAgICAgICh0aGlzLl9zdGFjayA9IHRoaXMubmFtZSArIFwiOiBcIiArIHRoaXMubWVzc2FnZSArIHByZXR0eVN0YWNrKHRoaXMuX2UsIDIpKTtcbiAgICAgICAgfVxuICAgIH0sXG4gICAgdG9TdHJpbmc6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHRoaXMubmFtZSArIFwiOiBcIiArIHRoaXMubWVzc2FnZTsgfVxufSk7XG5mdW5jdGlvbiBnZXRNdWx0aUVycm9yTWVzc2FnZShtc2csIGZhaWx1cmVzKSB7XG4gICAgcmV0dXJuIG1zZyArIFwiLiBFcnJvcnM6IFwiICsgT2JqZWN0LmtleXMoZmFpbHVyZXMpXG4gICAgICAgIC5tYXAoa2V5ID0+IGZhaWx1cmVzW2tleV0udG9TdHJpbmcoKSlcbiAgICAgICAgLmZpbHRlcigodiwgaSwgcykgPT4gcy5pbmRleE9mKHYpID09PSBpKVxuICAgICAgICAuam9pbignXFxuJyk7XG59XG5mdW5jdGlvbiBNb2RpZnlFcnJvcihtc2csIGZhaWx1cmVzLCBzdWNjZXNzQ291bnQsIGZhaWxlZEtleXMpIHtcbiAgICB0aGlzLl9lID0gZ2V0RXJyb3JXaXRoU3RhY2soKTtcbiAgICB0aGlzLmZhaWx1cmVzID0gZmFpbHVyZXM7XG4gICAgdGhpcy5mYWlsZWRLZXlzID0gZmFpbGVkS2V5cztcbiAgICB0aGlzLnN1Y2Nlc3NDb3VudCA9IHN1Y2Nlc3NDb3VudDtcbiAgICB0aGlzLm1lc3NhZ2UgPSBnZXRNdWx0aUVycm9yTWVzc2FnZShtc2csIGZhaWx1cmVzKTtcbn1cbmRlcml2ZShNb2RpZnlFcnJvcikuZnJvbShEZXhpZUVycm9yKTtcbmZ1bmN0aW9uIEJ1bGtFcnJvcihtc2csIGZhaWx1cmVzKSB7XG4gICAgdGhpcy5fZSA9IGdldEVycm9yV2l0aFN0YWNrKCk7XG4gICAgdGhpcy5uYW1lID0gXCJCdWxrRXJyb3JcIjtcbiAgICB0aGlzLmZhaWx1cmVzID0gT2JqZWN0LmtleXMoZmFpbHVyZXMpLm1hcChwb3MgPT4gZmFpbHVyZXNbcG9zXSk7XG4gICAgdGhpcy5mYWlsdXJlc0J5UG9zID0gZmFpbHVyZXM7XG4gICAgdGhpcy5tZXNzYWdlID0gZ2V0TXVsdGlFcnJvck1lc3NhZ2UobXNnLCBmYWlsdXJlcyk7XG59XG5kZXJpdmUoQnVsa0Vycm9yKS5mcm9tKERleGllRXJyb3IpO1xudmFyIGVycm5hbWVzID0gZXJyb3JMaXN0LnJlZHVjZSgob2JqLCBuYW1lKSA9PiAob2JqW25hbWVdID0gbmFtZSArIFwiRXJyb3JcIiwgb2JqKSwge30pO1xuY29uc3QgQmFzZUV4Y2VwdGlvbiA9IERleGllRXJyb3I7XG52YXIgZXhjZXB0aW9ucyA9IGVycm9yTGlzdC5yZWR1Y2UoKG9iaiwgbmFtZSkgPT4ge1xuICAgIHZhciBmdWxsTmFtZSA9IG5hbWUgKyBcIkVycm9yXCI7XG4gICAgZnVuY3Rpb24gRGV4aWVFcnJvcihtc2dPcklubmVyLCBpbm5lcikge1xuICAgICAgICB0aGlzLl9lID0gZ2V0RXJyb3JXaXRoU3RhY2soKTtcbiAgICAgICAgdGhpcy5uYW1lID0gZnVsbE5hbWU7XG4gICAgICAgIGlmICghbXNnT3JJbm5lcikge1xuICAgICAgICAgICAgdGhpcy5tZXNzYWdlID0gZGVmYXVsdFRleHRzW25hbWVdIHx8IGZ1bGxOYW1lO1xuICAgICAgICAgICAgdGhpcy5pbm5lciA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodHlwZW9mIG1zZ09ySW5uZXIgPT09ICdzdHJpbmcnKSB7XG4gICAgICAgICAgICB0aGlzLm1lc3NhZ2UgPSBgJHttc2dPcklubmVyfSR7IWlubmVyID8gJycgOiAnXFxuICcgKyBpbm5lcn1gO1xuICAgICAgICAgICAgdGhpcy5pbm5lciA9IGlubmVyIHx8IG51bGw7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodHlwZW9mIG1zZ09ySW5uZXIgPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICB0aGlzLm1lc3NhZ2UgPSBgJHttc2dPcklubmVyLm5hbWV9ICR7bXNnT3JJbm5lci5tZXNzYWdlfWA7XG4gICAgICAgICAgICB0aGlzLmlubmVyID0gbXNnT3JJbm5lcjtcbiAgICAgICAgfVxuICAgIH1cbiAgICBkZXJpdmUoRGV4aWVFcnJvcikuZnJvbShCYXNlRXhjZXB0aW9uKTtcbiAgICBvYmpbbmFtZV0gPSBEZXhpZUVycm9yO1xuICAgIHJldHVybiBvYmo7XG59LCB7fSk7XG5leGNlcHRpb25zLlN5bnRheCA9IFN5bnRheEVycm9yO1xuZXhjZXB0aW9ucy5UeXBlID0gVHlwZUVycm9yO1xuZXhjZXB0aW9ucy5SYW5nZSA9IFJhbmdlRXJyb3I7XG52YXIgZXhjZXB0aW9uTWFwID0gaWRiRG9tRXJyb3JOYW1lcy5yZWR1Y2UoKG9iaiwgbmFtZSkgPT4ge1xuICAgIG9ialtuYW1lICsgXCJFcnJvclwiXSA9IGV4Y2VwdGlvbnNbbmFtZV07XG4gICAgcmV0dXJuIG9iajtcbn0sIHt9KTtcbmZ1bmN0aW9uIG1hcEVycm9yKGRvbUVycm9yLCBtZXNzYWdlKSB7XG4gICAgaWYgKCFkb21FcnJvciB8fCBkb21FcnJvciBpbnN0YW5jZW9mIERleGllRXJyb3IgfHwgZG9tRXJyb3IgaW5zdGFuY2VvZiBUeXBlRXJyb3IgfHwgZG9tRXJyb3IgaW5zdGFuY2VvZiBTeW50YXhFcnJvciB8fCAhZG9tRXJyb3IubmFtZSB8fCAhZXhjZXB0aW9uTWFwW2RvbUVycm9yLm5hbWVdKVxuICAgICAgICByZXR1cm4gZG9tRXJyb3I7XG4gICAgdmFyIHJ2ID0gbmV3IGV4Y2VwdGlvbk1hcFtkb21FcnJvci5uYW1lXShtZXNzYWdlIHx8IGRvbUVycm9yLm1lc3NhZ2UsIGRvbUVycm9yKTtcbiAgICBpZiAoXCJzdGFja1wiIGluIGRvbUVycm9yKSB7XG4gICAgICAgIHNldFByb3AocnYsIFwic3RhY2tcIiwgeyBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5pbm5lci5zdGFjaztcbiAgICAgICAgICAgIH0gfSk7XG4gICAgfVxuICAgIHJldHVybiBydjtcbn1cbnZhciBmdWxsTmFtZUV4Y2VwdGlvbnMgPSBlcnJvckxpc3QucmVkdWNlKChvYmosIG5hbWUpID0+IHtcbiAgICBpZiAoW1wiU3ludGF4XCIsIFwiVHlwZVwiLCBcIlJhbmdlXCJdLmluZGV4T2YobmFtZSkgPT09IC0xKVxuICAgICAgICBvYmpbbmFtZSArIFwiRXJyb3JcIl0gPSBleGNlcHRpb25zW25hbWVdO1xuICAgIHJldHVybiBvYmo7XG59LCB7fSk7XG5mdWxsTmFtZUV4Y2VwdGlvbnMuTW9kaWZ5RXJyb3IgPSBNb2RpZnlFcnJvcjtcbmZ1bGxOYW1lRXhjZXB0aW9ucy5EZXhpZUVycm9yID0gRGV4aWVFcnJvcjtcbmZ1bGxOYW1lRXhjZXB0aW9ucy5CdWxrRXJyb3IgPSBCdWxrRXJyb3I7XG5cbmZ1bmN0aW9uIG5vcCgpIHsgfVxuZnVuY3Rpb24gbWlycm9yKHZhbCkgeyByZXR1cm4gdmFsOyB9XG5mdW5jdGlvbiBwdXJlRnVuY3Rpb25DaGFpbihmMSwgZjIpIHtcbiAgICBpZiAoZjEgPT0gbnVsbCB8fCBmMSA9PT0gbWlycm9yKVxuICAgICAgICByZXR1cm4gZjI7XG4gICAgcmV0dXJuIGZ1bmN0aW9uICh2YWwpIHtcbiAgICAgICAgcmV0dXJuIGYyKGYxKHZhbCkpO1xuICAgIH07XG59XG5mdW5jdGlvbiBjYWxsQm90aChvbjEsIG9uMikge1xuICAgIHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgICAgIG9uMS5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICBvbjIuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICB9O1xufVxuZnVuY3Rpb24gaG9va0NyZWF0aW5nQ2hhaW4oZjEsIGYyKSB7XG4gICAgaWYgKGYxID09PSBub3ApXG4gICAgICAgIHJldHVybiBmMjtcbiAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcmVzID0gZjEuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgaWYgKHJlcyAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAgICAgYXJndW1lbnRzWzBdID0gcmVzO1xuICAgICAgICB2YXIgb25zdWNjZXNzID0gdGhpcy5vbnN1Y2Nlc3MsXG4gICAgICAgIG9uZXJyb3IgPSB0aGlzLm9uZXJyb3I7XG4gICAgICAgIHRoaXMub25zdWNjZXNzID0gbnVsbDtcbiAgICAgICAgdGhpcy5vbmVycm9yID0gbnVsbDtcbiAgICAgICAgdmFyIHJlczIgPSBmMi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICBpZiAob25zdWNjZXNzKVxuICAgICAgICAgICAgdGhpcy5vbnN1Y2Nlc3MgPSB0aGlzLm9uc3VjY2VzcyA/IGNhbGxCb3RoKG9uc3VjY2VzcywgdGhpcy5vbnN1Y2Nlc3MpIDogb25zdWNjZXNzO1xuICAgICAgICBpZiAob25lcnJvcilcbiAgICAgICAgICAgIHRoaXMub25lcnJvciA9IHRoaXMub25lcnJvciA/IGNhbGxCb3RoKG9uZXJyb3IsIHRoaXMub25lcnJvcikgOiBvbmVycm9yO1xuICAgICAgICByZXR1cm4gcmVzMiAhPT0gdW5kZWZpbmVkID8gcmVzMiA6IHJlcztcbiAgICB9O1xufVxuZnVuY3Rpb24gaG9va0RlbGV0aW5nQ2hhaW4oZjEsIGYyKSB7XG4gICAgaWYgKGYxID09PSBub3ApXG4gICAgICAgIHJldHVybiBmMjtcbiAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgICBmMS5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICB2YXIgb25zdWNjZXNzID0gdGhpcy5vbnN1Y2Nlc3MsXG4gICAgICAgIG9uZXJyb3IgPSB0aGlzLm9uZXJyb3I7XG4gICAgICAgIHRoaXMub25zdWNjZXNzID0gdGhpcy5vbmVycm9yID0gbnVsbDtcbiAgICAgICAgZjIuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgaWYgKG9uc3VjY2VzcylcbiAgICAgICAgICAgIHRoaXMub25zdWNjZXNzID0gdGhpcy5vbnN1Y2Nlc3MgPyBjYWxsQm90aChvbnN1Y2Nlc3MsIHRoaXMub25zdWNjZXNzKSA6IG9uc3VjY2VzcztcbiAgICAgICAgaWYgKG9uZXJyb3IpXG4gICAgICAgICAgICB0aGlzLm9uZXJyb3IgPSB0aGlzLm9uZXJyb3IgPyBjYWxsQm90aChvbmVycm9yLCB0aGlzLm9uZXJyb3IpIDogb25lcnJvcjtcbiAgICB9O1xufVxuZnVuY3Rpb24gaG9va1VwZGF0aW5nQ2hhaW4oZjEsIGYyKSB7XG4gICAgaWYgKGYxID09PSBub3ApXG4gICAgICAgIHJldHVybiBmMjtcbiAgICByZXR1cm4gZnVuY3Rpb24gKG1vZGlmaWNhdGlvbnMpIHtcbiAgICAgICAgdmFyIHJlcyA9IGYxLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7XG4gICAgICAgIGV4dGVuZChtb2RpZmljYXRpb25zLCByZXMpO1xuICAgICAgICB2YXIgb25zdWNjZXNzID0gdGhpcy5vbnN1Y2Nlc3MsXG4gICAgICAgIG9uZXJyb3IgPSB0aGlzLm9uZXJyb3I7XG4gICAgICAgIHRoaXMub25zdWNjZXNzID0gbnVsbDtcbiAgICAgICAgdGhpcy5vbmVycm9yID0gbnVsbDtcbiAgICAgICAgdmFyIHJlczIgPSBmMi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICBpZiAob25zdWNjZXNzKVxuICAgICAgICAgICAgdGhpcy5vbnN1Y2Nlc3MgPSB0aGlzLm9uc3VjY2VzcyA/IGNhbGxCb3RoKG9uc3VjY2VzcywgdGhpcy5vbnN1Y2Nlc3MpIDogb25zdWNjZXNzO1xuICAgICAgICBpZiAob25lcnJvcilcbiAgICAgICAgICAgIHRoaXMub25lcnJvciA9IHRoaXMub25lcnJvciA/IGNhbGxCb3RoKG9uZXJyb3IsIHRoaXMub25lcnJvcikgOiBvbmVycm9yO1xuICAgICAgICByZXR1cm4gcmVzID09PSB1bmRlZmluZWQgP1xuICAgICAgICAgICAgKHJlczIgPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IHJlczIpIDpcbiAgICAgICAgICAgIChleHRlbmQocmVzLCByZXMyKSk7XG4gICAgfTtcbn1cbmZ1bmN0aW9uIHJldmVyc2VTdG9wcGFibGVFdmVudENoYWluKGYxLCBmMikge1xuICAgIGlmIChmMSA9PT0gbm9wKVxuICAgICAgICByZXR1cm4gZjI7XG4gICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgaWYgKGYyLmFwcGx5KHRoaXMsIGFyZ3VtZW50cykgPT09IGZhbHNlKVxuICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICByZXR1cm4gZjEuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICB9O1xufVxuZnVuY3Rpb24gcHJvbWlzYWJsZUNoYWluKGYxLCBmMikge1xuICAgIGlmIChmMSA9PT0gbm9wKVxuICAgICAgICByZXR1cm4gZjI7XG4gICAgcmV0dXJuIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHJlcyA9IGYxLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7XG4gICAgICAgIGlmIChyZXMgJiYgdHlwZW9mIHJlcy50aGVuID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICB2YXIgdGhpeiA9IHRoaXMsIGkgPSBhcmd1bWVudHMubGVuZ3RoLCBhcmdzID0gbmV3IEFycmF5KGkpO1xuICAgICAgICAgICAgd2hpbGUgKGktLSlcbiAgICAgICAgICAgICAgICBhcmdzW2ldID0gYXJndW1lbnRzW2ldO1xuICAgICAgICAgICAgcmV0dXJuIHJlcy50aGVuKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gZjIuYXBwbHkodGhpeiwgYXJncyk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gZjIuYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICB9O1xufVxuXG52YXIgSU5URVJOQUwgPSB7fTtcbmNvbnN0IExPTkdfU1RBQ0tTX0NMSVBfTElNSVQgPSAxMDAsXG5NQVhfTE9OR19TVEFDS1MgPSAyMCwgWk9ORV9FQ0hPX0xJTUlUID0gMTAwLCBbcmVzb2x2ZWROYXRpdmVQcm9taXNlLCBuYXRpdmVQcm9taXNlUHJvdG8sIHJlc29sdmVkR2xvYmFsUHJvbWlzZV0gPSB0eXBlb2YgUHJvbWlzZSA9PT0gJ3VuZGVmaW5lZCcgP1xuICAgIFtdIDpcbiAgICAoKCkgPT4ge1xuICAgICAgICBsZXQgZ2xvYmFsUCA9IFByb21pc2UucmVzb2x2ZSgpO1xuICAgICAgICBpZiAodHlwZW9mIGNyeXB0byA9PT0gJ3VuZGVmaW5lZCcgfHwgIWNyeXB0by5zdWJ0bGUpXG4gICAgICAgICAgICByZXR1cm4gW2dsb2JhbFAsIGdldFByb3RvKGdsb2JhbFApLCBnbG9iYWxQXTtcbiAgICAgICAgY29uc3QgbmF0aXZlUCA9IGNyeXB0by5zdWJ0bGUuZGlnZXN0KFwiU0hBLTUxMlwiLCBuZXcgVWludDhBcnJheShbMF0pKTtcbiAgICAgICAgcmV0dXJuIFtcbiAgICAgICAgICAgIG5hdGl2ZVAsXG4gICAgICAgICAgICBnZXRQcm90byhuYXRpdmVQKSxcbiAgICAgICAgICAgIGdsb2JhbFBcbiAgICAgICAgXTtcbiAgICB9KSgpLCBuYXRpdmVQcm9taXNlVGhlbiA9IG5hdGl2ZVByb21pc2VQcm90byAmJiBuYXRpdmVQcm9taXNlUHJvdG8udGhlbjtcbmNvbnN0IE5hdGl2ZVByb21pc2UgPSByZXNvbHZlZE5hdGl2ZVByb21pc2UgJiYgcmVzb2x2ZWROYXRpdmVQcm9taXNlLmNvbnN0cnVjdG9yO1xuY29uc3QgcGF0Y2hHbG9iYWxQcm9taXNlID0gISFyZXNvbHZlZEdsb2JhbFByb21pc2U7XG52YXIgc3RhY2tfYmVpbmdfZ2VuZXJhdGVkID0gZmFsc2U7XG52YXIgc2NoZWR1bGVQaHlzaWNhbFRpY2sgPSByZXNvbHZlZEdsb2JhbFByb21pc2UgP1xuICAgICgpID0+IHsgcmVzb2x2ZWRHbG9iYWxQcm9taXNlLnRoZW4ocGh5c2ljYWxUaWNrKTsgfVxuICAgIDpcbiAgICAgICAgX2dsb2JhbC5zZXRJbW1lZGlhdGUgP1xuICAgICAgICAgICAgc2V0SW1tZWRpYXRlLmJpbmQobnVsbCwgcGh5c2ljYWxUaWNrKSA6XG4gICAgICAgICAgICBfZ2xvYmFsLk11dGF0aW9uT2JzZXJ2ZXIgP1xuICAgICAgICAgICAgICAgICgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGhpZGRlbkRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJkaXZcIik7XG4gICAgICAgICAgICAgICAgICAgIChuZXcgTXV0YXRpb25PYnNlcnZlcigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBwaHlzaWNhbFRpY2soKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGhpZGRlbkRpdiA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIH0pKS5vYnNlcnZlKGhpZGRlbkRpdiwgeyBhdHRyaWJ1dGVzOiB0cnVlIH0pO1xuICAgICAgICAgICAgICAgICAgICBoaWRkZW5EaXYuc2V0QXR0cmlidXRlKCdpJywgJzEnKTtcbiAgICAgICAgICAgICAgICB9IDpcbiAgICAgICAgICAgICAgICAoKSA9PiB7IHNldFRpbWVvdXQocGh5c2ljYWxUaWNrLCAwKTsgfTtcbnZhciBhc2FwID0gZnVuY3Rpb24gKGNhbGxiYWNrLCBhcmdzKSB7XG4gICAgbWljcm90aWNrUXVldWUucHVzaChbY2FsbGJhY2ssIGFyZ3NdKTtcbiAgICBpZiAobmVlZHNOZXdQaHlzaWNhbFRpY2spIHtcbiAgICAgICAgc2NoZWR1bGVQaHlzaWNhbFRpY2soKTtcbiAgICAgICAgbmVlZHNOZXdQaHlzaWNhbFRpY2sgPSBmYWxzZTtcbiAgICB9XG59O1xudmFyIGlzT3V0c2lkZU1pY3JvVGljayA9IHRydWUsXG5uZWVkc05ld1BoeXNpY2FsVGljayA9IHRydWUsXG51bmhhbmRsZWRFcnJvcnMgPSBbXSxcbnJlamVjdGluZ0Vycm9ycyA9IFtdLFxuY3VycmVudEZ1bGZpbGxlciA9IG51bGwsIHJlamVjdGlvbk1hcHBlciA9IG1pcnJvcjtcbnZhciBnbG9iYWxQU0QgPSB7XG4gICAgaWQ6ICdnbG9iYWwnLFxuICAgIGdsb2JhbDogdHJ1ZSxcbiAgICByZWY6IDAsXG4gICAgdW5oYW5kbGVkczogW10sXG4gICAgb251bmhhbmRsZWQ6IGdsb2JhbEVycm9yLFxuICAgIHBncDogZmFsc2UsXG4gICAgZW52OiB7fSxcbiAgICBmaW5hbGl6ZTogZnVuY3Rpb24gKCkge1xuICAgICAgICB0aGlzLnVuaGFuZGxlZHMuZm9yRWFjaCh1aCA9PiB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGdsb2JhbEVycm9yKHVoWzBdLCB1aFsxXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZSkgeyB9XG4gICAgICAgIH0pO1xuICAgIH1cbn07XG52YXIgUFNEID0gZ2xvYmFsUFNEO1xudmFyIG1pY3JvdGlja1F1ZXVlID0gW107XG52YXIgbnVtU2NoZWR1bGVkQ2FsbHMgPSAwO1xudmFyIHRpY2tGaW5hbGl6ZXJzID0gW107XG5mdW5jdGlvbiBEZXhpZVByb21pc2UoZm4pIHtcbiAgICBpZiAodHlwZW9mIHRoaXMgIT09ICdvYmplY3QnKVxuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdQcm9taXNlcyBtdXN0IGJlIGNvbnN0cnVjdGVkIHZpYSBuZXcnKTtcbiAgICB0aGlzLl9saXN0ZW5lcnMgPSBbXTtcbiAgICB0aGlzLm9udW5jYXRjaGVkID0gbm9wO1xuICAgIHRoaXMuX2xpYiA9IGZhbHNlO1xuICAgIHZhciBwc2QgPSAodGhpcy5fUFNEID0gUFNEKTtcbiAgICBpZiAoZGVidWcpIHtcbiAgICAgICAgdGhpcy5fc3RhY2tIb2xkZXIgPSBnZXRFcnJvcldpdGhTdGFjaygpO1xuICAgICAgICB0aGlzLl9wcmV2ID0gbnVsbDtcbiAgICAgICAgdGhpcy5fbnVtUHJldiA9IDA7XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgaWYgKGZuICE9PSBJTlRFUk5BTClcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ05vdCBhIGZ1bmN0aW9uJyk7XG4gICAgICAgIHRoaXMuX3N0YXRlID0gYXJndW1lbnRzWzFdO1xuICAgICAgICB0aGlzLl92YWx1ZSA9IGFyZ3VtZW50c1syXTtcbiAgICAgICAgaWYgKHRoaXMuX3N0YXRlID09PSBmYWxzZSlcbiAgICAgICAgICAgIGhhbmRsZVJlamVjdGlvbih0aGlzLCB0aGlzLl92YWx1ZSk7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5fc3RhdGUgPSBudWxsO1xuICAgIHRoaXMuX3ZhbHVlID0gbnVsbDtcbiAgICArK3BzZC5yZWY7XG4gICAgZXhlY3V0ZVByb21pc2VUYXNrKHRoaXMsIGZuKTtcbn1cbmNvbnN0IHRoZW5Qcm9wID0ge1xuICAgIGdldDogZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgcHNkID0gUFNELCBtaWNyb1Rhc2tJZCA9IHRvdGFsRWNob2VzO1xuICAgICAgICBmdW5jdGlvbiB0aGVuKG9uRnVsZmlsbGVkLCBvblJlamVjdGVkKSB7XG4gICAgICAgICAgICB2YXIgcG9zc2libGVBd2FpdCA9ICFwc2QuZ2xvYmFsICYmIChwc2QgIT09IFBTRCB8fCBtaWNyb1Rhc2tJZCAhPT0gdG90YWxFY2hvZXMpO1xuICAgICAgICAgICAgY29uc3QgY2xlYW51cCA9IHBvc3NpYmxlQXdhaXQgJiYgIWRlY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgICB2YXIgcnYgPSBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICBwcm9wYWdhdGVUb0xpc3RlbmVyKHRoaXMsIG5ldyBMaXN0ZW5lcihuYXRpdmVBd2FpdENvbXBhdGlibGVXcmFwKG9uRnVsZmlsbGVkLCBwc2QsIHBvc3NpYmxlQXdhaXQsIGNsZWFudXApLCBuYXRpdmVBd2FpdENvbXBhdGlibGVXcmFwKG9uUmVqZWN0ZWQsIHBzZCwgcG9zc2libGVBd2FpdCwgY2xlYW51cCksIHJlc29sdmUsIHJlamVjdCwgcHNkKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGRlYnVnICYmIGxpbmtUb1ByZXZpb3VzUHJvbWlzZShydiwgdGhpcyk7XG4gICAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICAgIH1cbiAgICAgICAgdGhlbi5wcm90b3R5cGUgPSBJTlRFUk5BTDtcbiAgICAgICAgcmV0dXJuIHRoZW47XG4gICAgfSxcbiAgICBzZXQ6IGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICBzZXRQcm9wKHRoaXMsICd0aGVuJywgdmFsdWUgJiYgdmFsdWUucHJvdG90eXBlID09PSBJTlRFUk5BTCA/XG4gICAgICAgICAgICB0aGVuUHJvcCA6XG4gICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgZ2V0OiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHNldDogdGhlblByb3Auc2V0XG4gICAgICAgICAgICB9KTtcbiAgICB9XG59O1xucHJvcHMoRGV4aWVQcm9taXNlLnByb3RvdHlwZSwge1xuICAgIHRoZW46IHRoZW5Qcm9wLFxuICAgIF90aGVuOiBmdW5jdGlvbiAob25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQpIHtcbiAgICAgICAgcHJvcGFnYXRlVG9MaXN0ZW5lcih0aGlzLCBuZXcgTGlzdGVuZXIobnVsbCwgbnVsbCwgb25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQsIFBTRCkpO1xuICAgIH0sXG4gICAgY2F0Y2g6IGZ1bmN0aW9uIChvblJlamVjdGVkKSB7XG4gICAgICAgIGlmIChhcmd1bWVudHMubGVuZ3RoID09PSAxKVxuICAgICAgICAgICAgcmV0dXJuIHRoaXMudGhlbihudWxsLCBvblJlamVjdGVkKTtcbiAgICAgICAgdmFyIHR5cGUgPSBhcmd1bWVudHNbMF0sIGhhbmRsZXIgPSBhcmd1bWVudHNbMV07XG4gICAgICAgIHJldHVybiB0eXBlb2YgdHlwZSA9PT0gJ2Z1bmN0aW9uJyA/IHRoaXMudGhlbihudWxsLCBlcnIgPT5cbiAgICAgICAgZXJyIGluc3RhbmNlb2YgdHlwZSA/IGhhbmRsZXIoZXJyKSA6IFByb21pc2VSZWplY3QoZXJyKSlcbiAgICAgICAgICAgIDogdGhpcy50aGVuKG51bGwsIGVyciA9PlxuICAgICAgICAgICAgZXJyICYmIGVyci5uYW1lID09PSB0eXBlID8gaGFuZGxlcihlcnIpIDogUHJvbWlzZVJlamVjdChlcnIpKTtcbiAgICB9LFxuICAgIGZpbmFsbHk6IGZ1bmN0aW9uIChvbkZpbmFsbHkpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMudGhlbih2YWx1ZSA9PiB7XG4gICAgICAgICAgICBvbkZpbmFsbHkoKTtcbiAgICAgICAgICAgIHJldHVybiB2YWx1ZTtcbiAgICAgICAgfSwgZXJyID0+IHtcbiAgICAgICAgICAgIG9uRmluYWxseSgpO1xuICAgICAgICAgICAgcmV0dXJuIFByb21pc2VSZWplY3QoZXJyKTtcbiAgICAgICAgfSk7XG4gICAgfSxcbiAgICBzdGFjazoge1xuICAgICAgICBnZXQ6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGlmICh0aGlzLl9zdGFjaylcbiAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5fc3RhY2s7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHN0YWNrX2JlaW5nX2dlbmVyYXRlZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgdmFyIHN0YWNrcyA9IGdldFN0YWNrKHRoaXMsIFtdLCBNQVhfTE9OR19TVEFDS1MpO1xuICAgICAgICAgICAgICAgIHZhciBzdGFjayA9IHN0YWNrcy5qb2luKFwiXFxuRnJvbSBwcmV2aW91czogXCIpO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9zdGF0ZSAhPT0gbnVsbClcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fc3RhY2sgPSBzdGFjaztcbiAgICAgICAgICAgICAgICByZXR1cm4gc3RhY2s7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBmaW5hbGx5IHtcbiAgICAgICAgICAgICAgICBzdGFja19iZWluZ19nZW5lcmF0ZWQgPSBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0sXG4gICAgdGltZW91dDogZnVuY3Rpb24gKG1zLCBtc2cpIHtcbiAgICAgICAgcmV0dXJuIG1zIDwgSW5maW5pdHkgP1xuICAgICAgICAgICAgbmV3IERleGllUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgdmFyIGhhbmRsZSA9IHNldFRpbWVvdXQoKCkgPT4gcmVqZWN0KG5ldyBleGNlcHRpb25zLlRpbWVvdXQobXNnKSksIG1zKTtcbiAgICAgICAgICAgICAgICB0aGlzLnRoZW4ocmVzb2x2ZSwgcmVqZWN0KS5maW5hbGx5KGNsZWFyVGltZW91dC5iaW5kKG51bGwsIGhhbmRsZSkpO1xuICAgICAgICAgICAgfSkgOiB0aGlzO1xuICAgIH1cbn0pO1xuaWYgKHR5cGVvZiBTeW1ib2wgIT09ICd1bmRlZmluZWQnICYmIFN5bWJvbC50b1N0cmluZ1RhZylcbiAgICBzZXRQcm9wKERleGllUHJvbWlzZS5wcm90b3R5cGUsIFN5bWJvbC50b1N0cmluZ1RhZywgJ0RleGllLlByb21pc2UnKTtcbmdsb2JhbFBTRC5lbnYgPSBzbmFwU2hvdCgpO1xuZnVuY3Rpb24gTGlzdGVuZXIob25GdWxmaWxsZWQsIG9uUmVqZWN0ZWQsIHJlc29sdmUsIHJlamVjdCwgem9uZSkge1xuICAgIHRoaXMub25GdWxmaWxsZWQgPSB0eXBlb2Ygb25GdWxmaWxsZWQgPT09ICdmdW5jdGlvbicgPyBvbkZ1bGZpbGxlZCA6IG51bGw7XG4gICAgdGhpcy5vblJlamVjdGVkID0gdHlwZW9mIG9uUmVqZWN0ZWQgPT09ICdmdW5jdGlvbicgPyBvblJlamVjdGVkIDogbnVsbDtcbiAgICB0aGlzLnJlc29sdmUgPSByZXNvbHZlO1xuICAgIHRoaXMucmVqZWN0ID0gcmVqZWN0O1xuICAgIHRoaXMucHNkID0gem9uZTtcbn1cbnByb3BzKERleGllUHJvbWlzZSwge1xuICAgIGFsbDogZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgdmFsdWVzID0gZ2V0QXJyYXlPZi5hcHBseShudWxsLCBhcmd1bWVudHMpXG4gICAgICAgICAgICAubWFwKG9uUG9zc2libGVQYXJhbGxlbGxBc3luYyk7XG4gICAgICAgIHJldHVybiBuZXcgRGV4aWVQcm9taXNlKGZ1bmN0aW9uIChyZXNvbHZlLCByZWplY3QpIHtcbiAgICAgICAgICAgIGlmICh2YWx1ZXMubGVuZ3RoID09PSAwKVxuICAgICAgICAgICAgICAgIHJlc29sdmUoW10pO1xuICAgICAgICAgICAgdmFyIHJlbWFpbmluZyA9IHZhbHVlcy5sZW5ndGg7XG4gICAgICAgICAgICB2YWx1ZXMuZm9yRWFjaCgoYSwgaSkgPT4gRGV4aWVQcm9taXNlLnJlc29sdmUoYSkudGhlbih4ID0+IHtcbiAgICAgICAgICAgICAgICB2YWx1ZXNbaV0gPSB4O1xuICAgICAgICAgICAgICAgIGlmICghLS1yZW1haW5pbmcpXG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUodmFsdWVzKTtcbiAgICAgICAgICAgIH0sIHJlamVjdCkpO1xuICAgICAgICB9KTtcbiAgICB9LFxuICAgIHJlc29sdmU6IHZhbHVlID0+IHtcbiAgICAgICAgaWYgKHZhbHVlIGluc3RhbmNlb2YgRGV4aWVQcm9taXNlKVxuICAgICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICBpZiAodmFsdWUgJiYgdHlwZW9mIHZhbHVlLnRoZW4gPT09ICdmdW5jdGlvbicpXG4gICAgICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgdmFsdWUudGhlbihyZXNvbHZlLCByZWplY3QpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIHZhciBydiA9IG5ldyBEZXhpZVByb21pc2UoSU5URVJOQUwsIHRydWUsIHZhbHVlKTtcbiAgICAgICAgbGlua1RvUHJldmlvdXNQcm9taXNlKHJ2LCBjdXJyZW50RnVsZmlsbGVyKTtcbiAgICAgICAgcmV0dXJuIHJ2O1xuICAgIH0sXG4gICAgcmVqZWN0OiBQcm9taXNlUmVqZWN0LFxuICAgIHJhY2U6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgdmFyIHZhbHVlcyA9IGdldEFycmF5T2YuYXBwbHkobnVsbCwgYXJndW1lbnRzKS5tYXAob25Qb3NzaWJsZVBhcmFsbGVsbEFzeW5jKTtcbiAgICAgICAgcmV0dXJuIG5ldyBEZXhpZVByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgdmFsdWVzLm1hcCh2YWx1ZSA9PiBEZXhpZVByb21pc2UucmVzb2x2ZSh2YWx1ZSkudGhlbihyZXNvbHZlLCByZWplY3QpKTtcbiAgICAgICAgfSk7XG4gICAgfSxcbiAgICBQU0Q6IHtcbiAgICAgICAgZ2V0OiAoKSA9PiBQU0QsXG4gICAgICAgIHNldDogdmFsdWUgPT4gUFNEID0gdmFsdWVcbiAgICB9LFxuICAgIHRvdGFsRWNob2VzOiB7IGdldDogKCkgPT4gdG90YWxFY2hvZXMgfSxcbiAgICBuZXdQU0Q6IG5ld1Njb3BlLFxuICAgIHVzZVBTRDogdXNlUFNELFxuICAgIHNjaGVkdWxlcjoge1xuICAgICAgICBnZXQ6ICgpID0+IGFzYXAsXG4gICAgICAgIHNldDogdmFsdWUgPT4geyBhc2FwID0gdmFsdWU7IH1cbiAgICB9LFxuICAgIHJlamVjdGlvbk1hcHBlcjoge1xuICAgICAgICBnZXQ6ICgpID0+IHJlamVjdGlvbk1hcHBlcixcbiAgICAgICAgc2V0OiB2YWx1ZSA9PiB7IHJlamVjdGlvbk1hcHBlciA9IHZhbHVlOyB9XG4gICAgfSxcbiAgICBmb2xsb3c6IChmbiwgem9uZVByb3BzKSA9PiB7XG4gICAgICAgIHJldHVybiBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgIHJldHVybiBuZXdTY29wZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgdmFyIHBzZCA9IFBTRDtcbiAgICAgICAgICAgICAgICBwc2QudW5oYW5kbGVkcyA9IFtdO1xuICAgICAgICAgICAgICAgIHBzZC5vbnVuaGFuZGxlZCA9IHJlamVjdDtcbiAgICAgICAgICAgICAgICBwc2QuZmluYWxpemUgPSBjYWxsQm90aChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICAgICAgICAgIHJ1bl9hdF9lbmRfb2ZfdGhpc19vcl9uZXh0X3BoeXNpY2FsX3RpY2soKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy51bmhhbmRsZWRzLmxlbmd0aCA9PT0gMCA/IHJlc29sdmUoKSA6IHJlamVjdCh0aGlzLnVuaGFuZGxlZHNbMF0pO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9LCBwc2QuZmluYWxpemUpO1xuICAgICAgICAgICAgICAgIGZuKCk7XG4gICAgICAgICAgICB9LCB6b25lUHJvcHMsIHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgIH0pO1xuICAgIH1cbn0pO1xuaWYgKE5hdGl2ZVByb21pc2UpIHtcbiAgICBpZiAoTmF0aXZlUHJvbWlzZS5hbGxTZXR0bGVkKVxuICAgICAgICBzZXRQcm9wKERleGllUHJvbWlzZSwgXCJhbGxTZXR0bGVkXCIsIGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICAgIGNvbnN0IHBvc3NpYmxlUHJvbWlzZXMgPSBnZXRBcnJheU9mLmFwcGx5KG51bGwsIGFyZ3VtZW50cykubWFwKG9uUG9zc2libGVQYXJhbGxlbGxBc3luYyk7XG4gICAgICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShyZXNvbHZlID0+IHtcbiAgICAgICAgICAgICAgICBpZiAocG9zc2libGVQcm9taXNlcy5sZW5ndGggPT09IDApXG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoW10pO1xuICAgICAgICAgICAgICAgIGxldCByZW1haW5pbmcgPSBwb3NzaWJsZVByb21pc2VzLmxlbmd0aDtcbiAgICAgICAgICAgICAgICBjb25zdCByZXN1bHRzID0gbmV3IEFycmF5KHJlbWFpbmluZyk7XG4gICAgICAgICAgICAgICAgcG9zc2libGVQcm9taXNlcy5mb3JFYWNoKChwLCBpKSA9PiBEZXhpZVByb21pc2UucmVzb2x2ZShwKS50aGVuKHZhbHVlID0+IHJlc3VsdHNbaV0gPSB7IHN0YXR1czogXCJmdWxmaWxsZWRcIiwgdmFsdWUgfSwgcmVhc29uID0+IHJlc3VsdHNbaV0gPSB7IHN0YXR1czogXCJyZWplY3RlZFwiLCByZWFzb24gfSlcbiAgICAgICAgICAgICAgICAgICAgLnRoZW4oKCkgPT4gLS1yZW1haW5pbmcgfHwgcmVzb2x2ZShyZXN1bHRzKSkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIGlmIChOYXRpdmVQcm9taXNlLmFueSAmJiB0eXBlb2YgQWdncmVnYXRlRXJyb3IgIT09ICd1bmRlZmluZWQnKVxuICAgICAgICBzZXRQcm9wKERleGllUHJvbWlzZSwgXCJhbnlcIiwgZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgY29uc3QgcG9zc2libGVQcm9taXNlcyA9IGdldEFycmF5T2YuYXBwbHkobnVsbCwgYXJndW1lbnRzKS5tYXAob25Qb3NzaWJsZVBhcmFsbGVsbEFzeW5jKTtcbiAgICAgICAgICAgIHJldHVybiBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAocG9zc2libGVQcm9taXNlcy5sZW5ndGggPT09IDApXG4gICAgICAgICAgICAgICAgICAgIHJlamVjdChuZXcgQWdncmVnYXRlRXJyb3IoW10pKTtcbiAgICAgICAgICAgICAgICBsZXQgcmVtYWluaW5nID0gcG9zc2libGVQcm9taXNlcy5sZW5ndGg7XG4gICAgICAgICAgICAgICAgY29uc3QgZmFpbHVyZXMgPSBuZXcgQXJyYXkocmVtYWluaW5nKTtcbiAgICAgICAgICAgICAgICBwb3NzaWJsZVByb21pc2VzLmZvckVhY2goKHAsIGkpID0+IERleGllUHJvbWlzZS5yZXNvbHZlKHApLnRoZW4odmFsdWUgPT4gcmVzb2x2ZSh2YWx1ZSksIGZhaWx1cmUgPT4ge1xuICAgICAgICAgICAgICAgICAgICBmYWlsdXJlc1tpXSA9IGZhaWx1cmU7XG4gICAgICAgICAgICAgICAgICAgIGlmICghLS1yZW1haW5pbmcpXG4gICAgICAgICAgICAgICAgICAgICAgICByZWplY3QobmV3IEFnZ3JlZ2F0ZUVycm9yKGZhaWx1cmVzKSk7XG4gICAgICAgICAgICAgICAgfSkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xufVxuZnVuY3Rpb24gZXhlY3V0ZVByb21pc2VUYXNrKHByb21pc2UsIGZuKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgZm4odmFsdWUgPT4ge1xuICAgICAgICAgICAgaWYgKHByb21pc2UuX3N0YXRlICE9PSBudWxsKVxuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIGlmICh2YWx1ZSA9PT0gcHJvbWlzZSlcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdBIHByb21pc2UgY2Fubm90IGJlIHJlc29sdmVkIHdpdGggaXRzZWxmLicpO1xuICAgICAgICAgICAgdmFyIHNob3VsZEV4ZWN1dGVUaWNrID0gcHJvbWlzZS5fbGliICYmIGJlZ2luTWljcm9UaWNrU2NvcGUoKTtcbiAgICAgICAgICAgIGlmICh2YWx1ZSAmJiB0eXBlb2YgdmFsdWUudGhlbiA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgICAgICAgIGV4ZWN1dGVQcm9taXNlVGFzayhwcm9taXNlLCAocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHZhbHVlIGluc3RhbmNlb2YgRGV4aWVQcm9taXNlID9cbiAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlLl90aGVuKHJlc29sdmUsIHJlamVjdCkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWUudGhlbihyZXNvbHZlLCByZWplY3QpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgcHJvbWlzZS5fc3RhdGUgPSB0cnVlO1xuICAgICAgICAgICAgICAgIHByb21pc2UuX3ZhbHVlID0gdmFsdWU7XG4gICAgICAgICAgICAgICAgcHJvcGFnYXRlQWxsTGlzdGVuZXJzKHByb21pc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKHNob3VsZEV4ZWN1dGVUaWNrKVxuICAgICAgICAgICAgICAgIGVuZE1pY3JvVGlja1Njb3BlKCk7XG4gICAgICAgIH0sIGhhbmRsZVJlamVjdGlvbi5iaW5kKG51bGwsIHByb21pc2UpKTtcbiAgICB9XG4gICAgY2F0Y2ggKGV4KSB7XG4gICAgICAgIGhhbmRsZVJlamVjdGlvbihwcm9taXNlLCBleCk7XG4gICAgfVxufVxuZnVuY3Rpb24gaGFuZGxlUmVqZWN0aW9uKHByb21pc2UsIHJlYXNvbikge1xuICAgIHJlamVjdGluZ0Vycm9ycy5wdXNoKHJlYXNvbik7XG4gICAgaWYgKHByb21pc2UuX3N0YXRlICE9PSBudWxsKVxuICAgICAgICByZXR1cm47XG4gICAgdmFyIHNob3VsZEV4ZWN1dGVUaWNrID0gcHJvbWlzZS5fbGliICYmIGJlZ2luTWljcm9UaWNrU2NvcGUoKTtcbiAgICByZWFzb24gPSByZWplY3Rpb25NYXBwZXIocmVhc29uKTtcbiAgICBwcm9taXNlLl9zdGF0ZSA9IGZhbHNlO1xuICAgIHByb21pc2UuX3ZhbHVlID0gcmVhc29uO1xuICAgIGRlYnVnICYmIHJlYXNvbiAhPT0gbnVsbCAmJiB0eXBlb2YgcmVhc29uID09PSAnb2JqZWN0JyAmJiAhcmVhc29uLl9wcm9taXNlICYmIHRyeUNhdGNoKCgpID0+IHtcbiAgICAgICAgdmFyIG9yaWdQcm9wID0gZ2V0UHJvcGVydHlEZXNjcmlwdG9yKHJlYXNvbiwgXCJzdGFja1wiKTtcbiAgICAgICAgcmVhc29uLl9wcm9taXNlID0gcHJvbWlzZTtcbiAgICAgICAgc2V0UHJvcChyZWFzb24sIFwic3RhY2tcIiwge1xuICAgICAgICAgICAgZ2V0OiAoKSA9PiBzdGFja19iZWluZ19nZW5lcmF0ZWQgP1xuICAgICAgICAgICAgICAgIG9yaWdQcm9wICYmIChvcmlnUHJvcC5nZXQgP1xuICAgICAgICAgICAgICAgICAgICBvcmlnUHJvcC5nZXQuYXBwbHkocmVhc29uKSA6XG4gICAgICAgICAgICAgICAgICAgIG9yaWdQcm9wLnZhbHVlKSA6XG4gICAgICAgICAgICAgICAgcHJvbWlzZS5zdGFja1xuICAgICAgICB9KTtcbiAgICB9KTtcbiAgICBhZGRQb3NzaWJseVVuaGFuZGxlZEVycm9yKHByb21pc2UpO1xuICAgIHByb3BhZ2F0ZUFsbExpc3RlbmVycyhwcm9taXNlKTtcbiAgICBpZiAoc2hvdWxkRXhlY3V0ZVRpY2spXG4gICAgICAgIGVuZE1pY3JvVGlja1Njb3BlKCk7XG59XG5mdW5jdGlvbiBwcm9wYWdhdGVBbGxMaXN0ZW5lcnMocHJvbWlzZSkge1xuICAgIHZhciBsaXN0ZW5lcnMgPSBwcm9taXNlLl9saXN0ZW5lcnM7XG4gICAgcHJvbWlzZS5fbGlzdGVuZXJzID0gW107XG4gICAgZm9yICh2YXIgaSA9IDAsIGxlbiA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW47ICsraSkge1xuICAgICAgICBwcm9wYWdhdGVUb0xpc3RlbmVyKHByb21pc2UsIGxpc3RlbmVyc1tpXSk7XG4gICAgfVxuICAgIHZhciBwc2QgPSBwcm9taXNlLl9QU0Q7XG4gICAgLS1wc2QucmVmIHx8IHBzZC5maW5hbGl6ZSgpO1xuICAgIGlmIChudW1TY2hlZHVsZWRDYWxscyA9PT0gMCkge1xuICAgICAgICArK251bVNjaGVkdWxlZENhbGxzO1xuICAgICAgICBhc2FwKCgpID0+IHtcbiAgICAgICAgICAgIGlmICgtLW51bVNjaGVkdWxlZENhbGxzID09PSAwKVxuICAgICAgICAgICAgICAgIGZpbmFsaXplUGh5c2ljYWxUaWNrKCk7XG4gICAgICAgIH0sIFtdKTtcbiAgICB9XG59XG5mdW5jdGlvbiBwcm9wYWdhdGVUb0xpc3RlbmVyKHByb21pc2UsIGxpc3RlbmVyKSB7XG4gICAgaWYgKHByb21pc2UuX3N0YXRlID09PSBudWxsKSB7XG4gICAgICAgIHByb21pc2UuX2xpc3RlbmVycy5wdXNoKGxpc3RlbmVyKTtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB2YXIgY2IgPSBwcm9taXNlLl9zdGF0ZSA/IGxpc3RlbmVyLm9uRnVsZmlsbGVkIDogbGlzdGVuZXIub25SZWplY3RlZDtcbiAgICBpZiAoY2IgPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuIChwcm9taXNlLl9zdGF0ZSA/IGxpc3RlbmVyLnJlc29sdmUgOiBsaXN0ZW5lci5yZWplY3QpKHByb21pc2UuX3ZhbHVlKTtcbiAgICB9XG4gICAgKytsaXN0ZW5lci5wc2QucmVmO1xuICAgICsrbnVtU2NoZWR1bGVkQ2FsbHM7XG4gICAgYXNhcChjYWxsTGlzdGVuZXIsIFtjYiwgcHJvbWlzZSwgbGlzdGVuZXJdKTtcbn1cbmZ1bmN0aW9uIGNhbGxMaXN0ZW5lcihjYiwgcHJvbWlzZSwgbGlzdGVuZXIpIHtcbiAgICB0cnkge1xuICAgICAgICBjdXJyZW50RnVsZmlsbGVyID0gcHJvbWlzZTtcbiAgICAgICAgdmFyIHJldCwgdmFsdWUgPSBwcm9taXNlLl92YWx1ZTtcbiAgICAgICAgaWYgKHByb21pc2UuX3N0YXRlKSB7XG4gICAgICAgICAgICByZXQgPSBjYih2YWx1ZSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBpZiAocmVqZWN0aW5nRXJyb3JzLmxlbmd0aClcbiAgICAgICAgICAgICAgICByZWplY3RpbmdFcnJvcnMgPSBbXTtcbiAgICAgICAgICAgIHJldCA9IGNiKHZhbHVlKTtcbiAgICAgICAgICAgIGlmIChyZWplY3RpbmdFcnJvcnMuaW5kZXhPZih2YWx1ZSkgPT09IC0xKVxuICAgICAgICAgICAgICAgIG1hcmtFcnJvckFzSGFuZGxlZChwcm9taXNlKTtcbiAgICAgICAgfVxuICAgICAgICBsaXN0ZW5lci5yZXNvbHZlKHJldCk7XG4gICAgfVxuICAgIGNhdGNoIChlKSB7XG4gICAgICAgIGxpc3RlbmVyLnJlamVjdChlKTtcbiAgICB9XG4gICAgZmluYWxseSB7XG4gICAgICAgIGN1cnJlbnRGdWxmaWxsZXIgPSBudWxsO1xuICAgICAgICBpZiAoLS1udW1TY2hlZHVsZWRDYWxscyA9PT0gMClcbiAgICAgICAgICAgIGZpbmFsaXplUGh5c2ljYWxUaWNrKCk7XG4gICAgICAgIC0tbGlzdGVuZXIucHNkLnJlZiB8fCBsaXN0ZW5lci5wc2QuZmluYWxpemUoKTtcbiAgICB9XG59XG5mdW5jdGlvbiBnZXRTdGFjayhwcm9taXNlLCBzdGFja3MsIGxpbWl0KSB7XG4gICAgaWYgKHN0YWNrcy5sZW5ndGggPT09IGxpbWl0KVxuICAgICAgICByZXR1cm4gc3RhY2tzO1xuICAgIHZhciBzdGFjayA9IFwiXCI7XG4gICAgaWYgKHByb21pc2UuX3N0YXRlID09PSBmYWxzZSkge1xuICAgICAgICB2YXIgZmFpbHVyZSA9IHByb21pc2UuX3ZhbHVlLCBlcnJvck5hbWUsIG1lc3NhZ2U7XG4gICAgICAgIGlmIChmYWlsdXJlICE9IG51bGwpIHtcbiAgICAgICAgICAgIGVycm9yTmFtZSA9IGZhaWx1cmUubmFtZSB8fCBcIkVycm9yXCI7XG4gICAgICAgICAgICBtZXNzYWdlID0gZmFpbHVyZS5tZXNzYWdlIHx8IGZhaWx1cmU7XG4gICAgICAgICAgICBzdGFjayA9IHByZXR0eVN0YWNrKGZhaWx1cmUsIDApO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgZXJyb3JOYW1lID0gZmFpbHVyZTtcbiAgICAgICAgICAgIG1lc3NhZ2UgPSBcIlwiO1xuICAgICAgICB9XG4gICAgICAgIHN0YWNrcy5wdXNoKGVycm9yTmFtZSArIChtZXNzYWdlID8gXCI6IFwiICsgbWVzc2FnZSA6IFwiXCIpICsgc3RhY2spO1xuICAgIH1cbiAgICBpZiAoZGVidWcpIHtcbiAgICAgICAgc3RhY2sgPSBwcmV0dHlTdGFjayhwcm9taXNlLl9zdGFja0hvbGRlciwgMik7XG4gICAgICAgIGlmIChzdGFjayAmJiBzdGFja3MuaW5kZXhPZihzdGFjaykgPT09IC0xKVxuICAgICAgICAgICAgc3RhY2tzLnB1c2goc3RhY2spO1xuICAgICAgICBpZiAocHJvbWlzZS5fcHJldilcbiAgICAgICAgICAgIGdldFN0YWNrKHByb21pc2UuX3ByZXYsIHN0YWNrcywgbGltaXQpO1xuICAgIH1cbiAgICByZXR1cm4gc3RhY2tzO1xufVxuZnVuY3Rpb24gbGlua1RvUHJldmlvdXNQcm9taXNlKHByb21pc2UsIHByZXYpIHtcbiAgICB2YXIgbnVtUHJldiA9IHByZXYgPyBwcmV2Ll9udW1QcmV2ICsgMSA6IDA7XG4gICAgaWYgKG51bVByZXYgPCBMT05HX1NUQUNLU19DTElQX0xJTUlUKSB7XG4gICAgICAgIHByb21pc2UuX3ByZXYgPSBwcmV2O1xuICAgICAgICBwcm9taXNlLl9udW1QcmV2ID0gbnVtUHJldjtcbiAgICB9XG59XG5mdW5jdGlvbiBwaHlzaWNhbFRpY2soKSB7XG4gICAgYmVnaW5NaWNyb1RpY2tTY29wZSgpICYmIGVuZE1pY3JvVGlja1Njb3BlKCk7XG59XG5mdW5jdGlvbiBiZWdpbk1pY3JvVGlja1Njb3BlKCkge1xuICAgIHZhciB3YXNSb290RXhlYyA9IGlzT3V0c2lkZU1pY3JvVGljaztcbiAgICBpc091dHNpZGVNaWNyb1RpY2sgPSBmYWxzZTtcbiAgICBuZWVkc05ld1BoeXNpY2FsVGljayA9IGZhbHNlO1xuICAgIHJldHVybiB3YXNSb290RXhlYztcbn1cbmZ1bmN0aW9uIGVuZE1pY3JvVGlja1Njb3BlKCkge1xuICAgIHZhciBjYWxsYmFja3MsIGksIGw7XG4gICAgZG8ge1xuICAgICAgICB3aGlsZSAobWljcm90aWNrUXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgICAgICAgY2FsbGJhY2tzID0gbWljcm90aWNrUXVldWU7XG4gICAgICAgICAgICBtaWNyb3RpY2tRdWV1ZSA9IFtdO1xuICAgICAgICAgICAgbCA9IGNhbGxiYWNrcy5sZW5ndGg7XG4gICAgICAgICAgICBmb3IgKGkgPSAwOyBpIDwgbDsgKytpKSB7XG4gICAgICAgICAgICAgICAgdmFyIGl0ZW0gPSBjYWxsYmFja3NbaV07XG4gICAgICAgICAgICAgICAgaXRlbVswXS5hcHBseShudWxsLCBpdGVtWzFdKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0gd2hpbGUgKG1pY3JvdGlja1F1ZXVlLmxlbmd0aCA+IDApO1xuICAgIGlzT3V0c2lkZU1pY3JvVGljayA9IHRydWU7XG4gICAgbmVlZHNOZXdQaHlzaWNhbFRpY2sgPSB0cnVlO1xufVxuZnVuY3Rpb24gZmluYWxpemVQaHlzaWNhbFRpY2soKSB7XG4gICAgdmFyIHVuaGFuZGxlZEVycnMgPSB1bmhhbmRsZWRFcnJvcnM7XG4gICAgdW5oYW5kbGVkRXJyb3JzID0gW107XG4gICAgdW5oYW5kbGVkRXJycy5mb3JFYWNoKHAgPT4ge1xuICAgICAgICBwLl9QU0Qub251bmhhbmRsZWQuY2FsbChudWxsLCBwLl92YWx1ZSwgcCk7XG4gICAgfSk7XG4gICAgdmFyIGZpbmFsaXplcnMgPSB0aWNrRmluYWxpemVycy5zbGljZSgwKTtcbiAgICB2YXIgaSA9IGZpbmFsaXplcnMubGVuZ3RoO1xuICAgIHdoaWxlIChpKVxuICAgICAgICBmaW5hbGl6ZXJzWy0taV0oKTtcbn1cbmZ1bmN0aW9uIHJ1bl9hdF9lbmRfb2ZfdGhpc19vcl9uZXh0X3BoeXNpY2FsX3RpY2soZm4pIHtcbiAgICBmdW5jdGlvbiBmaW5hbGl6ZXIoKSB7XG4gICAgICAgIGZuKCk7XG4gICAgICAgIHRpY2tGaW5hbGl6ZXJzLnNwbGljZSh0aWNrRmluYWxpemVycy5pbmRleE9mKGZpbmFsaXplciksIDEpO1xuICAgIH1cbiAgICB0aWNrRmluYWxpemVycy5wdXNoKGZpbmFsaXplcik7XG4gICAgKytudW1TY2hlZHVsZWRDYWxscztcbiAgICBhc2FwKCgpID0+IHtcbiAgICAgICAgaWYgKC0tbnVtU2NoZWR1bGVkQ2FsbHMgPT09IDApXG4gICAgICAgICAgICBmaW5hbGl6ZVBoeXNpY2FsVGljaygpO1xuICAgIH0sIFtdKTtcbn1cbmZ1bmN0aW9uIGFkZFBvc3NpYmx5VW5oYW5kbGVkRXJyb3IocHJvbWlzZSkge1xuICAgIGlmICghdW5oYW5kbGVkRXJyb3JzLnNvbWUocCA9PiBwLl92YWx1ZSA9PT0gcHJvbWlzZS5fdmFsdWUpKVxuICAgICAgICB1bmhhbmRsZWRFcnJvcnMucHVzaChwcm9taXNlKTtcbn1cbmZ1bmN0aW9uIG1hcmtFcnJvckFzSGFuZGxlZChwcm9taXNlKSB7XG4gICAgdmFyIGkgPSB1bmhhbmRsZWRFcnJvcnMubGVuZ3RoO1xuICAgIHdoaWxlIChpKVxuICAgICAgICBpZiAodW5oYW5kbGVkRXJyb3JzWy0taV0uX3ZhbHVlID09PSBwcm9taXNlLl92YWx1ZSkge1xuICAgICAgICAgICAgdW5oYW5kbGVkRXJyb3JzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxufVxuZnVuY3Rpb24gUHJvbWlzZVJlamVjdChyZWFzb24pIHtcbiAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZShJTlRFUk5BTCwgZmFsc2UsIHJlYXNvbik7XG59XG5mdW5jdGlvbiB3cmFwKGZuLCBlcnJvckNhdGNoZXIpIHtcbiAgICB2YXIgcHNkID0gUFNEO1xuICAgIHJldHVybiBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHZhciB3YXNSb290RXhlYyA9IGJlZ2luTWljcm9UaWNrU2NvcGUoKSwgb3V0ZXJTY29wZSA9IFBTRDtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHN3aXRjaFRvWm9uZShwc2QsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuIGZuLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIGVycm9yQ2F0Y2hlciAmJiBlcnJvckNhdGNoZXIoZSk7XG4gICAgICAgIH1cbiAgICAgICAgZmluYWxseSB7XG4gICAgICAgICAgICBzd2l0Y2hUb1pvbmUob3V0ZXJTY29wZSwgZmFsc2UpO1xuICAgICAgICAgICAgaWYgKHdhc1Jvb3RFeGVjKVxuICAgICAgICAgICAgICAgIGVuZE1pY3JvVGlja1Njb3BlKCk7XG4gICAgICAgIH1cbiAgICB9O1xufVxuY29uc3QgdGFzayA9IHsgYXdhaXRzOiAwLCBlY2hvZXM6IDAsIGlkOiAwIH07XG52YXIgdGFza0NvdW50ZXIgPSAwO1xudmFyIHpvbmVTdGFjayA9IFtdO1xudmFyIHpvbmVFY2hvZXMgPSAwO1xudmFyIHRvdGFsRWNob2VzID0gMDtcbnZhciB6b25lX2lkX2NvdW50ZXIgPSAwO1xuZnVuY3Rpb24gbmV3U2NvcGUoZm4sIHByb3BzLCBhMSwgYTIpIHtcbiAgICB2YXIgcGFyZW50ID0gUFNELCBwc2QgPSBPYmplY3QuY3JlYXRlKHBhcmVudCk7XG4gICAgcHNkLnBhcmVudCA9IHBhcmVudDtcbiAgICBwc2QucmVmID0gMDtcbiAgICBwc2QuZ2xvYmFsID0gZmFsc2U7XG4gICAgcHNkLmlkID0gKyt6b25lX2lkX2NvdW50ZXI7XG4gICAgdmFyIGdsb2JhbEVudiA9IGdsb2JhbFBTRC5lbnY7XG4gICAgcHNkLmVudiA9IHBhdGNoR2xvYmFsUHJvbWlzZSA/IHtcbiAgICAgICAgUHJvbWlzZTogRGV4aWVQcm9taXNlLFxuICAgICAgICBQcm9taXNlUHJvcDogeyB2YWx1ZTogRGV4aWVQcm9taXNlLCBjb25maWd1cmFibGU6IHRydWUsIHdyaXRhYmxlOiB0cnVlIH0sXG4gICAgICAgIGFsbDogRGV4aWVQcm9taXNlLmFsbCxcbiAgICAgICAgcmFjZTogRGV4aWVQcm9taXNlLnJhY2UsXG4gICAgICAgIGFsbFNldHRsZWQ6IERleGllUHJvbWlzZS5hbGxTZXR0bGVkLFxuICAgICAgICBhbnk6IERleGllUHJvbWlzZS5hbnksXG4gICAgICAgIHJlc29sdmU6IERleGllUHJvbWlzZS5yZXNvbHZlLFxuICAgICAgICByZWplY3Q6IERleGllUHJvbWlzZS5yZWplY3QsXG4gICAgICAgIG50aGVuOiBnZXRQYXRjaGVkUHJvbWlzZVRoZW4oZ2xvYmFsRW52Lm50aGVuLCBwc2QpLFxuICAgICAgICBndGhlbjogZ2V0UGF0Y2hlZFByb21pc2VUaGVuKGdsb2JhbEVudi5ndGhlbiwgcHNkKVxuICAgIH0gOiB7fTtcbiAgICBpZiAocHJvcHMpXG4gICAgICAgIGV4dGVuZChwc2QsIHByb3BzKTtcbiAgICArK3BhcmVudC5yZWY7XG4gICAgcHNkLmZpbmFsaXplID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAtLXRoaXMucGFyZW50LnJlZiB8fCB0aGlzLnBhcmVudC5maW5hbGl6ZSgpO1xuICAgIH07XG4gICAgdmFyIHJ2ID0gdXNlUFNEKHBzZCwgZm4sIGExLCBhMik7XG4gICAgaWYgKHBzZC5yZWYgPT09IDApXG4gICAgICAgIHBzZC5maW5hbGl6ZSgpO1xuICAgIHJldHVybiBydjtcbn1cbmZ1bmN0aW9uIGluY3JlbWVudEV4cGVjdGVkQXdhaXRzKCkge1xuICAgIGlmICghdGFzay5pZClcbiAgICAgICAgdGFzay5pZCA9ICsrdGFza0NvdW50ZXI7XG4gICAgKyt0YXNrLmF3YWl0cztcbiAgICB0YXNrLmVjaG9lcyArPSBaT05FX0VDSE9fTElNSVQ7XG4gICAgcmV0dXJuIHRhc2suaWQ7XG59XG5mdW5jdGlvbiBkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cygpIHtcbiAgICBpZiAoIXRhc2suYXdhaXRzKVxuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgaWYgKC0tdGFzay5hd2FpdHMgPT09IDApXG4gICAgICAgIHRhc2suaWQgPSAwO1xuICAgIHRhc2suZWNob2VzID0gdGFzay5hd2FpdHMgKiBaT05FX0VDSE9fTElNSVQ7XG4gICAgcmV0dXJuIHRydWU7XG59XG5pZiAoKCcnICsgbmF0aXZlUHJvbWlzZVRoZW4pLmluZGV4T2YoJ1tuYXRpdmUgY29kZV0nKSA9PT0gLTEpIHtcbiAgICBpbmNyZW1lbnRFeHBlY3RlZEF3YWl0cyA9IGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzID0gbm9wO1xufVxuZnVuY3Rpb24gb25Qb3NzaWJsZVBhcmFsbGVsbEFzeW5jKHBvc3NpYmxlUHJvbWlzZSkge1xuICAgIGlmICh0YXNrLmVjaG9lcyAmJiBwb3NzaWJsZVByb21pc2UgJiYgcG9zc2libGVQcm9taXNlLmNvbnN0cnVjdG9yID09PSBOYXRpdmVQcm9taXNlKSB7XG4gICAgICAgIGluY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgIHJldHVybiBwb3NzaWJsZVByb21pc2UudGhlbih4ID0+IHtcbiAgICAgICAgICAgIGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgICAgICByZXR1cm4geDtcbiAgICAgICAgfSwgZSA9PiB7XG4gICAgICAgICAgICBkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cygpO1xuICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihlKTtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIHJldHVybiBwb3NzaWJsZVByb21pc2U7XG59XG5mdW5jdGlvbiB6b25lRW50ZXJFY2hvKHRhcmdldFpvbmUpIHtcbiAgICArK3RvdGFsRWNob2VzO1xuICAgIGlmICghdGFzay5lY2hvZXMgfHwgLS10YXNrLmVjaG9lcyA9PT0gMCkge1xuICAgICAgICB0YXNrLmVjaG9lcyA9IHRhc2suaWQgPSAwO1xuICAgIH1cbiAgICB6b25lU3RhY2sucHVzaChQU0QpO1xuICAgIHN3aXRjaFRvWm9uZSh0YXJnZXRab25lLCB0cnVlKTtcbn1cbmZ1bmN0aW9uIHpvbmVMZWF2ZUVjaG8oKSB7XG4gICAgdmFyIHpvbmUgPSB6b25lU3RhY2tbem9uZVN0YWNrLmxlbmd0aCAtIDFdO1xuICAgIHpvbmVTdGFjay5wb3AoKTtcbiAgICBzd2l0Y2hUb1pvbmUoem9uZSwgZmFsc2UpO1xufVxuZnVuY3Rpb24gc3dpdGNoVG9ab25lKHRhcmdldFpvbmUsIGJFbnRlcmluZ1pvbmUpIHtcbiAgICB2YXIgY3VycmVudFpvbmUgPSBQU0Q7XG4gICAgaWYgKGJFbnRlcmluZ1pvbmUgPyB0YXNrLmVjaG9lcyAmJiAoIXpvbmVFY2hvZXMrKyB8fCB0YXJnZXRab25lICE9PSBQU0QpIDogem9uZUVjaG9lcyAmJiAoIS0tem9uZUVjaG9lcyB8fCB0YXJnZXRab25lICE9PSBQU0QpKSB7XG4gICAgICAgIGVucXVldWVOYXRpdmVNaWNyb1Rhc2soYkVudGVyaW5nWm9uZSA/IHpvbmVFbnRlckVjaG8uYmluZChudWxsLCB0YXJnZXRab25lKSA6IHpvbmVMZWF2ZUVjaG8pO1xuICAgIH1cbiAgICBpZiAodGFyZ2V0Wm9uZSA9PT0gUFNEKVxuICAgICAgICByZXR1cm47XG4gICAgUFNEID0gdGFyZ2V0Wm9uZTtcbiAgICBpZiAoY3VycmVudFpvbmUgPT09IGdsb2JhbFBTRClcbiAgICAgICAgZ2xvYmFsUFNELmVudiA9IHNuYXBTaG90KCk7XG4gICAgaWYgKHBhdGNoR2xvYmFsUHJvbWlzZSkge1xuICAgICAgICB2YXIgR2xvYmFsUHJvbWlzZSA9IGdsb2JhbFBTRC5lbnYuUHJvbWlzZTtcbiAgICAgICAgdmFyIHRhcmdldEVudiA9IHRhcmdldFpvbmUuZW52O1xuICAgICAgICBuYXRpdmVQcm9taXNlUHJvdG8udGhlbiA9IHRhcmdldEVudi5udGhlbjtcbiAgICAgICAgR2xvYmFsUHJvbWlzZS5wcm90b3R5cGUudGhlbiA9IHRhcmdldEVudi5ndGhlbjtcbiAgICAgICAgaWYgKGN1cnJlbnRab25lLmdsb2JhbCB8fCB0YXJnZXRab25lLmdsb2JhbCkge1xuICAgICAgICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KF9nbG9iYWwsICdQcm9taXNlJywgdGFyZ2V0RW52LlByb21pc2VQcm9wKTtcbiAgICAgICAgICAgIEdsb2JhbFByb21pc2UuYWxsID0gdGFyZ2V0RW52LmFsbDtcbiAgICAgICAgICAgIEdsb2JhbFByb21pc2UucmFjZSA9IHRhcmdldEVudi5yYWNlO1xuICAgICAgICAgICAgR2xvYmFsUHJvbWlzZS5yZXNvbHZlID0gdGFyZ2V0RW52LnJlc29sdmU7XG4gICAgICAgICAgICBHbG9iYWxQcm9taXNlLnJlamVjdCA9IHRhcmdldEVudi5yZWplY3Q7XG4gICAgICAgICAgICBpZiAodGFyZ2V0RW52LmFsbFNldHRsZWQpXG4gICAgICAgICAgICAgICAgR2xvYmFsUHJvbWlzZS5hbGxTZXR0bGVkID0gdGFyZ2V0RW52LmFsbFNldHRsZWQ7XG4gICAgICAgICAgICBpZiAodGFyZ2V0RW52LmFueSlcbiAgICAgICAgICAgICAgICBHbG9iYWxQcm9taXNlLmFueSA9IHRhcmdldEVudi5hbnk7XG4gICAgICAgIH1cbiAgICB9XG59XG5mdW5jdGlvbiBzbmFwU2hvdCgpIHtcbiAgICB2YXIgR2xvYmFsUHJvbWlzZSA9IF9nbG9iYWwuUHJvbWlzZTtcbiAgICByZXR1cm4gcGF0Y2hHbG9iYWxQcm9taXNlID8ge1xuICAgICAgICBQcm9taXNlOiBHbG9iYWxQcm9taXNlLFxuICAgICAgICBQcm9taXNlUHJvcDogT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcihfZ2xvYmFsLCBcIlByb21pc2VcIiksXG4gICAgICAgIGFsbDogR2xvYmFsUHJvbWlzZS5hbGwsXG4gICAgICAgIHJhY2U6IEdsb2JhbFByb21pc2UucmFjZSxcbiAgICAgICAgYWxsU2V0dGxlZDogR2xvYmFsUHJvbWlzZS5hbGxTZXR0bGVkLFxuICAgICAgICBhbnk6IEdsb2JhbFByb21pc2UuYW55LFxuICAgICAgICByZXNvbHZlOiBHbG9iYWxQcm9taXNlLnJlc29sdmUsXG4gICAgICAgIHJlamVjdDogR2xvYmFsUHJvbWlzZS5yZWplY3QsXG4gICAgICAgIG50aGVuOiBuYXRpdmVQcm9taXNlUHJvdG8udGhlbixcbiAgICAgICAgZ3RoZW46IEdsb2JhbFByb21pc2UucHJvdG90eXBlLnRoZW5cbiAgICB9IDoge307XG59XG5mdW5jdGlvbiB1c2VQU0QocHNkLCBmbiwgYTEsIGEyLCBhMykge1xuICAgIHZhciBvdXRlclNjb3BlID0gUFNEO1xuICAgIHRyeSB7XG4gICAgICAgIHN3aXRjaFRvWm9uZShwc2QsIHRydWUpO1xuICAgICAgICByZXR1cm4gZm4oYTEsIGEyLCBhMyk7XG4gICAgfVxuICAgIGZpbmFsbHkge1xuICAgICAgICBzd2l0Y2hUb1pvbmUob3V0ZXJTY29wZSwgZmFsc2UpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIGVucXVldWVOYXRpdmVNaWNyb1Rhc2soam9iKSB7XG4gICAgbmF0aXZlUHJvbWlzZVRoZW4uY2FsbChyZXNvbHZlZE5hdGl2ZVByb21pc2UsIGpvYik7XG59XG5mdW5jdGlvbiBuYXRpdmVBd2FpdENvbXBhdGlibGVXcmFwKGZuLCB6b25lLCBwb3NzaWJsZUF3YWl0LCBjbGVhbnVwKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJyA/IGZuIDogZnVuY3Rpb24gKCkge1xuICAgICAgICB2YXIgb3V0ZXJab25lID0gUFNEO1xuICAgICAgICBpZiAocG9zc2libGVBd2FpdClcbiAgICAgICAgICAgIGluY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgIHN3aXRjaFRvWm9uZSh6b25lLCB0cnVlKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJldHVybiBmbi5hcHBseSh0aGlzLCBhcmd1bWVudHMpO1xuICAgICAgICB9XG4gICAgICAgIGZpbmFsbHkge1xuICAgICAgICAgICAgc3dpdGNoVG9ab25lKG91dGVyWm9uZSwgZmFsc2UpO1xuICAgICAgICAgICAgaWYgKGNsZWFudXApXG4gICAgICAgICAgICAgICAgZW5xdWV1ZU5hdGl2ZU1pY3JvVGFzayhkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cyk7XG4gICAgICAgIH1cbiAgICB9O1xufVxuZnVuY3Rpb24gZ2V0UGF0Y2hlZFByb21pc2VUaGVuKG9yaWdUaGVuLCB6b25lKSB7XG4gICAgcmV0dXJuIGZ1bmN0aW9uIChvblJlc29sdmVkLCBvblJlamVjdGVkKSB7XG4gICAgICAgIHJldHVybiBvcmlnVGhlbi5jYWxsKHRoaXMsIG5hdGl2ZUF3YWl0Q29tcGF0aWJsZVdyYXAob25SZXNvbHZlZCwgem9uZSksIG5hdGl2ZUF3YWl0Q29tcGF0aWJsZVdyYXAob25SZWplY3RlZCwgem9uZSkpO1xuICAgIH07XG59XG5jb25zdCBVTkhBTkRMRURSRUpFQ1RJT04gPSBcInVuaGFuZGxlZHJlamVjdGlvblwiO1xuZnVuY3Rpb24gZ2xvYmFsRXJyb3IoZXJyLCBwcm9taXNlKSB7XG4gICAgdmFyIHJ2O1xuICAgIHRyeSB7XG4gICAgICAgIHJ2ID0gcHJvbWlzZS5vbnVuY2F0Y2hlZChlcnIpO1xuICAgIH1cbiAgICBjYXRjaCAoZSkgeyB9XG4gICAgaWYgKHJ2ICE9PSBmYWxzZSlcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHZhciBldmVudCwgZXZlbnREYXRhID0geyBwcm9taXNlOiBwcm9taXNlLCByZWFzb246IGVyciB9O1xuICAgICAgICAgICAgaWYgKF9nbG9iYWwuZG9jdW1lbnQgJiYgZG9jdW1lbnQuY3JlYXRlRXZlbnQpIHtcbiAgICAgICAgICAgICAgICBldmVudCA9IGRvY3VtZW50LmNyZWF0ZUV2ZW50KCdFdmVudCcpO1xuICAgICAgICAgICAgICAgIGV2ZW50LmluaXRFdmVudChVTkhBTkRMRURSRUpFQ1RJT04sIHRydWUsIHRydWUpO1xuICAgICAgICAgICAgICAgIGV4dGVuZChldmVudCwgZXZlbnREYXRhKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2UgaWYgKF9nbG9iYWwuQ3VzdG9tRXZlbnQpIHtcbiAgICAgICAgICAgICAgICBldmVudCA9IG5ldyBDdXN0b21FdmVudChVTkhBTkRMRURSRUpFQ1RJT04sIHsgZGV0YWlsOiBldmVudERhdGEgfSk7XG4gICAgICAgICAgICAgICAgZXh0ZW5kKGV2ZW50LCBldmVudERhdGEpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGV2ZW50ICYmIF9nbG9iYWwuZGlzcGF0Y2hFdmVudCkge1xuICAgICAgICAgICAgICAgIGRpc3BhdGNoRXZlbnQoZXZlbnQpO1xuICAgICAgICAgICAgICAgIGlmICghX2dsb2JhbC5Qcm9taXNlUmVqZWN0aW9uRXZlbnQgJiYgX2dsb2JhbC5vbnVuaGFuZGxlZHJlamVjdGlvbilcbiAgICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIF9nbG9iYWwub251bmhhbmRsZWRyZWplY3Rpb24oZXZlbnQpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGNhdGNoIChfKSB7IH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChkZWJ1ZyAmJiBldmVudCAmJiAhZXZlbnQuZGVmYXVsdFByZXZlbnRlZCkge1xuICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihgVW5oYW5kbGVkIHJlamVjdGlvbjogJHtlcnIuc3RhY2sgfHwgZXJyfWApO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNhdGNoIChlKSB7IH1cbn1cbnZhciByZWplY3Rpb24gPSBEZXhpZVByb21pc2UucmVqZWN0O1xuXG5mdW5jdGlvbiB0ZW1wVHJhbnNhY3Rpb24oZGIsIG1vZGUsIHN0b3JlTmFtZXMsIGZuKSB7XG4gICAgaWYgKCFkYi5pZGJkYiB8fCAoIWRiLl9zdGF0ZS5vcGVuQ29tcGxldGUgJiYgKCFQU0QubGV0VGhyb3VnaCAmJiAhZGIuX3ZpcCkpKSB7XG4gICAgICAgIGlmIChkYi5fc3RhdGUub3BlbkNvbXBsZXRlKSB7XG4gICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKG5ldyBleGNlcHRpb25zLkRhdGFiYXNlQ2xvc2VkKGRiLl9zdGF0ZS5kYk9wZW5FcnJvcikpO1xuICAgICAgICB9XG4gICAgICAgIGlmICghZGIuX3N0YXRlLmlzQmVpbmdPcGVuZWQpIHtcbiAgICAgICAgICAgIGlmICghZGIuX29wdGlvbnMuYXV0b09wZW4pXG4gICAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihuZXcgZXhjZXB0aW9ucy5EYXRhYmFzZUNsb3NlZCgpKTtcbiAgICAgICAgICAgIGRiLm9wZW4oKS5jYXRjaChub3ApO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiBkYi5fc3RhdGUuZGJSZWFkeVByb21pc2UudGhlbigoKSA9PiB0ZW1wVHJhbnNhY3Rpb24oZGIsIG1vZGUsIHN0b3JlTmFtZXMsIGZuKSk7XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICB2YXIgdHJhbnMgPSBkYi5fY3JlYXRlVHJhbnNhY3Rpb24obW9kZSwgc3RvcmVOYW1lcywgZGIuX2RiU2NoZW1hKTtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHRyYW5zLmNyZWF0ZSgpO1xuICAgICAgICAgICAgZGIuX3N0YXRlLlBSMTM5OF9tYXhMb29wID0gMztcbiAgICAgICAgfVxuICAgICAgICBjYXRjaCAoZXgpIHtcbiAgICAgICAgICAgIGlmIChleC5uYW1lID09PSBlcnJuYW1lcy5JbnZhbGlkU3RhdGUgJiYgZGIuaXNPcGVuKCkgJiYgLS1kYi5fc3RhdGUuUFIxMzk4X21heExvb3AgPiAwKSB7XG4gICAgICAgICAgICAgICAgY29uc29sZS53YXJuKCdEZXhpZTogTmVlZCB0byByZW9wZW4gZGInKTtcbiAgICAgICAgICAgICAgICBkYi5fY2xvc2UoKTtcbiAgICAgICAgICAgICAgICByZXR1cm4gZGIub3BlbigpLnRoZW4oKCkgPT4gdGVtcFRyYW5zYWN0aW9uKGRiLCBtb2RlLCBzdG9yZU5hbWVzLCBmbikpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihleCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRyYW5zLl9wcm9taXNlKG1vZGUsIChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgIHJldHVybiBuZXdTY29wZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgUFNELnRyYW5zID0gdHJhbnM7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGZuKHJlc29sdmUsIHJlamVjdCwgdHJhbnMpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pLnRoZW4ocmVzdWx0ID0+IHtcbiAgICAgICAgICAgIHJldHVybiB0cmFucy5fY29tcGxldGlvbi50aGVuKCgpID0+IHJlc3VsdCk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxuY29uc3QgREVYSUVfVkVSU0lPTiA9ICczLjIuNyc7XG5jb25zdCBtYXhTdHJpbmcgPSBTdHJpbmcuZnJvbUNoYXJDb2RlKDY1NTM1KTtcbmNvbnN0IG1pbktleSA9IC1JbmZpbml0eTtcbmNvbnN0IElOVkFMSURfS0VZX0FSR1VNRU5UID0gXCJJbnZhbGlkIGtleSBwcm92aWRlZC4gS2V5cyBtdXN0IGJlIG9mIHR5cGUgc3RyaW5nLCBudW1iZXIsIERhdGUgb3IgQXJyYXk8c3RyaW5nIHwgbnVtYmVyIHwgRGF0ZT4uXCI7XG5jb25zdCBTVFJJTkdfRVhQRUNURUQgPSBcIlN0cmluZyBleHBlY3RlZC5cIjtcbmNvbnN0IGNvbm5lY3Rpb25zID0gW107XG5jb25zdCBpc0lFT3JFZGdlID0gdHlwZW9mIG5hdmlnYXRvciAhPT0gJ3VuZGVmaW5lZCcgJiYgLyhNU0lFfFRyaWRlbnR8RWRnZSkvLnRlc3QobmF2aWdhdG9yLnVzZXJBZ2VudCk7XG5jb25zdCBoYXNJRURlbGV0ZU9iamVjdFN0b3JlQnVnID0gaXNJRU9yRWRnZTtcbmNvbnN0IGhhbmdzT25EZWxldGVMYXJnZUtleVJhbmdlID0gaXNJRU9yRWRnZTtcbmNvbnN0IGRleGllU3RhY2tGcmFtZUZpbHRlciA9IGZyYW1lID0+ICEvKGRleGllXFwuanN8ZGV4aWVcXC5taW5cXC5qcykvLnRlc3QoZnJhbWUpO1xuY29uc3QgREJOQU1FU19EQiA9ICdfX2RibmFtZXMnO1xuY29uc3QgUkVBRE9OTFkgPSAncmVhZG9ubHknO1xuY29uc3QgUkVBRFdSSVRFID0gJ3JlYWR3cml0ZSc7XG5cbmZ1bmN0aW9uIGNvbWJpbmUoZmlsdGVyMSwgZmlsdGVyMikge1xuICAgIHJldHVybiBmaWx0ZXIxID9cbiAgICAgICAgZmlsdGVyMiA/XG4gICAgICAgICAgICBmdW5jdGlvbiAoKSB7IHJldHVybiBmaWx0ZXIxLmFwcGx5KHRoaXMsIGFyZ3VtZW50cykgJiYgZmlsdGVyMi5hcHBseSh0aGlzLCBhcmd1bWVudHMpOyB9IDpcbiAgICAgICAgICAgIGZpbHRlcjEgOlxuICAgICAgICBmaWx0ZXIyO1xufVxuXG5jb25zdCBBbnlSYW5nZSA9IHtcbiAgICB0eXBlOiAzICxcbiAgICBsb3dlcjogLUluZmluaXR5LFxuICAgIGxvd2VyT3BlbjogZmFsc2UsXG4gICAgdXBwZXI6IFtbXV0sXG4gICAgdXBwZXJPcGVuOiBmYWxzZVxufTtcblxuZnVuY3Rpb24gd29ya2Fyb3VuZEZvclVuZGVmaW5lZFByaW1LZXkoa2V5UGF0aCkge1xuICAgIHJldHVybiB0eXBlb2Yga2V5UGF0aCA9PT0gXCJzdHJpbmdcIiAmJiAhL1xcLi8udGVzdChrZXlQYXRoKVxuICAgICAgICA/IChvYmopID0+IHtcbiAgICAgICAgICAgIGlmIChvYmpba2V5UGF0aF0gPT09IHVuZGVmaW5lZCAmJiAoa2V5UGF0aCBpbiBvYmopKSB7XG4gICAgICAgICAgICAgICAgb2JqID0gZGVlcENsb25lKG9iaik7XG4gICAgICAgICAgICAgICAgZGVsZXRlIG9ialtrZXlQYXRoXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBvYmo7XG4gICAgICAgIH1cbiAgICAgICAgOiAob2JqKSA9PiBvYmo7XG59XG5cbmNsYXNzIFRhYmxlIHtcbiAgICBfdHJhbnMobW9kZSwgZm4sIHdyaXRlTG9ja2VkKSB7XG4gICAgICAgIGNvbnN0IHRyYW5zID0gdGhpcy5fdHggfHwgUFNELnRyYW5zO1xuICAgICAgICBjb25zdCB0YWJsZU5hbWUgPSB0aGlzLm5hbWU7XG4gICAgICAgIGZ1bmN0aW9uIGNoZWNrVGFibGVJblRyYW5zYWN0aW9uKHJlc29sdmUsIHJlamVjdCwgdHJhbnMpIHtcbiAgICAgICAgICAgIGlmICghdHJhbnMuc2NoZW1hW3RhYmxlTmFtZV0pXG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuTm90Rm91bmQoXCJUYWJsZSBcIiArIHRhYmxlTmFtZSArIFwiIG5vdCBwYXJ0IG9mIHRyYW5zYWN0aW9uXCIpO1xuICAgICAgICAgICAgcmV0dXJuIGZuKHRyYW5zLmlkYnRyYW5zLCB0cmFucyk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgd2FzUm9vdEV4ZWMgPSBiZWdpbk1pY3JvVGlja1Njb3BlKCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICByZXR1cm4gdHJhbnMgJiYgdHJhbnMuZGIgPT09IHRoaXMuZGIgP1xuICAgICAgICAgICAgICAgIHRyYW5zID09PSBQU0QudHJhbnMgP1xuICAgICAgICAgICAgICAgICAgICB0cmFucy5fcHJvbWlzZShtb2RlLCBjaGVja1RhYmxlSW5UcmFuc2FjdGlvbiwgd3JpdGVMb2NrZWQpIDpcbiAgICAgICAgICAgICAgICAgICAgbmV3U2NvcGUoKCkgPT4gdHJhbnMuX3Byb21pc2UobW9kZSwgY2hlY2tUYWJsZUluVHJhbnNhY3Rpb24sIHdyaXRlTG9ja2VkKSwgeyB0cmFuczogdHJhbnMsIHRyYW5zbGVzczogUFNELnRyYW5zbGVzcyB8fCBQU0QgfSkgOlxuICAgICAgICAgICAgICAgIHRlbXBUcmFuc2FjdGlvbih0aGlzLmRiLCBtb2RlLCBbdGhpcy5uYW1lXSwgY2hlY2tUYWJsZUluVHJhbnNhY3Rpb24pO1xuICAgICAgICB9XG4gICAgICAgIGZpbmFsbHkge1xuICAgICAgICAgICAgaWYgKHdhc1Jvb3RFeGVjKVxuICAgICAgICAgICAgICAgIGVuZE1pY3JvVGlja1Njb3BlKCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgZ2V0KGtleU9yQ3JpdCwgY2IpIHtcbiAgICAgICAgaWYgKGtleU9yQ3JpdCAmJiBrZXlPckNyaXQuY29uc3RydWN0b3IgPT09IE9iamVjdClcbiAgICAgICAgICAgIHJldHVybiB0aGlzLndoZXJlKGtleU9yQ3JpdCkuZmlyc3QoY2IpO1xuICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWRvbmx5JywgKHRyYW5zKSA9PiB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5jb3JlLmdldCh7IHRyYW5zLCBrZXk6IGtleU9yQ3JpdCB9KVxuICAgICAgICAgICAgICAgIC50aGVuKHJlcyA9PiB0aGlzLmhvb2sucmVhZGluZy5maXJlKHJlcykpO1xuICAgICAgICB9KS50aGVuKGNiKTtcbiAgICB9XG4gICAgd2hlcmUoaW5kZXhPckNyaXQpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBpbmRleE9yQ3JpdCA9PT0gJ3N0cmluZycpXG4gICAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuZGIuV2hlcmVDbGF1c2UodGhpcywgaW5kZXhPckNyaXQpO1xuICAgICAgICBpZiAoaXNBcnJheShpbmRleE9yQ3JpdCkpXG4gICAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuZGIuV2hlcmVDbGF1c2UodGhpcywgYFske2luZGV4T3JDcml0LmpvaW4oJysnKX1dYCk7XG4gICAgICAgIGNvbnN0IGtleVBhdGhzID0ga2V5cyhpbmRleE9yQ3JpdCk7XG4gICAgICAgIGlmIChrZXlQYXRocy5sZW5ndGggPT09IDEpXG4gICAgICAgICAgICByZXR1cm4gdGhpc1xuICAgICAgICAgICAgICAgIC53aGVyZShrZXlQYXRoc1swXSlcbiAgICAgICAgICAgICAgICAuZXF1YWxzKGluZGV4T3JDcml0W2tleVBhdGhzWzBdXSk7XG4gICAgICAgIGNvbnN0IGNvbXBvdW5kSW5kZXggPSB0aGlzLnNjaGVtYS5pbmRleGVzLmNvbmNhdCh0aGlzLnNjaGVtYS5wcmltS2V5KS5maWx0ZXIoaXggPT4ge1xuICAgICAgICAgICAgaWYgKGl4LmNvbXBvdW5kICYmXG4gICAgICAgICAgICAgICAga2V5UGF0aHMuZXZlcnkoa2V5UGF0aCA9PiBpeC5rZXlQYXRoLmluZGV4T2Yoa2V5UGF0aCkgPj0gMCkpIHtcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGtleVBhdGhzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChrZXlQYXRocy5pbmRleE9mKGl4LmtleVBhdGhbaV0pID09PSAtMSlcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH0pLnNvcnQoKGEsIGIpID0+IGEua2V5UGF0aC5sZW5ndGggLSBiLmtleVBhdGgubGVuZ3RoKVswXTtcbiAgICAgICAgaWYgKGNvbXBvdW5kSW5kZXggJiYgdGhpcy5kYi5fbWF4S2V5ICE9PSBtYXhTdHJpbmcpIHtcbiAgICAgICAgICAgIGNvbnN0IGtleVBhdGhzSW5WYWxpZE9yZGVyID0gY29tcG91bmRJbmRleC5rZXlQYXRoLnNsaWNlKDAsIGtleVBhdGhzLmxlbmd0aCk7XG4gICAgICAgICAgICByZXR1cm4gdGhpc1xuICAgICAgICAgICAgICAgIC53aGVyZShrZXlQYXRoc0luVmFsaWRPcmRlcilcbiAgICAgICAgICAgICAgICAuZXF1YWxzKGtleVBhdGhzSW5WYWxpZE9yZGVyLm1hcChrcCA9PiBpbmRleE9yQ3JpdFtrcF0pKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIWNvbXBvdW5kSW5kZXggJiYgZGVidWcpXG4gICAgICAgICAgICBjb25zb2xlLndhcm4oYFRoZSBxdWVyeSAke0pTT04uc3RyaW5naWZ5KGluZGV4T3JDcml0KX0gb24gJHt0aGlzLm5hbWV9IHdvdWxkIGJlbmVmaXQgb2YgYSBgICtcbiAgICAgICAgICAgICAgICBgY29tcG91bmQgaW5kZXggWyR7a2V5UGF0aHMuam9pbignKycpfV1gKTtcbiAgICAgICAgY29uc3QgeyBpZHhCeU5hbWUgfSA9IHRoaXMuc2NoZW1hO1xuICAgICAgICBjb25zdCBpZGIgPSB0aGlzLmRiLl9kZXBzLmluZGV4ZWREQjtcbiAgICAgICAgZnVuY3Rpb24gZXF1YWxzKGEsIGIpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGlkYi5jbXAoYSwgYikgPT09IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjb25zdCBbaWR4LCBmaWx0ZXJGdW5jdGlvbl0gPSBrZXlQYXRocy5yZWR1Y2UoKFtwcmV2SW5kZXgsIHByZXZGaWx0ZXJGbl0sIGtleVBhdGgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGluZGV4ID0gaWR4QnlOYW1lW2tleVBhdGhdO1xuICAgICAgICAgICAgY29uc3QgdmFsdWUgPSBpbmRleE9yQ3JpdFtrZXlQYXRoXTtcbiAgICAgICAgICAgIHJldHVybiBbXG4gICAgICAgICAgICAgICAgcHJldkluZGV4IHx8IGluZGV4LFxuICAgICAgICAgICAgICAgIHByZXZJbmRleCB8fCAhaW5kZXggP1xuICAgICAgICAgICAgICAgICAgICBjb21iaW5lKHByZXZGaWx0ZXJGbiwgaW5kZXggJiYgaW5kZXgubXVsdGkgP1xuICAgICAgICAgICAgICAgICAgICAgICAgeCA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJvcCA9IGdldEJ5S2V5UGF0aCh4LCBrZXlQYXRoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gaXNBcnJheShwcm9wKSAmJiBwcm9wLnNvbWUoaXRlbSA9PiBlcXVhbHModmFsdWUsIGl0ZW0pKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0gOiB4ID0+IGVxdWFscyh2YWx1ZSwgZ2V0QnlLZXlQYXRoKHgsIGtleVBhdGgpKSlcbiAgICAgICAgICAgICAgICAgICAgOiBwcmV2RmlsdGVyRm5cbiAgICAgICAgICAgIF07XG4gICAgICAgIH0sIFtudWxsLCBudWxsXSk7XG4gICAgICAgIHJldHVybiBpZHggP1xuICAgICAgICAgICAgdGhpcy53aGVyZShpZHgubmFtZSkuZXF1YWxzKGluZGV4T3JDcml0W2lkeC5rZXlQYXRoXSlcbiAgICAgICAgICAgICAgICAuZmlsdGVyKGZpbHRlckZ1bmN0aW9uKSA6XG4gICAgICAgICAgICBjb21wb3VuZEluZGV4ID9cbiAgICAgICAgICAgICAgICB0aGlzLmZpbHRlcihmaWx0ZXJGdW5jdGlvbikgOlxuICAgICAgICAgICAgICAgIHRoaXMud2hlcmUoa2V5UGF0aHMpLmVxdWFscygnJyk7XG4gICAgfVxuICAgIGZpbHRlcihmaWx0ZXJGdW5jdGlvbikge1xuICAgICAgICByZXR1cm4gdGhpcy50b0NvbGxlY3Rpb24oKS5hbmQoZmlsdGVyRnVuY3Rpb24pO1xuICAgIH1cbiAgICBjb3VudCh0aGVuU2hvcnRjdXQpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMudG9Db2xsZWN0aW9uKCkuY291bnQodGhlblNob3J0Y3V0KTtcbiAgICB9XG4gICAgb2Zmc2V0KG9mZnNldCkge1xuICAgICAgICByZXR1cm4gdGhpcy50b0NvbGxlY3Rpb24oKS5vZmZzZXQob2Zmc2V0KTtcbiAgICB9XG4gICAgbGltaXQobnVtUm93cykge1xuICAgICAgICByZXR1cm4gdGhpcy50b0NvbGxlY3Rpb24oKS5saW1pdChudW1Sb3dzKTtcbiAgICB9XG4gICAgZWFjaChjYWxsYmFjaykge1xuICAgICAgICByZXR1cm4gdGhpcy50b0NvbGxlY3Rpb24oKS5lYWNoKGNhbGxiYWNrKTtcbiAgICB9XG4gICAgdG9BcnJheSh0aGVuU2hvcnRjdXQpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMudG9Db2xsZWN0aW9uKCkudG9BcnJheSh0aGVuU2hvcnRjdXQpO1xuICAgIH1cbiAgICB0b0NvbGxlY3Rpb24oKSB7XG4gICAgICAgIHJldHVybiBuZXcgdGhpcy5kYi5Db2xsZWN0aW9uKG5ldyB0aGlzLmRiLldoZXJlQ2xhdXNlKHRoaXMpKTtcbiAgICB9XG4gICAgb3JkZXJCeShpbmRleCkge1xuICAgICAgICByZXR1cm4gbmV3IHRoaXMuZGIuQ29sbGVjdGlvbihuZXcgdGhpcy5kYi5XaGVyZUNsYXVzZSh0aGlzLCBpc0FycmF5KGluZGV4KSA/XG4gICAgICAgICAgICBgWyR7aW5kZXguam9pbignKycpfV1gIDpcbiAgICAgICAgICAgIGluZGV4KSk7XG4gICAgfVxuICAgIHJldmVyc2UoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnRvQ29sbGVjdGlvbigpLnJldmVyc2UoKTtcbiAgICB9XG4gICAgbWFwVG9DbGFzcyhjb25zdHJ1Y3Rvcikge1xuICAgICAgICB0aGlzLnNjaGVtYS5tYXBwZWRDbGFzcyA9IGNvbnN0cnVjdG9yO1xuICAgICAgICBjb25zdCByZWFkSG9vayA9IG9iaiA9PiB7XG4gICAgICAgICAgICBpZiAoIW9iailcbiAgICAgICAgICAgICAgICByZXR1cm4gb2JqO1xuICAgICAgICAgICAgY29uc3QgcmVzID0gT2JqZWN0LmNyZWF0ZShjb25zdHJ1Y3Rvci5wcm90b3R5cGUpO1xuICAgICAgICAgICAgZm9yICh2YXIgbSBpbiBvYmopXG4gICAgICAgICAgICAgICAgaWYgKGhhc093bihvYmosIG0pKVxuICAgICAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVzW21dID0gb2JqW21dO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGNhdGNoIChfKSB7IH1cbiAgICAgICAgICAgIHJldHVybiByZXM7XG4gICAgICAgIH07XG4gICAgICAgIGlmICh0aGlzLnNjaGVtYS5yZWFkSG9vaykge1xuICAgICAgICAgICAgdGhpcy5ob29rLnJlYWRpbmcudW5zdWJzY3JpYmUodGhpcy5zY2hlbWEucmVhZEhvb2spO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2NoZW1hLnJlYWRIb29rID0gcmVhZEhvb2s7XG4gICAgICAgIHRoaXMuaG9vayhcInJlYWRpbmdcIiwgcmVhZEhvb2spO1xuICAgICAgICByZXR1cm4gY29uc3RydWN0b3I7XG4gICAgfVxuICAgIGRlZmluZUNsYXNzKCkge1xuICAgICAgICBmdW5jdGlvbiBDbGFzcyhjb250ZW50KSB7XG4gICAgICAgICAgICBleHRlbmQodGhpcywgY29udGVudCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRoaXMubWFwVG9DbGFzcyhDbGFzcyk7XG4gICAgfVxuICAgIGFkZChvYmosIGtleSkge1xuICAgICAgICBjb25zdCB7IGF1dG8sIGtleVBhdGggfSA9IHRoaXMuc2NoZW1hLnByaW1LZXk7XG4gICAgICAgIGxldCBvYmpUb0FkZCA9IG9iajtcbiAgICAgICAgaWYgKGtleVBhdGggJiYgYXV0bykge1xuICAgICAgICAgICAgb2JqVG9BZGQgPSB3b3JrYXJvdW5kRm9yVW5kZWZpbmVkUHJpbUtleShrZXlQYXRoKShvYmopO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgdHJhbnMgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuY29yZS5tdXRhdGUoeyB0cmFucywgdHlwZTogJ2FkZCcsIGtleXM6IGtleSAhPSBudWxsID8gW2tleV0gOiBudWxsLCB2YWx1ZXM6IFtvYmpUb0FkZF0gfSk7XG4gICAgICAgIH0pLnRoZW4ocmVzID0+IHJlcy5udW1GYWlsdXJlcyA/IERleGllUHJvbWlzZS5yZWplY3QocmVzLmZhaWx1cmVzWzBdKSA6IHJlcy5sYXN0UmVzdWx0KVxuICAgICAgICAgICAgLnRoZW4obGFzdFJlc3VsdCA9PiB7XG4gICAgICAgICAgICBpZiAoa2V5UGF0aCkge1xuICAgICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgICAgIHNldEJ5S2V5UGF0aChvYmosIGtleVBhdGgsIGxhc3RSZXN1bHQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBjYXRjaCAoXykgeyB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gbGFzdFJlc3VsdDtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIHVwZGF0ZShrZXlPck9iamVjdCwgbW9kaWZpY2F0aW9ucykge1xuICAgICAgICBpZiAodHlwZW9mIGtleU9yT2JqZWN0ID09PSAnb2JqZWN0JyAmJiAhaXNBcnJheShrZXlPck9iamVjdCkpIHtcbiAgICAgICAgICAgIGNvbnN0IGtleSA9IGdldEJ5S2V5UGF0aChrZXlPck9iamVjdCwgdGhpcy5zY2hlbWEucHJpbUtleS5rZXlQYXRoKTtcbiAgICAgICAgICAgIGlmIChrZXkgPT09IHVuZGVmaW5lZClcbiAgICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKG5ldyBleGNlcHRpb25zLkludmFsaWRBcmd1bWVudChcIkdpdmVuIG9iamVjdCBkb2VzIG5vdCBjb250YWluIGl0cyBwcmltYXJ5IGtleVwiKSk7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgbW9kaWZpY2F0aW9ucyAhPT0gXCJmdW5jdGlvblwiKSB7XG4gICAgICAgICAgICAgICAgICAgIGtleXMobW9kaWZpY2F0aW9ucykuZm9yRWFjaChrZXlQYXRoID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHNldEJ5S2V5UGF0aChrZXlPck9iamVjdCwga2V5UGF0aCwgbW9kaWZpY2F0aW9uc1trZXlQYXRoXSk7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgbW9kaWZpY2F0aW9ucyhrZXlPck9iamVjdCwgeyB2YWx1ZToga2V5T3JPYmplY3QsIHByaW1LZXk6IGtleSB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoX2EpIHtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB0aGlzLndoZXJlKFwiOmlkXCIpLmVxdWFscyhrZXkpLm1vZGlmeShtb2RpZmljYXRpb25zKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLndoZXJlKFwiOmlkXCIpLmVxdWFscyhrZXlPck9iamVjdCkubW9kaWZ5KG1vZGlmaWNhdGlvbnMpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHB1dChvYmosIGtleSkge1xuICAgICAgICBjb25zdCB7IGF1dG8sIGtleVBhdGggfSA9IHRoaXMuc2NoZW1hLnByaW1LZXk7XG4gICAgICAgIGxldCBvYmpUb0FkZCA9IG9iajtcbiAgICAgICAgaWYgKGtleVBhdGggJiYgYXV0bykge1xuICAgICAgICAgICAgb2JqVG9BZGQgPSB3b3JrYXJvdW5kRm9yVW5kZWZpbmVkUHJpbUtleShrZXlQYXRoKShvYmopO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgdHJhbnMgPT4gdGhpcy5jb3JlLm11dGF0ZSh7IHRyYW5zLCB0eXBlOiAncHV0JywgdmFsdWVzOiBbb2JqVG9BZGRdLCBrZXlzOiBrZXkgIT0gbnVsbCA/IFtrZXldIDogbnVsbCB9KSlcbiAgICAgICAgICAgIC50aGVuKHJlcyA9PiByZXMubnVtRmFpbHVyZXMgPyBEZXhpZVByb21pc2UucmVqZWN0KHJlcy5mYWlsdXJlc1swXSkgOiByZXMubGFzdFJlc3VsdClcbiAgICAgICAgICAgIC50aGVuKGxhc3RSZXN1bHQgPT4ge1xuICAgICAgICAgICAgaWYgKGtleVBhdGgpIHtcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoLCBsYXN0UmVzdWx0KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgY2F0Y2ggKF8pIHsgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGxhc3RSZXN1bHQ7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBkZWxldGUoa2V5KSB7XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgdHJhbnMgPT4gdGhpcy5jb3JlLm11dGF0ZSh7IHRyYW5zLCB0eXBlOiAnZGVsZXRlJywga2V5czogW2tleV0gfSkpXG4gICAgICAgICAgICAudGhlbihyZXMgPT4gcmVzLm51bUZhaWx1cmVzID8gRGV4aWVQcm9taXNlLnJlamVjdChyZXMuZmFpbHVyZXNbMF0pIDogdW5kZWZpbmVkKTtcbiAgICB9XG4gICAgY2xlYXIoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgdHJhbnMgPT4gdGhpcy5jb3JlLm11dGF0ZSh7IHRyYW5zLCB0eXBlOiAnZGVsZXRlUmFuZ2UnLCByYW5nZTogQW55UmFuZ2UgfSkpXG4gICAgICAgICAgICAudGhlbihyZXMgPT4gcmVzLm51bUZhaWx1cmVzID8gRGV4aWVQcm9taXNlLnJlamVjdChyZXMuZmFpbHVyZXNbMF0pIDogdW5kZWZpbmVkKTtcbiAgICB9XG4gICAgYnVsa0dldChrZXlzKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZG9ubHknLCB0cmFucyA9PiB7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5jb3JlLmdldE1hbnkoe1xuICAgICAgICAgICAgICAgIGtleXMsXG4gICAgICAgICAgICAgICAgdHJhbnNcbiAgICAgICAgICAgIH0pLnRoZW4ocmVzdWx0ID0+IHJlc3VsdC5tYXAocmVzID0+IHRoaXMuaG9vay5yZWFkaW5nLmZpcmUocmVzKSkpO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYnVsa0FkZChvYmplY3RzLCBrZXlzT3JPcHRpb25zLCBvcHRpb25zKSB7XG4gICAgICAgIGNvbnN0IGtleXMgPSBBcnJheS5pc0FycmF5KGtleXNPck9wdGlvbnMpID8ga2V5c09yT3B0aW9ucyA6IHVuZGVmaW5lZDtcbiAgICAgICAgb3B0aW9ucyA9IG9wdGlvbnMgfHwgKGtleXMgPyB1bmRlZmluZWQgOiBrZXlzT3JPcHRpb25zKTtcbiAgICAgICAgY29uc3Qgd2FudFJlc3VsdHMgPSBvcHRpb25zID8gb3B0aW9ucy5hbGxLZXlzIDogdW5kZWZpbmVkO1xuICAgICAgICByZXR1cm4gdGhpcy5fdHJhbnMoJ3JlYWR3cml0ZScsIHRyYW5zID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHsgYXV0bywga2V5UGF0aCB9ID0gdGhpcy5zY2hlbWEucHJpbUtleTtcbiAgICAgICAgICAgIGlmIChrZXlQYXRoICYmIGtleXMpXG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KFwiYnVsa0FkZCgpOiBrZXlzIGFyZ3VtZW50IGludmFsaWQgb24gdGFibGVzIHdpdGggaW5ib3VuZCBrZXlzXCIpO1xuICAgICAgICAgICAgaWYgKGtleXMgJiYga2V5cy5sZW5ndGggIT09IG9iamVjdHMubGVuZ3RoKVxuICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkludmFsaWRBcmd1bWVudChcIkFyZ3VtZW50cyBvYmplY3RzIGFuZCBrZXlzIG11c3QgaGF2ZSB0aGUgc2FtZSBsZW5ndGhcIik7XG4gICAgICAgICAgICBjb25zdCBudW1PYmplY3RzID0gb2JqZWN0cy5sZW5ndGg7XG4gICAgICAgICAgICBsZXQgb2JqZWN0c1RvQWRkID0ga2V5UGF0aCAmJiBhdXRvID9cbiAgICAgICAgICAgICAgICBvYmplY3RzLm1hcCh3b3JrYXJvdW5kRm9yVW5kZWZpbmVkUHJpbUtleShrZXlQYXRoKSkgOlxuICAgICAgICAgICAgICAgIG9iamVjdHM7XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5jb3JlLm11dGF0ZSh7IHRyYW5zLCB0eXBlOiAnYWRkJywga2V5czoga2V5cywgdmFsdWVzOiBvYmplY3RzVG9BZGQsIHdhbnRSZXN1bHRzIH0pXG4gICAgICAgICAgICAgICAgLnRoZW4oKHsgbnVtRmFpbHVyZXMsIHJlc3VsdHMsIGxhc3RSZXN1bHQsIGZhaWx1cmVzIH0pID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCByZXN1bHQgPSB3YW50UmVzdWx0cyA/IHJlc3VsdHMgOiBsYXN0UmVzdWx0O1xuICAgICAgICAgICAgICAgIGlmIChudW1GYWlsdXJlcyA9PT0gMClcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgQnVsa0Vycm9yKGAke3RoaXMubmFtZX0uYnVsa0FkZCgpOiAke251bUZhaWx1cmVzfSBvZiAke251bU9iamVjdHN9IG9wZXJhdGlvbnMgZmFpbGVkYCwgZmFpbHVyZXMpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBidWxrUHV0KG9iamVjdHMsIGtleXNPck9wdGlvbnMsIG9wdGlvbnMpIHtcbiAgICAgICAgY29uc3Qga2V5cyA9IEFycmF5LmlzQXJyYXkoa2V5c09yT3B0aW9ucykgPyBrZXlzT3JPcHRpb25zIDogdW5kZWZpbmVkO1xuICAgICAgICBvcHRpb25zID0gb3B0aW9ucyB8fCAoa2V5cyA/IHVuZGVmaW5lZCA6IGtleXNPck9wdGlvbnMpO1xuICAgICAgICBjb25zdCB3YW50UmVzdWx0cyA9IG9wdGlvbnMgPyBvcHRpb25zLmFsbEtleXMgOiB1bmRlZmluZWQ7XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgdHJhbnMgPT4ge1xuICAgICAgICAgICAgY29uc3QgeyBhdXRvLCBrZXlQYXRoIH0gPSB0aGlzLnNjaGVtYS5wcmltS2V5O1xuICAgICAgICAgICAgaWYgKGtleVBhdGggJiYga2V5cylcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5JbnZhbGlkQXJndW1lbnQoXCJidWxrUHV0KCk6IGtleXMgYXJndW1lbnQgaW52YWxpZCBvbiB0YWJsZXMgd2l0aCBpbmJvdW5kIGtleXNcIik7XG4gICAgICAgICAgICBpZiAoa2V5cyAmJiBrZXlzLmxlbmd0aCAhPT0gb2JqZWN0cy5sZW5ndGgpXG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KFwiQXJndW1lbnRzIG9iamVjdHMgYW5kIGtleXMgbXVzdCBoYXZlIHRoZSBzYW1lIGxlbmd0aFwiKTtcbiAgICAgICAgICAgIGNvbnN0IG51bU9iamVjdHMgPSBvYmplY3RzLmxlbmd0aDtcbiAgICAgICAgICAgIGxldCBvYmplY3RzVG9QdXQgPSBrZXlQYXRoICYmIGF1dG8gP1xuICAgICAgICAgICAgICAgIG9iamVjdHMubWFwKHdvcmthcm91bmRGb3JVbmRlZmluZWRQcmltS2V5KGtleVBhdGgpKSA6XG4gICAgICAgICAgICAgICAgb2JqZWN0cztcbiAgICAgICAgICAgIHJldHVybiB0aGlzLmNvcmUubXV0YXRlKHsgdHJhbnMsIHR5cGU6ICdwdXQnLCBrZXlzOiBrZXlzLCB2YWx1ZXM6IG9iamVjdHNUb1B1dCwgd2FudFJlc3VsdHMgfSlcbiAgICAgICAgICAgICAgICAudGhlbigoeyBudW1GYWlsdXJlcywgcmVzdWx0cywgbGFzdFJlc3VsdCwgZmFpbHVyZXMgfSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IHdhbnRSZXN1bHRzID8gcmVzdWx0cyA6IGxhc3RSZXN1bHQ7XG4gICAgICAgICAgICAgICAgaWYgKG51bUZhaWx1cmVzID09PSAwKVxuICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBCdWxrRXJyb3IoYCR7dGhpcy5uYW1lfS5idWxrUHV0KCk6ICR7bnVtRmFpbHVyZXN9IG9mICR7bnVtT2JqZWN0c30gb3BlcmF0aW9ucyBmYWlsZWRgLCBmYWlsdXJlcyk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGJ1bGtEZWxldGUoa2V5cykge1xuICAgICAgICBjb25zdCBudW1LZXlzID0ga2V5cy5sZW5ndGg7XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFucygncmVhZHdyaXRlJywgdHJhbnMgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuY29yZS5tdXRhdGUoeyB0cmFucywgdHlwZTogJ2RlbGV0ZScsIGtleXM6IGtleXMgfSk7XG4gICAgICAgIH0pLnRoZW4oKHsgbnVtRmFpbHVyZXMsIGxhc3RSZXN1bHQsIGZhaWx1cmVzIH0pID0+IHtcbiAgICAgICAgICAgIGlmIChudW1GYWlsdXJlcyA9PT0gMClcbiAgICAgICAgICAgICAgICByZXR1cm4gbGFzdFJlc3VsdDtcbiAgICAgICAgICAgIHRocm93IG5ldyBCdWxrRXJyb3IoYCR7dGhpcy5uYW1lfS5idWxrRGVsZXRlKCk6ICR7bnVtRmFpbHVyZXN9IG9mICR7bnVtS2V5c30gb3BlcmF0aW9ucyBmYWlsZWRgLCBmYWlsdXJlcyk7XG4gICAgICAgIH0pO1xuICAgIH1cbn1cblxuZnVuY3Rpb24gRXZlbnRzKGN0eCkge1xuICAgIHZhciBldnMgPSB7fTtcbiAgICB2YXIgcnYgPSBmdW5jdGlvbiAoZXZlbnROYW1lLCBzdWJzY3JpYmVyKSB7XG4gICAgICAgIGlmIChzdWJzY3JpYmVyKSB7XG4gICAgICAgICAgICB2YXIgaSA9IGFyZ3VtZW50cy5sZW5ndGgsIGFyZ3MgPSBuZXcgQXJyYXkoaSAtIDEpO1xuICAgICAgICAgICAgd2hpbGUgKC0taSlcbiAgICAgICAgICAgICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICAgICAgICAgIGV2c1tldmVudE5hbWVdLnN1YnNjcmliZS5hcHBseShudWxsLCBhcmdzKTtcbiAgICAgICAgICAgIHJldHVybiBjdHg7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodHlwZW9mIChldmVudE5hbWUpID09PSAnc3RyaW5nJykge1xuICAgICAgICAgICAgcmV0dXJuIGV2c1tldmVudE5hbWVdO1xuICAgICAgICB9XG4gICAgfTtcbiAgICBydi5hZGRFdmVudFR5cGUgPSBhZGQ7XG4gICAgZm9yICh2YXIgaSA9IDEsIGwgPSBhcmd1bWVudHMubGVuZ3RoOyBpIDwgbDsgKytpKSB7XG4gICAgICAgIGFkZChhcmd1bWVudHNbaV0pO1xuICAgIH1cbiAgICByZXR1cm4gcnY7XG4gICAgZnVuY3Rpb24gYWRkKGV2ZW50TmFtZSwgY2hhaW5GdW5jdGlvbiwgZGVmYXVsdEZ1bmN0aW9uKSB7XG4gICAgICAgIGlmICh0eXBlb2YgZXZlbnROYW1lID09PSAnb2JqZWN0JylcbiAgICAgICAgICAgIHJldHVybiBhZGRDb25maWd1cmVkRXZlbnRzKGV2ZW50TmFtZSk7XG4gICAgICAgIGlmICghY2hhaW5GdW5jdGlvbilcbiAgICAgICAgICAgIGNoYWluRnVuY3Rpb24gPSByZXZlcnNlU3RvcHBhYmxlRXZlbnRDaGFpbjtcbiAgICAgICAgaWYgKCFkZWZhdWx0RnVuY3Rpb24pXG4gICAgICAgICAgICBkZWZhdWx0RnVuY3Rpb24gPSBub3A7XG4gICAgICAgIHZhciBjb250ZXh0ID0ge1xuICAgICAgICAgICAgc3Vic2NyaWJlcnM6IFtdLFxuICAgICAgICAgICAgZmlyZTogZGVmYXVsdEZ1bmN0aW9uLFxuICAgICAgICAgICAgc3Vic2NyaWJlOiBmdW5jdGlvbiAoY2IpIHtcbiAgICAgICAgICAgICAgICBpZiAoY29udGV4dC5zdWJzY3JpYmVycy5pbmRleE9mKGNiKSA9PT0gLTEpIHtcbiAgICAgICAgICAgICAgICAgICAgY29udGV4dC5zdWJzY3JpYmVycy5wdXNoKGNiKTtcbiAgICAgICAgICAgICAgICAgICAgY29udGV4dC5maXJlID0gY2hhaW5GdW5jdGlvbihjb250ZXh0LmZpcmUsIGNiKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgdW5zdWJzY3JpYmU6IGZ1bmN0aW9uIChjYikge1xuICAgICAgICAgICAgICAgIGNvbnRleHQuc3Vic2NyaWJlcnMgPSBjb250ZXh0LnN1YnNjcmliZXJzLmZpbHRlcihmdW5jdGlvbiAoZm4pIHsgcmV0dXJuIGZuICE9PSBjYjsgfSk7XG4gICAgICAgICAgICAgICAgY29udGV4dC5maXJlID0gY29udGV4dC5zdWJzY3JpYmVycy5yZWR1Y2UoY2hhaW5GdW5jdGlvbiwgZGVmYXVsdEZ1bmN0aW9uKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgZXZzW2V2ZW50TmFtZV0gPSBydltldmVudE5hbWVdID0gY29udGV4dDtcbiAgICAgICAgcmV0dXJuIGNvbnRleHQ7XG4gICAgfVxuICAgIGZ1bmN0aW9uIGFkZENvbmZpZ3VyZWRFdmVudHMoY2ZnKSB7XG4gICAgICAgIGtleXMoY2ZnKS5mb3JFYWNoKGZ1bmN0aW9uIChldmVudE5hbWUpIHtcbiAgICAgICAgICAgIHZhciBhcmdzID0gY2ZnW2V2ZW50TmFtZV07XG4gICAgICAgICAgICBpZiAoaXNBcnJheShhcmdzKSkge1xuICAgICAgICAgICAgICAgIGFkZChldmVudE5hbWUsIGNmZ1tldmVudE5hbWVdWzBdLCBjZmdbZXZlbnROYW1lXVsxXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmIChhcmdzID09PSAnYXNhcCcpIHtcbiAgICAgICAgICAgICAgICB2YXIgY29udGV4dCA9IGFkZChldmVudE5hbWUsIG1pcnJvciwgZnVuY3Rpb24gZmlyZSgpIHtcbiAgICAgICAgICAgICAgICAgICAgdmFyIGkgPSBhcmd1bWVudHMubGVuZ3RoLCBhcmdzID0gbmV3IEFycmF5KGkpO1xuICAgICAgICAgICAgICAgICAgICB3aGlsZSAoaS0tKVxuICAgICAgICAgICAgICAgICAgICAgICAgYXJnc1tpXSA9IGFyZ3VtZW50c1tpXTtcbiAgICAgICAgICAgICAgICAgICAgY29udGV4dC5zdWJzY3JpYmVycy5mb3JFYWNoKGZ1bmN0aW9uIChmbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgYXNhcCQxKGZ1bmN0aW9uIGZpcmVFdmVudCgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmbi5hcHBseShudWxsLCBhcmdzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5JbnZhbGlkQXJndW1lbnQoXCJJbnZhbGlkIGV2ZW50IGNvbmZpZ1wiKTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBtYWtlQ2xhc3NDb25zdHJ1Y3Rvcihwcm90b3R5cGUsIGNvbnN0cnVjdG9yKSB7XG4gICAgZGVyaXZlKGNvbnN0cnVjdG9yKS5mcm9tKHsgcHJvdG90eXBlIH0pO1xuICAgIHJldHVybiBjb25zdHJ1Y3Rvcjtcbn1cblxuZnVuY3Rpb24gY3JlYXRlVGFibGVDb25zdHJ1Y3RvcihkYikge1xuICAgIHJldHVybiBtYWtlQ2xhc3NDb25zdHJ1Y3RvcihUYWJsZS5wcm90b3R5cGUsIGZ1bmN0aW9uIFRhYmxlKG5hbWUsIHRhYmxlU2NoZW1hLCB0cmFucykge1xuICAgICAgICB0aGlzLmRiID0gZGI7XG4gICAgICAgIHRoaXMuX3R4ID0gdHJhbnM7XG4gICAgICAgIHRoaXMubmFtZSA9IG5hbWU7XG4gICAgICAgIHRoaXMuc2NoZW1hID0gdGFibGVTY2hlbWE7XG4gICAgICAgIHRoaXMuaG9vayA9IGRiLl9hbGxUYWJsZXNbbmFtZV0gPyBkYi5fYWxsVGFibGVzW25hbWVdLmhvb2sgOiBFdmVudHMobnVsbCwge1xuICAgICAgICAgICAgXCJjcmVhdGluZ1wiOiBbaG9va0NyZWF0aW5nQ2hhaW4sIG5vcF0sXG4gICAgICAgICAgICBcInJlYWRpbmdcIjogW3B1cmVGdW5jdGlvbkNoYWluLCBtaXJyb3JdLFxuICAgICAgICAgICAgXCJ1cGRhdGluZ1wiOiBbaG9va1VwZGF0aW5nQ2hhaW4sIG5vcF0sXG4gICAgICAgICAgICBcImRlbGV0aW5nXCI6IFtob29rRGVsZXRpbmdDaGFpbiwgbm9wXVxuICAgICAgICB9KTtcbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gaXNQbGFpbktleVJhbmdlKGN0eCwgaWdub3JlTGltaXRGaWx0ZXIpIHtcbiAgICByZXR1cm4gIShjdHguZmlsdGVyIHx8IGN0eC5hbGdvcml0aG0gfHwgY3R4Lm9yKSAmJlxuICAgICAgICAoaWdub3JlTGltaXRGaWx0ZXIgPyBjdHguanVzdExpbWl0IDogIWN0eC5yZXBsYXlGaWx0ZXIpO1xufVxuZnVuY3Rpb24gYWRkRmlsdGVyKGN0eCwgZm4pIHtcbiAgICBjdHguZmlsdGVyID0gY29tYmluZShjdHguZmlsdGVyLCBmbik7XG59XG5mdW5jdGlvbiBhZGRSZXBsYXlGaWx0ZXIoY3R4LCBmYWN0b3J5LCBpc0xpbWl0RmlsdGVyKSB7XG4gICAgdmFyIGN1cnIgPSBjdHgucmVwbGF5RmlsdGVyO1xuICAgIGN0eC5yZXBsYXlGaWx0ZXIgPSBjdXJyID8gKCkgPT4gY29tYmluZShjdXJyKCksIGZhY3RvcnkoKSkgOiBmYWN0b3J5O1xuICAgIGN0eC5qdXN0TGltaXQgPSBpc0xpbWl0RmlsdGVyICYmICFjdXJyO1xufVxuZnVuY3Rpb24gYWRkTWF0Y2hGaWx0ZXIoY3R4LCBmbikge1xuICAgIGN0eC5pc01hdGNoID0gY29tYmluZShjdHguaXNNYXRjaCwgZm4pO1xufVxuZnVuY3Rpb24gZ2V0SW5kZXhPclN0b3JlKGN0eCwgY29yZVNjaGVtYSkge1xuICAgIGlmIChjdHguaXNQcmltS2V5KVxuICAgICAgICByZXR1cm4gY29yZVNjaGVtYS5wcmltYXJ5S2V5O1xuICAgIGNvbnN0IGluZGV4ID0gY29yZVNjaGVtYS5nZXRJbmRleEJ5S2V5UGF0aChjdHguaW5kZXgpO1xuICAgIGlmICghaW5kZXgpXG4gICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlNjaGVtYShcIktleVBhdGggXCIgKyBjdHguaW5kZXggKyBcIiBvbiBvYmplY3Qgc3RvcmUgXCIgKyBjb3JlU2NoZW1hLm5hbWUgKyBcIiBpcyBub3QgaW5kZXhlZFwiKTtcbiAgICByZXR1cm4gaW5kZXg7XG59XG5mdW5jdGlvbiBvcGVuQ3Vyc29yKGN0eCwgY29yZVRhYmxlLCB0cmFucykge1xuICAgIGNvbnN0IGluZGV4ID0gZ2V0SW5kZXhPclN0b3JlKGN0eCwgY29yZVRhYmxlLnNjaGVtYSk7XG4gICAgcmV0dXJuIGNvcmVUYWJsZS5vcGVuQ3Vyc29yKHtcbiAgICAgICAgdHJhbnMsXG4gICAgICAgIHZhbHVlczogIWN0eC5rZXlzT25seSxcbiAgICAgICAgcmV2ZXJzZTogY3R4LmRpciA9PT0gJ3ByZXYnLFxuICAgICAgICB1bmlxdWU6ICEhY3R4LnVuaXF1ZSxcbiAgICAgICAgcXVlcnk6IHtcbiAgICAgICAgICAgIGluZGV4LFxuICAgICAgICAgICAgcmFuZ2U6IGN0eC5yYW5nZVxuICAgICAgICB9XG4gICAgfSk7XG59XG5mdW5jdGlvbiBpdGVyKGN0eCwgZm4sIGNvcmVUcmFucywgY29yZVRhYmxlKSB7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LnJlcGxheUZpbHRlciA/IGNvbWJpbmUoY3R4LmZpbHRlciwgY3R4LnJlcGxheUZpbHRlcigpKSA6IGN0eC5maWx0ZXI7XG4gICAgaWYgKCFjdHgub3IpIHtcbiAgICAgICAgcmV0dXJuIGl0ZXJhdGUob3BlbkN1cnNvcihjdHgsIGNvcmVUYWJsZSwgY29yZVRyYW5zKSwgY29tYmluZShjdHguYWxnb3JpdGhtLCBmaWx0ZXIpLCBmbiwgIWN0eC5rZXlzT25seSAmJiBjdHgudmFsdWVNYXBwZXIpO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgY29uc3Qgc2V0ID0ge307XG4gICAgICAgIGNvbnN0IHVuaW9uID0gKGl0ZW0sIGN1cnNvciwgYWR2YW5jZSkgPT4ge1xuICAgICAgICAgICAgaWYgKCFmaWx0ZXIgfHwgZmlsdGVyKGN1cnNvciwgYWR2YW5jZSwgcmVzdWx0ID0+IGN1cnNvci5zdG9wKHJlc3VsdCksIGVyciA9PiBjdXJzb3IuZmFpbChlcnIpKSkge1xuICAgICAgICAgICAgICAgIHZhciBwcmltYXJ5S2V5ID0gY3Vyc29yLnByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgdmFyIGtleSA9ICcnICsgcHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICBpZiAoa2V5ID09PSAnW29iamVjdCBBcnJheUJ1ZmZlcl0nKVxuICAgICAgICAgICAgICAgICAgICBrZXkgPSAnJyArIG5ldyBVaW50OEFycmF5KHByaW1hcnlLZXkpO1xuICAgICAgICAgICAgICAgIGlmICghaGFzT3duKHNldCwga2V5KSkge1xuICAgICAgICAgICAgICAgICAgICBzZXRba2V5XSA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgIGZuKGl0ZW0sIGN1cnNvciwgYWR2YW5jZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgICAgICByZXR1cm4gUHJvbWlzZS5hbGwoW1xuICAgICAgICAgICAgY3R4Lm9yLl9pdGVyYXRlKHVuaW9uLCBjb3JlVHJhbnMpLFxuICAgICAgICAgICAgaXRlcmF0ZShvcGVuQ3Vyc29yKGN0eCwgY29yZVRhYmxlLCBjb3JlVHJhbnMpLCBjdHguYWxnb3JpdGhtLCB1bmlvbiwgIWN0eC5rZXlzT25seSAmJiBjdHgudmFsdWVNYXBwZXIpXG4gICAgICAgIF0pO1xuICAgIH1cbn1cbmZ1bmN0aW9uIGl0ZXJhdGUoY3Vyc29yUHJvbWlzZSwgZmlsdGVyLCBmbiwgdmFsdWVNYXBwZXIpIHtcbiAgICB2YXIgbWFwcGVkRm4gPSB2YWx1ZU1hcHBlciA/ICh4LCBjLCBhKSA9PiBmbih2YWx1ZU1hcHBlcih4KSwgYywgYSkgOiBmbjtcbiAgICB2YXIgd3JhcHBlZEZuID0gd3JhcChtYXBwZWRGbik7XG4gICAgcmV0dXJuIGN1cnNvclByb21pc2UudGhlbihjdXJzb3IgPT4ge1xuICAgICAgICBpZiAoY3Vyc29yKSB7XG4gICAgICAgICAgICByZXR1cm4gY3Vyc29yLnN0YXJ0KCgpID0+IHtcbiAgICAgICAgICAgICAgICB2YXIgYyA9ICgpID0+IGN1cnNvci5jb250aW51ZSgpO1xuICAgICAgICAgICAgICAgIGlmICghZmlsdGVyIHx8IGZpbHRlcihjdXJzb3IsIGFkdmFuY2VyID0+IGMgPSBhZHZhbmNlciwgdmFsID0+IHsgY3Vyc29yLnN0b3AodmFsKTsgYyA9IG5vcDsgfSwgZSA9PiB7IGN1cnNvci5mYWlsKGUpOyBjID0gbm9wOyB9KSlcbiAgICAgICAgICAgICAgICAgICAgd3JhcHBlZEZuKGN1cnNvci52YWx1ZSwgY3Vyc29yLCBhZHZhbmNlciA9PiBjID0gYWR2YW5jZXIpO1xuICAgICAgICAgICAgICAgIGMoKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgfSk7XG59XG5cbmZ1bmN0aW9uIGNtcChhLCBiKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgY29uc3QgdGEgPSB0eXBlKGEpO1xuICAgICAgICBjb25zdCB0YiA9IHR5cGUoYik7XG4gICAgICAgIGlmICh0YSAhPT0gdGIpIHtcbiAgICAgICAgICAgIGlmICh0YSA9PT0gJ0FycmF5JylcbiAgICAgICAgICAgICAgICByZXR1cm4gMTtcbiAgICAgICAgICAgIGlmICh0YiA9PT0gJ0FycmF5JylcbiAgICAgICAgICAgICAgICByZXR1cm4gLTE7XG4gICAgICAgICAgICBpZiAodGEgPT09ICdiaW5hcnknKVxuICAgICAgICAgICAgICAgIHJldHVybiAxO1xuICAgICAgICAgICAgaWYgKHRiID09PSAnYmluYXJ5JylcbiAgICAgICAgICAgICAgICByZXR1cm4gLTE7XG4gICAgICAgICAgICBpZiAodGEgPT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgICAgIHJldHVybiAxO1xuICAgICAgICAgICAgaWYgKHRiID09PSAnc3RyaW5nJylcbiAgICAgICAgICAgICAgICByZXR1cm4gLTE7XG4gICAgICAgICAgICBpZiAodGEgPT09ICdEYXRlJylcbiAgICAgICAgICAgICAgICByZXR1cm4gMTtcbiAgICAgICAgICAgIGlmICh0YiAhPT0gJ0RhdGUnKVxuICAgICAgICAgICAgICAgIHJldHVybiBOYU47XG4gICAgICAgICAgICByZXR1cm4gLTE7XG4gICAgICAgIH1cbiAgICAgICAgc3dpdGNoICh0YSkge1xuICAgICAgICAgICAgY2FzZSAnbnVtYmVyJzpcbiAgICAgICAgICAgIGNhc2UgJ0RhdGUnOlxuICAgICAgICAgICAgY2FzZSAnc3RyaW5nJzpcbiAgICAgICAgICAgICAgICByZXR1cm4gYSA+IGIgPyAxIDogYSA8IGIgPyAtMSA6IDA7XG4gICAgICAgICAgICBjYXNlICdiaW5hcnknOiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGNvbXBhcmVVaW50OEFycmF5cyhnZXRVaW50OEFycmF5KGEpLCBnZXRVaW50OEFycmF5KGIpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhc2UgJ0FycmF5JzpcbiAgICAgICAgICAgICAgICByZXR1cm4gY29tcGFyZUFycmF5cyhhLCBiKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBjYXRjaCAoX2EpIHsgfVxuICAgIHJldHVybiBOYU47XG59XG5mdW5jdGlvbiBjb21wYXJlQXJyYXlzKGEsIGIpIHtcbiAgICBjb25zdCBhbCA9IGEubGVuZ3RoO1xuICAgIGNvbnN0IGJsID0gYi5sZW5ndGg7XG4gICAgY29uc3QgbCA9IGFsIDwgYmwgPyBhbCA6IGJsO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbDsgKytpKSB7XG4gICAgICAgIGNvbnN0IHJlcyA9IGNtcChhW2ldLCBiW2ldKTtcbiAgICAgICAgaWYgKHJlcyAhPT0gMClcbiAgICAgICAgICAgIHJldHVybiByZXM7XG4gICAgfVxuICAgIHJldHVybiBhbCA9PT0gYmwgPyAwIDogYWwgPCBibCA/IC0xIDogMTtcbn1cbmZ1bmN0aW9uIGNvbXBhcmVVaW50OEFycmF5cyhhLCBiKSB7XG4gICAgY29uc3QgYWwgPSBhLmxlbmd0aDtcbiAgICBjb25zdCBibCA9IGIubGVuZ3RoO1xuICAgIGNvbnN0IGwgPSBhbCA8IGJsID8gYWwgOiBibDtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGw7ICsraSkge1xuICAgICAgICBpZiAoYVtpXSAhPT0gYltpXSlcbiAgICAgICAgICAgIHJldHVybiBhW2ldIDwgYltpXSA/IC0xIDogMTtcbiAgICB9XG4gICAgcmV0dXJuIGFsID09PSBibCA/IDAgOiBhbCA8IGJsID8gLTEgOiAxO1xufVxuZnVuY3Rpb24gdHlwZSh4KSB7XG4gICAgY29uc3QgdCA9IHR5cGVvZiB4O1xuICAgIGlmICh0ICE9PSAnb2JqZWN0JylcbiAgICAgICAgcmV0dXJuIHQ7XG4gICAgaWYgKEFycmF5QnVmZmVyLmlzVmlldyh4KSlcbiAgICAgICAgcmV0dXJuICdiaW5hcnknO1xuICAgIGNvbnN0IHRzVGFnID0gdG9TdHJpbmdUYWcoeCk7XG4gICAgcmV0dXJuIHRzVGFnID09PSAnQXJyYXlCdWZmZXInID8gJ2JpbmFyeScgOiB0c1RhZztcbn1cbmZ1bmN0aW9uIGdldFVpbnQ4QXJyYXkoYSkge1xuICAgIGlmIChhIGluc3RhbmNlb2YgVWludDhBcnJheSlcbiAgICAgICAgcmV0dXJuIGE7XG4gICAgaWYgKEFycmF5QnVmZmVyLmlzVmlldyhhKSlcbiAgICAgICAgcmV0dXJuIG5ldyBVaW50OEFycmF5KGEuYnVmZmVyLCBhLmJ5dGVPZmZzZXQsIGEuYnl0ZUxlbmd0aCk7XG4gICAgcmV0dXJuIG5ldyBVaW50OEFycmF5KGEpO1xufVxuXG5jbGFzcyBDb2xsZWN0aW9uIHtcbiAgICBfcmVhZChmbiwgY2IpIHtcbiAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgcmV0dXJuIGN0eC5lcnJvciA/XG4gICAgICAgICAgICBjdHgudGFibGUuX3RyYW5zKG51bGwsIHJlamVjdGlvbi5iaW5kKG51bGwsIGN0eC5lcnJvcikpIDpcbiAgICAgICAgICAgIGN0eC50YWJsZS5fdHJhbnMoJ3JlYWRvbmx5JywgZm4pLnRoZW4oY2IpO1xuICAgIH1cbiAgICBfd3JpdGUoZm4pIHtcbiAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgcmV0dXJuIGN0eC5lcnJvciA/XG4gICAgICAgICAgICBjdHgudGFibGUuX3RyYW5zKG51bGwsIHJlamVjdGlvbi5iaW5kKG51bGwsIGN0eC5lcnJvcikpIDpcbiAgICAgICAgICAgIGN0eC50YWJsZS5fdHJhbnMoJ3JlYWR3cml0ZScsIGZuLCBcImxvY2tlZFwiKTtcbiAgICB9XG4gICAgX2FkZEFsZ29yaXRobShmbikge1xuICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICBjdHguYWxnb3JpdGhtID0gY29tYmluZShjdHguYWxnb3JpdGhtLCBmbik7XG4gICAgfVxuICAgIF9pdGVyYXRlKGZuLCBjb3JlVHJhbnMpIHtcbiAgICAgICAgcmV0dXJuIGl0ZXIodGhpcy5fY3R4LCBmbiwgY29yZVRyYW5zLCB0aGlzLl9jdHgudGFibGUuY29yZSk7XG4gICAgfVxuICAgIGNsb25lKHByb3BzKSB7XG4gICAgICAgIHZhciBydiA9IE9iamVjdC5jcmVhdGUodGhpcy5jb25zdHJ1Y3Rvci5wcm90b3R5cGUpLCBjdHggPSBPYmplY3QuY3JlYXRlKHRoaXMuX2N0eCk7XG4gICAgICAgIGlmIChwcm9wcylcbiAgICAgICAgICAgIGV4dGVuZChjdHgsIHByb3BzKTtcbiAgICAgICAgcnYuX2N0eCA9IGN0eDtcbiAgICAgICAgcmV0dXJuIHJ2O1xuICAgIH1cbiAgICByYXcoKSB7XG4gICAgICAgIHRoaXMuX2N0eC52YWx1ZU1hcHBlciA9IG51bGw7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBlYWNoKGZuKSB7XG4gICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgIHJldHVybiB0aGlzLl9yZWFkKHRyYW5zID0+IGl0ZXIoY3R4LCBmbiwgdHJhbnMsIGN0eC50YWJsZS5jb3JlKSk7XG4gICAgfVxuICAgIGNvdW50KGNiKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9yZWFkKHRyYW5zID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgICAgIGNvbnN0IGNvcmVUYWJsZSA9IGN0eC50YWJsZS5jb3JlO1xuICAgICAgICAgICAgaWYgKGlzUGxhaW5LZXlSYW5nZShjdHgsIHRydWUpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGNvcmVUYWJsZS5jb3VudCh7XG4gICAgICAgICAgICAgICAgICAgIHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICBxdWVyeToge1xuICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXg6IGdldEluZGV4T3JTdG9yZShjdHgsIGNvcmVUYWJsZS5zY2hlbWEpLFxuICAgICAgICAgICAgICAgICAgICAgICAgcmFuZ2U6IGN0eC5yYW5nZVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSkudGhlbihjb3VudCA9PiBNYXRoLm1pbihjb3VudCwgY3R4LmxpbWl0KSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICB2YXIgY291bnQgPSAwO1xuICAgICAgICAgICAgICAgIHJldHVybiBpdGVyKGN0eCwgKCkgPT4geyArK2NvdW50OyByZXR1cm4gZmFsc2U7IH0sIHRyYW5zLCBjb3JlVGFibGUpXG4gICAgICAgICAgICAgICAgICAgIC50aGVuKCgpID0+IGNvdW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSkudGhlbihjYik7XG4gICAgfVxuICAgIHNvcnRCeShrZXlQYXRoLCBjYikge1xuICAgICAgICBjb25zdCBwYXJ0cyA9IGtleVBhdGguc3BsaXQoJy4nKS5yZXZlcnNlKCksIGxhc3RQYXJ0ID0gcGFydHNbMF0sIGxhc3RJbmRleCA9IHBhcnRzLmxlbmd0aCAtIDE7XG4gICAgICAgIGZ1bmN0aW9uIGdldHZhbChvYmosIGkpIHtcbiAgICAgICAgICAgIGlmIChpKVxuICAgICAgICAgICAgICAgIHJldHVybiBnZXR2YWwob2JqW3BhcnRzW2ldXSwgaSAtIDEpO1xuICAgICAgICAgICAgcmV0dXJuIG9ialtsYXN0UGFydF07XG4gICAgICAgIH1cbiAgICAgICAgdmFyIG9yZGVyID0gdGhpcy5fY3R4LmRpciA9PT0gXCJuZXh0XCIgPyAxIDogLTE7XG4gICAgICAgIGZ1bmN0aW9uIHNvcnRlcihhLCBiKSB7XG4gICAgICAgICAgICB2YXIgYVZhbCA9IGdldHZhbChhLCBsYXN0SW5kZXgpLCBiVmFsID0gZ2V0dmFsKGIsIGxhc3RJbmRleCk7XG4gICAgICAgICAgICByZXR1cm4gYVZhbCA8IGJWYWwgPyAtb3JkZXIgOiBhVmFsID4gYlZhbCA/IG9yZGVyIDogMDtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcy50b0FycmF5KGZ1bmN0aW9uIChhKSB7XG4gICAgICAgICAgICByZXR1cm4gYS5zb3J0KHNvcnRlcik7XG4gICAgICAgIH0pLnRoZW4oY2IpO1xuICAgIH1cbiAgICB0b0FycmF5KGNiKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9yZWFkKHRyYW5zID0+IHtcbiAgICAgICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgICAgICBpZiAoY3R4LmRpciA9PT0gJ25leHQnICYmIGlzUGxhaW5LZXlSYW5nZShjdHgsIHRydWUpICYmIGN0eC5saW1pdCA+IDApIHtcbiAgICAgICAgICAgICAgICBjb25zdCB7IHZhbHVlTWFwcGVyIH0gPSBjdHg7XG4gICAgICAgICAgICAgICAgY29uc3QgaW5kZXggPSBnZXRJbmRleE9yU3RvcmUoY3R4LCBjdHgudGFibGUuY29yZS5zY2hlbWEpO1xuICAgICAgICAgICAgICAgIHJldHVybiBjdHgudGFibGUuY29yZS5xdWVyeSh7XG4gICAgICAgICAgICAgICAgICAgIHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICBsaW1pdDogY3R4LmxpbWl0LFxuICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgIHF1ZXJ5OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBpbmRleCxcbiAgICAgICAgICAgICAgICAgICAgICAgIHJhbmdlOiBjdHgucmFuZ2VcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pLnRoZW4oKHsgcmVzdWx0IH0pID0+IHZhbHVlTWFwcGVyID8gcmVzdWx0Lm1hcCh2YWx1ZU1hcHBlcikgOiByZXN1bHQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYSA9IFtdO1xuICAgICAgICAgICAgICAgIHJldHVybiBpdGVyKGN0eCwgaXRlbSA9PiBhLnB1c2goaXRlbSksIHRyYW5zLCBjdHgudGFibGUuY29yZSkudGhlbigoKSA9PiBhKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSwgY2IpO1xuICAgIH1cbiAgICBvZmZzZXQob2Zmc2V0KSB7XG4gICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgIGlmIChvZmZzZXQgPD0gMClcbiAgICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgICBjdHgub2Zmc2V0ICs9IG9mZnNldDtcbiAgICAgICAgaWYgKGlzUGxhaW5LZXlSYW5nZShjdHgpKSB7XG4gICAgICAgICAgICBhZGRSZXBsYXlGaWx0ZXIoY3R4LCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgdmFyIG9mZnNldExlZnQgPSBvZmZzZXQ7XG4gICAgICAgICAgICAgICAgcmV0dXJuIChjdXJzb3IsIGFkdmFuY2UpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgaWYgKG9mZnNldExlZnQgPT09IDApXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKG9mZnNldExlZnQgPT09IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIC0tb2Zmc2V0TGVmdDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBhZHZhbmNlKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5hZHZhbmNlKG9mZnNldExlZnQpO1xuICAgICAgICAgICAgICAgICAgICAgICAgb2Zmc2V0TGVmdCA9IDA7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgYWRkUmVwbGF5RmlsdGVyKGN0eCwgKCkgPT4ge1xuICAgICAgICAgICAgICAgIHZhciBvZmZzZXRMZWZ0ID0gb2Zmc2V0O1xuICAgICAgICAgICAgICAgIHJldHVybiAoKSA9PiAoLS1vZmZzZXRMZWZ0IDwgMCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgbGltaXQobnVtUm93cykge1xuICAgICAgICB0aGlzLl9jdHgubGltaXQgPSBNYXRoLm1pbih0aGlzLl9jdHgubGltaXQsIG51bVJvd3MpO1xuICAgICAgICBhZGRSZXBsYXlGaWx0ZXIodGhpcy5fY3R4LCAoKSA9PiB7XG4gICAgICAgICAgICB2YXIgcm93c0xlZnQgPSBudW1Sb3dzO1xuICAgICAgICAgICAgcmV0dXJuIGZ1bmN0aW9uIChjdXJzb3IsIGFkdmFuY2UsIHJlc29sdmUpIHtcbiAgICAgICAgICAgICAgICBpZiAoLS1yb3dzTGVmdCA8PSAwKVxuICAgICAgICAgICAgICAgICAgICBhZHZhbmNlKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgIHJldHVybiByb3dzTGVmdCA+PSAwO1xuICAgICAgICAgICAgfTtcbiAgICAgICAgfSwgdHJ1ZSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICB1bnRpbChmaWx0ZXJGdW5jdGlvbiwgYkluY2x1ZGVTdG9wRW50cnkpIHtcbiAgICAgICAgYWRkRmlsdGVyKHRoaXMuX2N0eCwgZnVuY3Rpb24gKGN1cnNvciwgYWR2YW5jZSwgcmVzb2x2ZSkge1xuICAgICAgICAgICAgaWYgKGZpbHRlckZ1bmN0aW9uKGN1cnNvci52YWx1ZSkpIHtcbiAgICAgICAgICAgICAgICBhZHZhbmNlKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgIHJldHVybiBiSW5jbHVkZVN0b3BFbnRyeTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIGZpcnN0KGNiKSB7XG4gICAgICAgIHJldHVybiB0aGlzLmxpbWl0KDEpLnRvQXJyYXkoZnVuY3Rpb24gKGEpIHsgcmV0dXJuIGFbMF07IH0pLnRoZW4oY2IpO1xuICAgIH1cbiAgICBsYXN0KGNiKSB7XG4gICAgICAgIHJldHVybiB0aGlzLnJldmVyc2UoKS5maXJzdChjYik7XG4gICAgfVxuICAgIGZpbHRlcihmaWx0ZXJGdW5jdGlvbikge1xuICAgICAgICBhZGRGaWx0ZXIodGhpcy5fY3R4LCBmdW5jdGlvbiAoY3Vyc29yKSB7XG4gICAgICAgICAgICByZXR1cm4gZmlsdGVyRnVuY3Rpb24oY3Vyc29yLnZhbHVlKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGFkZE1hdGNoRmlsdGVyKHRoaXMuX2N0eCwgZmlsdGVyRnVuY3Rpb24pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgYW5kKGZpbHRlcikge1xuICAgICAgICByZXR1cm4gdGhpcy5maWx0ZXIoZmlsdGVyKTtcbiAgICB9XG4gICAgb3IoaW5kZXhOYW1lKSB7XG4gICAgICAgIHJldHVybiBuZXcgdGhpcy5kYi5XaGVyZUNsYXVzZSh0aGlzLl9jdHgudGFibGUsIGluZGV4TmFtZSwgdGhpcyk7XG4gICAgfVxuICAgIHJldmVyc2UoKSB7XG4gICAgICAgIHRoaXMuX2N0eC5kaXIgPSAodGhpcy5fY3R4LmRpciA9PT0gXCJwcmV2XCIgPyBcIm5leHRcIiA6IFwicHJldlwiKTtcbiAgICAgICAgaWYgKHRoaXMuX29uZGlyZWN0aW9uY2hhbmdlKVxuICAgICAgICAgICAgdGhpcy5fb25kaXJlY3Rpb25jaGFuZ2UodGhpcy5fY3R4LmRpcik7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBkZXNjKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5yZXZlcnNlKCk7XG4gICAgfVxuICAgIGVhY2hLZXkoY2IpIHtcbiAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eDtcbiAgICAgICAgY3R4LmtleXNPbmx5ID0gIWN0eC5pc01hdGNoO1xuICAgICAgICByZXR1cm4gdGhpcy5lYWNoKGZ1bmN0aW9uICh2YWwsIGN1cnNvcikgeyBjYihjdXJzb3Iua2V5LCBjdXJzb3IpOyB9KTtcbiAgICB9XG4gICAgZWFjaFVuaXF1ZUtleShjYikge1xuICAgICAgICB0aGlzLl9jdHgudW5pcXVlID0gXCJ1bmlxdWVcIjtcbiAgICAgICAgcmV0dXJuIHRoaXMuZWFjaEtleShjYik7XG4gICAgfVxuICAgIGVhY2hQcmltYXJ5S2V5KGNiKSB7XG4gICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgIGN0eC5rZXlzT25seSA9ICFjdHguaXNNYXRjaDtcbiAgICAgICAgcmV0dXJuIHRoaXMuZWFjaChmdW5jdGlvbiAodmFsLCBjdXJzb3IpIHsgY2IoY3Vyc29yLnByaW1hcnlLZXksIGN1cnNvcik7IH0pO1xuICAgIH1cbiAgICBrZXlzKGNiKSB7XG4gICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHg7XG4gICAgICAgIGN0eC5rZXlzT25seSA9ICFjdHguaXNNYXRjaDtcbiAgICAgICAgdmFyIGEgPSBbXTtcbiAgICAgICAgcmV0dXJuIHRoaXMuZWFjaChmdW5jdGlvbiAoaXRlbSwgY3Vyc29yKSB7XG4gICAgICAgICAgICBhLnB1c2goY3Vyc29yLmtleSk7XG4gICAgICAgIH0pLnRoZW4oZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIGE7XG4gICAgICAgIH0pLnRoZW4oY2IpO1xuICAgIH1cbiAgICBwcmltYXJ5S2V5cyhjYikge1xuICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICBpZiAoY3R4LmRpciA9PT0gJ25leHQnICYmIGlzUGxhaW5LZXlSYW5nZShjdHgsIHRydWUpICYmIGN0eC5saW1pdCA+IDApIHtcbiAgICAgICAgICAgIHJldHVybiB0aGlzLl9yZWFkKHRyYW5zID0+IHtcbiAgICAgICAgICAgICAgICB2YXIgaW5kZXggPSBnZXRJbmRleE9yU3RvcmUoY3R4LCBjdHgudGFibGUuY29yZS5zY2hlbWEpO1xuICAgICAgICAgICAgICAgIHJldHVybiBjdHgudGFibGUuY29yZS5xdWVyeSh7XG4gICAgICAgICAgICAgICAgICAgIHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICB2YWx1ZXM6IGZhbHNlLFxuICAgICAgICAgICAgICAgICAgICBsaW1pdDogY3R4LmxpbWl0LFxuICAgICAgICAgICAgICAgICAgICBxdWVyeToge1xuICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXgsXG4gICAgICAgICAgICAgICAgICAgICAgICByYW5nZTogY3R4LnJhbmdlXG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0pLnRoZW4oKHsgcmVzdWx0IH0pID0+IHJlc3VsdCkudGhlbihjYik7XG4gICAgICAgIH1cbiAgICAgICAgY3R4LmtleXNPbmx5ID0gIWN0eC5pc01hdGNoO1xuICAgICAgICB2YXIgYSA9IFtdO1xuICAgICAgICByZXR1cm4gdGhpcy5lYWNoKGZ1bmN0aW9uIChpdGVtLCBjdXJzb3IpIHtcbiAgICAgICAgICAgIGEucHVzaChjdXJzb3IucHJpbWFyeUtleSk7XG4gICAgICAgIH0pLnRoZW4oZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgcmV0dXJuIGE7XG4gICAgICAgIH0pLnRoZW4oY2IpO1xuICAgIH1cbiAgICB1bmlxdWVLZXlzKGNiKSB7XG4gICAgICAgIHRoaXMuX2N0eC51bmlxdWUgPSBcInVuaXF1ZVwiO1xuICAgICAgICByZXR1cm4gdGhpcy5rZXlzKGNiKTtcbiAgICB9XG4gICAgZmlyc3RLZXkoY2IpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubGltaXQoMSkua2V5cyhmdW5jdGlvbiAoYSkgeyByZXR1cm4gYVswXTsgfSkudGhlbihjYik7XG4gICAgfVxuICAgIGxhc3RLZXkoY2IpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucmV2ZXJzZSgpLmZpcnN0S2V5KGNiKTtcbiAgICB9XG4gICAgZGlzdGluY3QoKSB7XG4gICAgICAgIHZhciBjdHggPSB0aGlzLl9jdHgsIGlkeCA9IGN0eC5pbmRleCAmJiBjdHgudGFibGUuc2NoZW1hLmlkeEJ5TmFtZVtjdHguaW5kZXhdO1xuICAgICAgICBpZiAoIWlkeCB8fCAhaWR4Lm11bHRpKVxuICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgIHZhciBzZXQgPSB7fTtcbiAgICAgICAgYWRkRmlsdGVyKHRoaXMuX2N0eCwgZnVuY3Rpb24gKGN1cnNvcikge1xuICAgICAgICAgICAgdmFyIHN0cktleSA9IGN1cnNvci5wcmltYXJ5S2V5LnRvU3RyaW5nKCk7XG4gICAgICAgICAgICB2YXIgZm91bmQgPSBoYXNPd24oc2V0LCBzdHJLZXkpO1xuICAgICAgICAgICAgc2V0W3N0cktleV0gPSB0cnVlO1xuICAgICAgICAgICAgcmV0dXJuICFmb3VuZDtcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBtb2RpZnkoY2hhbmdlcykge1xuICAgICAgICB2YXIgY3R4ID0gdGhpcy5fY3R4O1xuICAgICAgICByZXR1cm4gdGhpcy5fd3JpdGUodHJhbnMgPT4ge1xuICAgICAgICAgICAgdmFyIG1vZGlmeWVyO1xuICAgICAgICAgICAgaWYgKHR5cGVvZiBjaGFuZ2VzID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgbW9kaWZ5ZXIgPSBjaGFuZ2VzO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgdmFyIGtleVBhdGhzID0ga2V5cyhjaGFuZ2VzKTtcbiAgICAgICAgICAgICAgICB2YXIgbnVtS2V5cyA9IGtleVBhdGhzLmxlbmd0aDtcbiAgICAgICAgICAgICAgICBtb2RpZnllciA9IGZ1bmN0aW9uIChpdGVtKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBhbnl0aGluZ01vZGlmaWVkID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgbnVtS2V5czsgKytpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICB2YXIga2V5UGF0aCA9IGtleVBhdGhzW2ldLCB2YWwgPSBjaGFuZ2VzW2tleVBhdGhdO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGdldEJ5S2V5UGF0aChpdGVtLCBrZXlQYXRoKSAhPT0gdmFsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0QnlLZXlQYXRoKGl0ZW0sIGtleVBhdGgsIHZhbCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgYW55dGhpbmdNb2RpZmllZCA9IHRydWU7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGFueXRoaW5nTW9kaWZpZWQ7XG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IGNvcmVUYWJsZSA9IGN0eC50YWJsZS5jb3JlO1xuICAgICAgICAgICAgY29uc3QgeyBvdXRib3VuZCwgZXh0cmFjdEtleSB9ID0gY29yZVRhYmxlLnNjaGVtYS5wcmltYXJ5S2V5O1xuICAgICAgICAgICAgY29uc3QgbGltaXQgPSB0aGlzLmRiLl9vcHRpb25zLm1vZGlmeUNodW5rU2l6ZSB8fCAyMDA7XG4gICAgICAgICAgICBjb25zdCB0b3RhbEZhaWx1cmVzID0gW107XG4gICAgICAgICAgICBsZXQgc3VjY2Vzc0NvdW50ID0gMDtcbiAgICAgICAgICAgIGNvbnN0IGZhaWxlZEtleXMgPSBbXTtcbiAgICAgICAgICAgIGNvbnN0IGFwcGx5TXV0YXRlUmVzdWx0ID0gKGV4cGVjdGVkQ291bnQsIHJlcykgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHsgZmFpbHVyZXMsIG51bUZhaWx1cmVzIH0gPSByZXM7XG4gICAgICAgICAgICAgICAgc3VjY2Vzc0NvdW50ICs9IGV4cGVjdGVkQ291bnQgLSBudW1GYWlsdXJlcztcbiAgICAgICAgICAgICAgICBmb3IgKGxldCBwb3Mgb2Yga2V5cyhmYWlsdXJlcykpIHtcbiAgICAgICAgICAgICAgICAgICAgdG90YWxGYWlsdXJlcy5wdXNoKGZhaWx1cmVzW3Bvc10pO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICByZXR1cm4gdGhpcy5jbG9uZSgpLnByaW1hcnlLZXlzKCkudGhlbihrZXlzID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBuZXh0Q2h1bmsgPSAob2Zmc2V0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvdW50ID0gTWF0aC5taW4obGltaXQsIGtleXMubGVuZ3RoIC0gb2Zmc2V0KTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvcmVUYWJsZS5nZXRNYW55KHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICAgICAga2V5czoga2V5cy5zbGljZShvZmZzZXQsIG9mZnNldCArIGNvdW50KSxcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhY2hlOiBcImltbXV0YWJsZVwiXG4gICAgICAgICAgICAgICAgICAgIH0pLnRoZW4odmFsdWVzID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGFkZFZhbHVlcyA9IFtdO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHV0VmFsdWVzID0gW107XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwdXRLZXlzID0gb3V0Ym91bmQgPyBbXSA6IG51bGw7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBkZWxldGVLZXlzID0gW107XG4gICAgICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyArK2kpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBvcmlnVmFsdWUgPSB2YWx1ZXNbaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgY3R4ID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZTogZGVlcENsb25lKG9yaWdWYWx1ZSksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaW1LZXk6IGtleXNbb2Zmc2V0ICsgaV1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChtb2RpZnllci5jYWxsKGN0eCwgY3R4LnZhbHVlLCBjdHgpICE9PSBmYWxzZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY3R4LnZhbHVlID09IG51bGwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbGV0ZUtleXMucHVzaChrZXlzW29mZnNldCArIGldKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIGlmICghb3V0Ym91bmQgJiYgY21wKGV4dHJhY3RLZXkob3JpZ1ZhbHVlKSwgZXh0cmFjdEtleShjdHgudmFsdWUpKSAhPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsZXRlS2V5cy5wdXNoKGtleXNbb2Zmc2V0ICsgaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWRkVmFsdWVzLnB1c2goY3R4LnZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHB1dFZhbHVlcy5wdXNoKGN0eC52YWx1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob3V0Ym91bmQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHV0S2V5cy5wdXNoKGtleXNbb2Zmc2V0ICsgaV0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgY3JpdGVyaWEgPSBpc1BsYWluS2V5UmFuZ2UoY3R4KSAmJlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5saW1pdCA9PT0gSW5maW5pdHkgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAodHlwZW9mIGNoYW5nZXMgIT09ICdmdW5jdGlvbicgfHwgY2hhbmdlcyA9PT0gZGVsZXRlQ2FsbGJhY2spICYmIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpbmRleDogY3R4LmluZGV4LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJhbmdlOiBjdHgucmFuZ2VcbiAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZXNvbHZlKGFkZFZhbHVlcy5sZW5ndGggPiAwICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29yZVRhYmxlLm11dGF0ZSh7IHRyYW5zLCB0eXBlOiAnYWRkJywgdmFsdWVzOiBhZGRWYWx1ZXMgfSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4ocmVzID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZm9yIChsZXQgcG9zIGluIHJlcy5mYWlsdXJlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsZXRlS2V5cy5zcGxpY2UocGFyc2VJbnQocG9zKSwgMSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYXBwbHlNdXRhdGVSZXN1bHQoYWRkVmFsdWVzLmxlbmd0aCwgcmVzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KSkudGhlbigoKSA9PiAocHV0VmFsdWVzLmxlbmd0aCA+IDAgfHwgKGNyaXRlcmlhICYmIHR5cGVvZiBjaGFuZ2VzID09PSAnb2JqZWN0JykpICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29yZVRhYmxlLm11dGF0ZSh7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRyYW5zLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAncHV0JyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5czogcHV0S2V5cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVzOiBwdXRWYWx1ZXMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNyaXRlcmlhLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2VTcGVjOiB0eXBlb2YgY2hhbmdlcyAhPT0gJ2Z1bmN0aW9uJ1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJiYgY2hhbmdlc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pLnRoZW4ocmVzID0+IGFwcGx5TXV0YXRlUmVzdWx0KHB1dFZhbHVlcy5sZW5ndGgsIHJlcykpKS50aGVuKCgpID0+IChkZWxldGVLZXlzLmxlbmd0aCA+IDAgfHwgKGNyaXRlcmlhICYmIGNoYW5nZXMgPT09IGRlbGV0ZUNhbGxiYWNrKSkgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb3JlVGFibGUubXV0YXRlKHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhbnMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdkZWxldGUnLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXlzOiBkZWxldGVLZXlzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjcml0ZXJpYVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pLnRoZW4ocmVzID0+IGFwcGx5TXV0YXRlUmVzdWx0KGRlbGV0ZUtleXMubGVuZ3RoLCByZXMpKSkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGtleXMubGVuZ3RoID4gb2Zmc2V0ICsgY291bnQgJiYgbmV4dENodW5rKG9mZnNldCArIGxpbWl0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgIHJldHVybiBuZXh0Q2h1bmsoMCkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmICh0b3RhbEZhaWx1cmVzLmxlbmd0aCA+IDApXG4gICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgTW9kaWZ5RXJyb3IoXCJFcnJvciBtb2RpZnlpbmcgb25lIG9yIG1vcmUgb2JqZWN0c1wiLCB0b3RhbEZhaWx1cmVzLCBzdWNjZXNzQ291bnQsIGZhaWxlZEtleXMpO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4ga2V5cy5sZW5ndGg7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGRlbGV0ZSgpIHtcbiAgICAgICAgdmFyIGN0eCA9IHRoaXMuX2N0eCwgcmFuZ2UgPSBjdHgucmFuZ2U7XG4gICAgICAgIGlmIChpc1BsYWluS2V5UmFuZ2UoY3R4KSAmJlxuICAgICAgICAgICAgKChjdHguaXNQcmltS2V5ICYmICFoYW5nc09uRGVsZXRlTGFyZ2VLZXlSYW5nZSkgfHwgcmFuZ2UudHlwZSA9PT0gMyApKVxuICAgICAgICAge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuX3dyaXRlKHRyYW5zID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCB7IHByaW1hcnlLZXkgfSA9IGN0eC50YWJsZS5jb3JlLnNjaGVtYTtcbiAgICAgICAgICAgICAgICBjb25zdCBjb3JlUmFuZ2UgPSByYW5nZTtcbiAgICAgICAgICAgICAgICByZXR1cm4gY3R4LnRhYmxlLmNvcmUuY291bnQoeyB0cmFucywgcXVlcnk6IHsgaW5kZXg6IHByaW1hcnlLZXksIHJhbmdlOiBjb3JlUmFuZ2UgfSB9KS50aGVuKGNvdW50ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGN0eC50YWJsZS5jb3JlLm11dGF0ZSh7IHRyYW5zLCB0eXBlOiAnZGVsZXRlUmFuZ2UnLCByYW5nZTogY29yZVJhbmdlIH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAudGhlbigoeyBmYWlsdXJlcywgbGFzdFJlc3VsdCwgcmVzdWx0cywgbnVtRmFpbHVyZXMgfSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG51bUZhaWx1cmVzKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBNb2RpZnlFcnJvcihcIkNvdWxkIG5vdCBkZWxldGUgc29tZSB2YWx1ZXNcIiwgT2JqZWN0LmtleXMoZmFpbHVyZXMpLm1hcChwb3MgPT4gZmFpbHVyZXNbcG9zXSksIGNvdW50IC0gbnVtRmFpbHVyZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGNvdW50IC0gbnVtRmFpbHVyZXM7XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRoaXMubW9kaWZ5KGRlbGV0ZUNhbGxiYWNrKTtcbiAgICB9XG59XG5jb25zdCBkZWxldGVDYWxsYmFjayA9ICh2YWx1ZSwgY3R4KSA9PiBjdHgudmFsdWUgPSBudWxsO1xuXG5mdW5jdGlvbiBjcmVhdGVDb2xsZWN0aW9uQ29uc3RydWN0b3IoZGIpIHtcbiAgICByZXR1cm4gbWFrZUNsYXNzQ29uc3RydWN0b3IoQ29sbGVjdGlvbi5wcm90b3R5cGUsIGZ1bmN0aW9uIENvbGxlY3Rpb24od2hlcmVDbGF1c2UsIGtleVJhbmdlR2VuZXJhdG9yKSB7XG4gICAgICAgIHRoaXMuZGIgPSBkYjtcbiAgICAgICAgbGV0IGtleVJhbmdlID0gQW55UmFuZ2UsIGVycm9yID0gbnVsbDtcbiAgICAgICAgaWYgKGtleVJhbmdlR2VuZXJhdG9yKVxuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBrZXlSYW5nZSA9IGtleVJhbmdlR2VuZXJhdG9yKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXgpIHtcbiAgICAgICAgICAgICAgICBlcnJvciA9IGV4O1xuICAgICAgICAgICAgfVxuICAgICAgICBjb25zdCB3aGVyZUN0eCA9IHdoZXJlQ2xhdXNlLl9jdHg7XG4gICAgICAgIGNvbnN0IHRhYmxlID0gd2hlcmVDdHgudGFibGU7XG4gICAgICAgIGNvbnN0IHJlYWRpbmdIb29rID0gdGFibGUuaG9vay5yZWFkaW5nLmZpcmU7XG4gICAgICAgIHRoaXMuX2N0eCA9IHtcbiAgICAgICAgICAgIHRhYmxlOiB0YWJsZSxcbiAgICAgICAgICAgIGluZGV4OiB3aGVyZUN0eC5pbmRleCxcbiAgICAgICAgICAgIGlzUHJpbUtleTogKCF3aGVyZUN0eC5pbmRleCB8fCAodGFibGUuc2NoZW1hLnByaW1LZXkua2V5UGF0aCAmJiB3aGVyZUN0eC5pbmRleCA9PT0gdGFibGUuc2NoZW1hLnByaW1LZXkubmFtZSkpLFxuICAgICAgICAgICAgcmFuZ2U6IGtleVJhbmdlLFxuICAgICAgICAgICAga2V5c09ubHk6IGZhbHNlLFxuICAgICAgICAgICAgZGlyOiBcIm5leHRcIixcbiAgICAgICAgICAgIHVuaXF1ZTogXCJcIixcbiAgICAgICAgICAgIGFsZ29yaXRobTogbnVsbCxcbiAgICAgICAgICAgIGZpbHRlcjogbnVsbCxcbiAgICAgICAgICAgIHJlcGxheUZpbHRlcjogbnVsbCxcbiAgICAgICAgICAgIGp1c3RMaW1pdDogdHJ1ZSxcbiAgICAgICAgICAgIGlzTWF0Y2g6IG51bGwsXG4gICAgICAgICAgICBvZmZzZXQ6IDAsXG4gICAgICAgICAgICBsaW1pdDogSW5maW5pdHksXG4gICAgICAgICAgICBlcnJvcjogZXJyb3IsXG4gICAgICAgICAgICBvcjogd2hlcmVDdHgub3IsXG4gICAgICAgICAgICB2YWx1ZU1hcHBlcjogcmVhZGluZ0hvb2sgIT09IG1pcnJvciA/IHJlYWRpbmdIb29rIDogbnVsbFxuICAgICAgICB9O1xuICAgIH0pO1xufVxuXG5mdW5jdGlvbiBzaW1wbGVDb21wYXJlKGEsIGIpIHtcbiAgICByZXR1cm4gYSA8IGIgPyAtMSA6IGEgPT09IGIgPyAwIDogMTtcbn1cbmZ1bmN0aW9uIHNpbXBsZUNvbXBhcmVSZXZlcnNlKGEsIGIpIHtcbiAgICByZXR1cm4gYSA+IGIgPyAtMSA6IGEgPT09IGIgPyAwIDogMTtcbn1cblxuZnVuY3Rpb24gZmFpbChjb2xsZWN0aW9uT3JXaGVyZUNsYXVzZSwgZXJyLCBUKSB7XG4gICAgdmFyIGNvbGxlY3Rpb24gPSBjb2xsZWN0aW9uT3JXaGVyZUNsYXVzZSBpbnN0YW5jZW9mIFdoZXJlQ2xhdXNlID9cbiAgICAgICAgbmV3IGNvbGxlY3Rpb25PcldoZXJlQ2xhdXNlLkNvbGxlY3Rpb24oY29sbGVjdGlvbk9yV2hlcmVDbGF1c2UpIDpcbiAgICAgICAgY29sbGVjdGlvbk9yV2hlcmVDbGF1c2U7XG4gICAgY29sbGVjdGlvbi5fY3R4LmVycm9yID0gVCA/IG5ldyBUKGVycikgOiBuZXcgVHlwZUVycm9yKGVycik7XG4gICAgcmV0dXJuIGNvbGxlY3Rpb247XG59XG5mdW5jdGlvbiBlbXB0eUNvbGxlY3Rpb24od2hlcmVDbGF1c2UpIHtcbiAgICByZXR1cm4gbmV3IHdoZXJlQ2xhdXNlLkNvbGxlY3Rpb24od2hlcmVDbGF1c2UsICgpID0+IHJhbmdlRXF1YWwoXCJcIikpLmxpbWl0KDApO1xufVxuZnVuY3Rpb24gdXBwZXJGYWN0b3J5KGRpcikge1xuICAgIHJldHVybiBkaXIgPT09IFwibmV4dFwiID9cbiAgICAgICAgKHMpID0+IHMudG9VcHBlckNhc2UoKSA6XG4gICAgICAgIChzKSA9PiBzLnRvTG93ZXJDYXNlKCk7XG59XG5mdW5jdGlvbiBsb3dlckZhY3RvcnkoZGlyKSB7XG4gICAgcmV0dXJuIGRpciA9PT0gXCJuZXh0XCIgP1xuICAgICAgICAocykgPT4gcy50b0xvd2VyQ2FzZSgpIDpcbiAgICAgICAgKHMpID0+IHMudG9VcHBlckNhc2UoKTtcbn1cbmZ1bmN0aW9uIG5leHRDYXNpbmcoa2V5LCBsb3dlcktleSwgdXBwZXJOZWVkbGUsIGxvd2VyTmVlZGxlLCBjbXAsIGRpcikge1xuICAgIHZhciBsZW5ndGggPSBNYXRoLm1pbihrZXkubGVuZ3RoLCBsb3dlck5lZWRsZS5sZW5ndGgpO1xuICAgIHZhciBsbHAgPSAtMTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBsd3JLZXlDaGFyID0gbG93ZXJLZXlbaV07XG4gICAgICAgIGlmIChsd3JLZXlDaGFyICE9PSBsb3dlck5lZWRsZVtpXSkge1xuICAgICAgICAgICAgaWYgKGNtcChrZXlbaV0sIHVwcGVyTmVlZGxlW2ldKSA8IDApXG4gICAgICAgICAgICAgICAgcmV0dXJuIGtleS5zdWJzdHIoMCwgaSkgKyB1cHBlck5lZWRsZVtpXSArIHVwcGVyTmVlZGxlLnN1YnN0cihpICsgMSk7XG4gICAgICAgICAgICBpZiAoY21wKGtleVtpXSwgbG93ZXJOZWVkbGVbaV0pIDwgMClcbiAgICAgICAgICAgICAgICByZXR1cm4ga2V5LnN1YnN0cigwLCBpKSArIGxvd2VyTmVlZGxlW2ldICsgdXBwZXJOZWVkbGUuc3Vic3RyKGkgKyAxKTtcbiAgICAgICAgICAgIGlmIChsbHAgPj0gMClcbiAgICAgICAgICAgICAgICByZXR1cm4ga2V5LnN1YnN0cigwLCBsbHApICsgbG93ZXJLZXlbbGxwXSArIHVwcGVyTmVlZGxlLnN1YnN0cihsbHAgKyAxKTtcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIGlmIChjbXAoa2V5W2ldLCBsd3JLZXlDaGFyKSA8IDApXG4gICAgICAgICAgICBsbHAgPSBpO1xuICAgIH1cbiAgICBpZiAobGVuZ3RoIDwgbG93ZXJOZWVkbGUubGVuZ3RoICYmIGRpciA9PT0gXCJuZXh0XCIpXG4gICAgICAgIHJldHVybiBrZXkgKyB1cHBlck5lZWRsZS5zdWJzdHIoa2V5Lmxlbmd0aCk7XG4gICAgaWYgKGxlbmd0aCA8IGtleS5sZW5ndGggJiYgZGlyID09PSBcInByZXZcIilcbiAgICAgICAgcmV0dXJuIGtleS5zdWJzdHIoMCwgdXBwZXJOZWVkbGUubGVuZ3RoKTtcbiAgICByZXR1cm4gKGxscCA8IDAgPyBudWxsIDoga2V5LnN1YnN0cigwLCBsbHApICsgbG93ZXJOZWVkbGVbbGxwXSArIHVwcGVyTmVlZGxlLnN1YnN0cihsbHAgKyAxKSk7XG59XG5mdW5jdGlvbiBhZGRJZ25vcmVDYXNlQWxnb3JpdGhtKHdoZXJlQ2xhdXNlLCBtYXRjaCwgbmVlZGxlcywgc3VmZml4KSB7XG4gICAgdmFyIHVwcGVyLCBsb3dlciwgY29tcGFyZSwgdXBwZXJOZWVkbGVzLCBsb3dlck5lZWRsZXMsIGRpcmVjdGlvbiwgbmV4dEtleVN1ZmZpeCwgbmVlZGxlc0xlbiA9IG5lZWRsZXMubGVuZ3RoO1xuICAgIGlmICghbmVlZGxlcy5ldmVyeShzID0+IHR5cGVvZiBzID09PSAnc3RyaW5nJykpIHtcbiAgICAgICAgcmV0dXJuIGZhaWwod2hlcmVDbGF1c2UsIFNUUklOR19FWFBFQ1RFRCk7XG4gICAgfVxuICAgIGZ1bmN0aW9uIGluaXREaXJlY3Rpb24oZGlyKSB7XG4gICAgICAgIHVwcGVyID0gdXBwZXJGYWN0b3J5KGRpcik7XG4gICAgICAgIGxvd2VyID0gbG93ZXJGYWN0b3J5KGRpcik7XG4gICAgICAgIGNvbXBhcmUgPSAoZGlyID09PSBcIm5leHRcIiA/IHNpbXBsZUNvbXBhcmUgOiBzaW1wbGVDb21wYXJlUmV2ZXJzZSk7XG4gICAgICAgIHZhciBuZWVkbGVCb3VuZHMgPSBuZWVkbGVzLm1hcChmdW5jdGlvbiAobmVlZGxlKSB7XG4gICAgICAgICAgICByZXR1cm4geyBsb3dlcjogbG93ZXIobmVlZGxlKSwgdXBwZXI6IHVwcGVyKG5lZWRsZSkgfTtcbiAgICAgICAgfSkuc29ydChmdW5jdGlvbiAoYSwgYikge1xuICAgICAgICAgICAgcmV0dXJuIGNvbXBhcmUoYS5sb3dlciwgYi5sb3dlcik7XG4gICAgICAgIH0pO1xuICAgICAgICB1cHBlck5lZWRsZXMgPSBuZWVkbGVCb3VuZHMubWFwKGZ1bmN0aW9uIChuYikgeyByZXR1cm4gbmIudXBwZXI7IH0pO1xuICAgICAgICBsb3dlck5lZWRsZXMgPSBuZWVkbGVCb3VuZHMubWFwKGZ1bmN0aW9uIChuYikgeyByZXR1cm4gbmIubG93ZXI7IH0pO1xuICAgICAgICBkaXJlY3Rpb24gPSBkaXI7XG4gICAgICAgIG5leHRLZXlTdWZmaXggPSAoZGlyID09PSBcIm5leHRcIiA/IFwiXCIgOiBzdWZmaXgpO1xuICAgIH1cbiAgICBpbml0RGlyZWN0aW9uKFwibmV4dFwiKTtcbiAgICB2YXIgYyA9IG5ldyB3aGVyZUNsYXVzZS5Db2xsZWN0aW9uKHdoZXJlQ2xhdXNlLCAoKSA9PiBjcmVhdGVSYW5nZSh1cHBlck5lZWRsZXNbMF0sIGxvd2VyTmVlZGxlc1tuZWVkbGVzTGVuIC0gMV0gKyBzdWZmaXgpKTtcbiAgICBjLl9vbmRpcmVjdGlvbmNoYW5nZSA9IGZ1bmN0aW9uIChkaXJlY3Rpb24pIHtcbiAgICAgICAgaW5pdERpcmVjdGlvbihkaXJlY3Rpb24pO1xuICAgIH07XG4gICAgdmFyIGZpcnN0UG9zc2libGVOZWVkbGUgPSAwO1xuICAgIGMuX2FkZEFsZ29yaXRobShmdW5jdGlvbiAoY3Vyc29yLCBhZHZhbmNlLCByZXNvbHZlKSB7XG4gICAgICAgIHZhciBrZXkgPSBjdXJzb3Iua2V5O1xuICAgICAgICBpZiAodHlwZW9mIGtleSAhPT0gJ3N0cmluZycpXG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIHZhciBsb3dlcktleSA9IGxvd2VyKGtleSk7XG4gICAgICAgIGlmIChtYXRjaChsb3dlcktleSwgbG93ZXJOZWVkbGVzLCBmaXJzdFBvc3NpYmxlTmVlZGxlKSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB2YXIgbG93ZXN0UG9zc2libGVDYXNpbmcgPSBudWxsO1xuICAgICAgICAgICAgZm9yICh2YXIgaSA9IGZpcnN0UG9zc2libGVOZWVkbGU7IGkgPCBuZWVkbGVzTGVuOyArK2kpIHtcbiAgICAgICAgICAgICAgICB2YXIgY2FzaW5nID0gbmV4dENhc2luZyhrZXksIGxvd2VyS2V5LCB1cHBlck5lZWRsZXNbaV0sIGxvd2VyTmVlZGxlc1tpXSwgY29tcGFyZSwgZGlyZWN0aW9uKTtcbiAgICAgICAgICAgICAgICBpZiAoY2FzaW5nID09PSBudWxsICYmIGxvd2VzdFBvc3NpYmxlQ2FzaW5nID09PSBudWxsKVxuICAgICAgICAgICAgICAgICAgICBmaXJzdFBvc3NpYmxlTmVlZGxlID0gaSArIDE7XG4gICAgICAgICAgICAgICAgZWxzZSBpZiAobG93ZXN0UG9zc2libGVDYXNpbmcgPT09IG51bGwgfHwgY29tcGFyZShsb3dlc3RQb3NzaWJsZUNhc2luZywgY2FzaW5nKSA+IDApIHtcbiAgICAgICAgICAgICAgICAgICAgbG93ZXN0UG9zc2libGVDYXNpbmcgPSBjYXNpbmc7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGxvd2VzdFBvc3NpYmxlQ2FzaW5nICE9PSBudWxsKSB7XG4gICAgICAgICAgICAgICAgYWR2YW5jZShmdW5jdGlvbiAoKSB7IGN1cnNvci5jb250aW51ZShsb3dlc3RQb3NzaWJsZUNhc2luZyArIG5leHRLZXlTdWZmaXgpOyB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgIGFkdmFuY2UocmVzb2x2ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gYztcbn1cbmZ1bmN0aW9uIGNyZWF0ZVJhbmdlKGxvd2VyLCB1cHBlciwgbG93ZXJPcGVuLCB1cHBlck9wZW4pIHtcbiAgICByZXR1cm4ge1xuICAgICAgICB0eXBlOiAyICxcbiAgICAgICAgbG93ZXIsXG4gICAgICAgIHVwcGVyLFxuICAgICAgICBsb3dlck9wZW4sXG4gICAgICAgIHVwcGVyT3BlblxuICAgIH07XG59XG5mdW5jdGlvbiByYW5nZUVxdWFsKHZhbHVlKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgdHlwZTogMSAsXG4gICAgICAgIGxvd2VyOiB2YWx1ZSxcbiAgICAgICAgdXBwZXI6IHZhbHVlXG4gICAgfTtcbn1cblxuY2xhc3MgV2hlcmVDbGF1c2Uge1xuICAgIGdldCBDb2xsZWN0aW9uKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fY3R4LnRhYmxlLmRiLkNvbGxlY3Rpb247XG4gICAgfVxuICAgIGJldHdlZW4obG93ZXIsIHVwcGVyLCBpbmNsdWRlTG93ZXIsIGluY2x1ZGVVcHBlcikge1xuICAgICAgICBpbmNsdWRlTG93ZXIgPSBpbmNsdWRlTG93ZXIgIT09IGZhbHNlO1xuICAgICAgICBpbmNsdWRlVXBwZXIgPSBpbmNsdWRlVXBwZXIgPT09IHRydWU7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBpZiAoKHRoaXMuX2NtcChsb3dlciwgdXBwZXIpID4gMCkgfHxcbiAgICAgICAgICAgICAgICAodGhpcy5fY21wKGxvd2VyLCB1cHBlcikgPT09IDAgJiYgKGluY2x1ZGVMb3dlciB8fCBpbmNsdWRlVXBwZXIpICYmICEoaW5jbHVkZUxvd2VyICYmIGluY2x1ZGVVcHBlcikpKVxuICAgICAgICAgICAgICAgIHJldHVybiBlbXB0eUNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgICAgICByZXR1cm4gbmV3IHRoaXMuQ29sbGVjdGlvbih0aGlzLCAoKSA9PiBjcmVhdGVSYW5nZShsb3dlciwgdXBwZXIsICFpbmNsdWRlTG93ZXIsICFpbmNsdWRlVXBwZXIpKTtcbiAgICAgICAgfVxuICAgICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgSU5WQUxJRF9LRVlfQVJHVU1FTlQpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGVxdWFscyh2YWx1ZSkge1xuICAgICAgICBpZiAodmFsdWUgPT0gbnVsbClcbiAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgcmV0dXJuIG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgKCkgPT4gcmFuZ2VFcXVhbCh2YWx1ZSkpO1xuICAgIH1cbiAgICBhYm92ZSh2YWx1ZSkge1xuICAgICAgICBpZiAodmFsdWUgPT0gbnVsbClcbiAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgcmV0dXJuIG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgKCkgPT4gY3JlYXRlUmFuZ2UodmFsdWUsIHVuZGVmaW5lZCwgdHJ1ZSkpO1xuICAgIH1cbiAgICBhYm92ZU9yRXF1YWwodmFsdWUpIHtcbiAgICAgICAgaWYgKHZhbHVlID09IG51bGwpXG4gICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBJTlZBTElEX0tFWV9BUkdVTUVOVCk7XG4gICAgICAgIHJldHVybiBuZXcgdGhpcy5Db2xsZWN0aW9uKHRoaXMsICgpID0+IGNyZWF0ZVJhbmdlKHZhbHVlLCB1bmRlZmluZWQsIGZhbHNlKSk7XG4gICAgfVxuICAgIGJlbG93KHZhbHVlKSB7XG4gICAgICAgIGlmICh2YWx1ZSA9PSBudWxsKVxuICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgSU5WQUxJRF9LRVlfQVJHVU1FTlQpO1xuICAgICAgICByZXR1cm4gbmV3IHRoaXMuQ29sbGVjdGlvbih0aGlzLCAoKSA9PiBjcmVhdGVSYW5nZSh1bmRlZmluZWQsIHZhbHVlLCBmYWxzZSwgdHJ1ZSkpO1xuICAgIH1cbiAgICBiZWxvd09yRXF1YWwodmFsdWUpIHtcbiAgICAgICAgaWYgKHZhbHVlID09IG51bGwpXG4gICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBJTlZBTElEX0tFWV9BUkdVTUVOVCk7XG4gICAgICAgIHJldHVybiBuZXcgdGhpcy5Db2xsZWN0aW9uKHRoaXMsICgpID0+IGNyZWF0ZVJhbmdlKHVuZGVmaW5lZCwgdmFsdWUpKTtcbiAgICB9XG4gICAgc3RhcnRzV2l0aChzdHIpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKVxuICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgU1RSSU5HX0VYUEVDVEVEKTtcbiAgICAgICAgcmV0dXJuIHRoaXMuYmV0d2VlbihzdHIsIHN0ciArIG1heFN0cmluZywgdHJ1ZSwgdHJ1ZSk7XG4gICAgfVxuICAgIHN0YXJ0c1dpdGhJZ25vcmVDYXNlKHN0cikge1xuICAgICAgICBpZiAoc3RyID09PSBcIlwiKVxuICAgICAgICAgICAgcmV0dXJuIHRoaXMuc3RhcnRzV2l0aChzdHIpO1xuICAgICAgICByZXR1cm4gYWRkSWdub3JlQ2FzZUFsZ29yaXRobSh0aGlzLCAoeCwgYSkgPT4geC5pbmRleE9mKGFbMF0pID09PSAwLCBbc3RyXSwgbWF4U3RyaW5nKTtcbiAgICB9XG4gICAgZXF1YWxzSWdub3JlQ2FzZShzdHIpIHtcbiAgICAgICAgcmV0dXJuIGFkZElnbm9yZUNhc2VBbGdvcml0aG0odGhpcywgKHgsIGEpID0+IHggPT09IGFbMF0sIFtzdHJdLCBcIlwiKTtcbiAgICB9XG4gICAgYW55T2ZJZ25vcmVDYXNlKCkge1xuICAgICAgICB2YXIgc2V0ID0gZ2V0QXJyYXlPZi5hcHBseShOT19DSEFSX0FSUkFZLCBhcmd1bWVudHMpO1xuICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgIHJldHVybiBlbXB0eUNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgIHJldHVybiBhZGRJZ25vcmVDYXNlQWxnb3JpdGhtKHRoaXMsICh4LCBhKSA9PiBhLmluZGV4T2YoeCkgIT09IC0xLCBzZXQsIFwiXCIpO1xuICAgIH1cbiAgICBzdGFydHNXaXRoQW55T2ZJZ25vcmVDYXNlKCkge1xuICAgICAgICB2YXIgc2V0ID0gZ2V0QXJyYXlPZi5hcHBseShOT19DSEFSX0FSUkFZLCBhcmd1bWVudHMpO1xuICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgIHJldHVybiBlbXB0eUNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgIHJldHVybiBhZGRJZ25vcmVDYXNlQWxnb3JpdGhtKHRoaXMsICh4LCBhKSA9PiBhLnNvbWUobiA9PiB4LmluZGV4T2YobikgPT09IDApLCBzZXQsIG1heFN0cmluZyk7XG4gICAgfVxuICAgIGFueU9mKCkge1xuICAgICAgICBjb25zdCBzZXQgPSBnZXRBcnJheU9mLmFwcGx5KE5PX0NIQVJfQVJSQVksIGFyZ3VtZW50cyk7XG4gICAgICAgIGxldCBjb21wYXJlID0gdGhpcy5fY21wO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgc2V0LnNvcnQoY29tcGFyZSk7XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIHJldHVybiBmYWlsKHRoaXMsIElOVkFMSURfS0VZX0FSR1VNRU5UKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgIHJldHVybiBlbXB0eUNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgIGNvbnN0IGMgPSBuZXcgdGhpcy5Db2xsZWN0aW9uKHRoaXMsICgpID0+IGNyZWF0ZVJhbmdlKHNldFswXSwgc2V0W3NldC5sZW5ndGggLSAxXSkpO1xuICAgICAgICBjLl9vbmRpcmVjdGlvbmNoYW5nZSA9IGRpcmVjdGlvbiA9PiB7XG4gICAgICAgICAgICBjb21wYXJlID0gKGRpcmVjdGlvbiA9PT0gXCJuZXh0XCIgP1xuICAgICAgICAgICAgICAgIHRoaXMuX2FzY2VuZGluZyA6XG4gICAgICAgICAgICAgICAgdGhpcy5fZGVzY2VuZGluZyk7XG4gICAgICAgICAgICBzZXQuc29ydChjb21wYXJlKTtcbiAgICAgICAgfTtcbiAgICAgICAgbGV0IGkgPSAwO1xuICAgICAgICBjLl9hZGRBbGdvcml0aG0oKGN1cnNvciwgYWR2YW5jZSwgcmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgY29uc3Qga2V5ID0gY3Vyc29yLmtleTtcbiAgICAgICAgICAgIHdoaWxlIChjb21wYXJlKGtleSwgc2V0W2ldKSA+IDApIHtcbiAgICAgICAgICAgICAgICArK2k7XG4gICAgICAgICAgICAgICAgaWYgKGkgPT09IHNldC5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgICAgICAgYWR2YW5jZShyZXNvbHZlKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjb21wYXJlKGtleSwgc2V0W2ldKSA9PT0gMCkge1xuICAgICAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgYWR2YW5jZSgoKSA9PiB7IGN1cnNvci5jb250aW51ZShzZXRbaV0pOyB9KTtcbiAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gYztcbiAgICB9XG4gICAgbm90RXF1YWwodmFsdWUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuaW5BbnlSYW5nZShbW21pbktleSwgdmFsdWVdLCBbdmFsdWUsIHRoaXMuZGIuX21heEtleV1dLCB7IGluY2x1ZGVMb3dlcnM6IGZhbHNlLCBpbmNsdWRlVXBwZXJzOiBmYWxzZSB9KTtcbiAgICB9XG4gICAgbm9uZU9mKCkge1xuICAgICAgICBjb25zdCBzZXQgPSBnZXRBcnJheU9mLmFwcGx5KE5PX0NIQVJfQVJSQVksIGFyZ3VtZW50cyk7XG4gICAgICAgIGlmIChzZXQubGVuZ3RoID09PSAwKVxuICAgICAgICAgICAgcmV0dXJuIG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzZXQuc29ydCh0aGlzLl9hc2NlbmRpbmcpO1xuICAgICAgICB9XG4gICAgICAgIGNhdGNoIChlKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBJTlZBTElEX0tFWV9BUkdVTUVOVCk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgcmFuZ2VzID0gc2V0LnJlZHVjZSgocmVzLCB2YWwpID0+IHJlcyA/XG4gICAgICAgICAgICByZXMuY29uY2F0KFtbcmVzW3Jlcy5sZW5ndGggLSAxXVsxXSwgdmFsXV0pIDpcbiAgICAgICAgICAgIFtbbWluS2V5LCB2YWxdXSwgbnVsbCk7XG4gICAgICAgIHJhbmdlcy5wdXNoKFtzZXRbc2V0Lmxlbmd0aCAtIDFdLCB0aGlzLmRiLl9tYXhLZXldKTtcbiAgICAgICAgcmV0dXJuIHRoaXMuaW5BbnlSYW5nZShyYW5nZXMsIHsgaW5jbHVkZUxvd2VyczogZmFsc2UsIGluY2x1ZGVVcHBlcnM6IGZhbHNlIH0pO1xuICAgIH1cbiAgICBpbkFueVJhbmdlKHJhbmdlcywgb3B0aW9ucykge1xuICAgICAgICBjb25zdCBjbXAgPSB0aGlzLl9jbXAsIGFzY2VuZGluZyA9IHRoaXMuX2FzY2VuZGluZywgZGVzY2VuZGluZyA9IHRoaXMuX2Rlc2NlbmRpbmcsIG1pbiA9IHRoaXMuX21pbiwgbWF4ID0gdGhpcy5fbWF4O1xuICAgICAgICBpZiAocmFuZ2VzLmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgIHJldHVybiBlbXB0eUNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgIGlmICghcmFuZ2VzLmV2ZXJ5KHJhbmdlID0+IHJhbmdlWzBdICE9PSB1bmRlZmluZWQgJiZcbiAgICAgICAgICAgIHJhbmdlWzFdICE9PSB1bmRlZmluZWQgJiZcbiAgICAgICAgICAgIGFzY2VuZGluZyhyYW5nZVswXSwgcmFuZ2VbMV0pIDw9IDApKSB7XG4gICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBcIkZpcnN0IGFyZ3VtZW50IHRvIGluQW55UmFuZ2UoKSBtdXN0IGJlIGFuIEFycmF5IG9mIHR3by12YWx1ZSBBcnJheXMgW2xvd2VyLHVwcGVyXSB3aGVyZSB1cHBlciBtdXN0IG5vdCBiZSBsb3dlciB0aGFuIGxvd2VyXCIsIGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBpbmNsdWRlTG93ZXJzID0gIW9wdGlvbnMgfHwgb3B0aW9ucy5pbmNsdWRlTG93ZXJzICE9PSBmYWxzZTtcbiAgICAgICAgY29uc3QgaW5jbHVkZVVwcGVycyA9IG9wdGlvbnMgJiYgb3B0aW9ucy5pbmNsdWRlVXBwZXJzID09PSB0cnVlO1xuICAgICAgICBmdW5jdGlvbiBhZGRSYW5nZShyYW5nZXMsIG5ld1JhbmdlKSB7XG4gICAgICAgICAgICBsZXQgaSA9IDAsIGwgPSByYW5nZXMubGVuZ3RoO1xuICAgICAgICAgICAgZm9yICg7IGkgPCBsOyArK2kpIHtcbiAgICAgICAgICAgICAgICBjb25zdCByYW5nZSA9IHJhbmdlc1tpXTtcbiAgICAgICAgICAgICAgICBpZiAoY21wKG5ld1JhbmdlWzBdLCByYW5nZVsxXSkgPCAwICYmIGNtcChuZXdSYW5nZVsxXSwgcmFuZ2VbMF0pID4gMCkge1xuICAgICAgICAgICAgICAgICAgICByYW5nZVswXSA9IG1pbihyYW5nZVswXSwgbmV3UmFuZ2VbMF0pO1xuICAgICAgICAgICAgICAgICAgICByYW5nZVsxXSA9IG1heChyYW5nZVsxXSwgbmV3UmFuZ2VbMV0pO1xuICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoaSA9PT0gbClcbiAgICAgICAgICAgICAgICByYW5nZXMucHVzaChuZXdSYW5nZSk7XG4gICAgICAgICAgICByZXR1cm4gcmFuZ2VzO1xuICAgICAgICB9XG4gICAgICAgIGxldCBzb3J0RGlyZWN0aW9uID0gYXNjZW5kaW5nO1xuICAgICAgICBmdW5jdGlvbiByYW5nZVNvcnRlcihhLCBiKSB7IHJldHVybiBzb3J0RGlyZWN0aW9uKGFbMF0sIGJbMF0pOyB9XG4gICAgICAgIGxldCBzZXQ7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzZXQgPSByYW5nZXMucmVkdWNlKGFkZFJhbmdlLCBbXSk7XG4gICAgICAgICAgICBzZXQuc29ydChyYW5nZVNvcnRlcik7XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGV4KSB7XG4gICAgICAgICAgICByZXR1cm4gZmFpbCh0aGlzLCBJTlZBTElEX0tFWV9BUkdVTUVOVCk7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHJhbmdlUG9zID0gMDtcbiAgICAgICAgY29uc3Qga2V5SXNCZXlvbmRDdXJyZW50RW50cnkgPSBpbmNsdWRlVXBwZXJzID9cbiAgICAgICAgICAgIGtleSA9PiBhc2NlbmRpbmcoa2V5LCBzZXRbcmFuZ2VQb3NdWzFdKSA+IDAgOlxuICAgICAgICAgICAga2V5ID0+IGFzY2VuZGluZyhrZXksIHNldFtyYW5nZVBvc11bMV0pID49IDA7XG4gICAgICAgIGNvbnN0IGtleUlzQmVmb3JlQ3VycmVudEVudHJ5ID0gaW5jbHVkZUxvd2VycyA/XG4gICAgICAgICAgICBrZXkgPT4gZGVzY2VuZGluZyhrZXksIHNldFtyYW5nZVBvc11bMF0pID4gMCA6XG4gICAgICAgICAgICBrZXkgPT4gZGVzY2VuZGluZyhrZXksIHNldFtyYW5nZVBvc11bMF0pID49IDA7XG4gICAgICAgIGZ1bmN0aW9uIGtleVdpdGhpbkN1cnJlbnRSYW5nZShrZXkpIHtcbiAgICAgICAgICAgIHJldHVybiAha2V5SXNCZXlvbmRDdXJyZW50RW50cnkoa2V5KSAmJiAha2V5SXNCZWZvcmVDdXJyZW50RW50cnkoa2V5KTtcbiAgICAgICAgfVxuICAgICAgICBsZXQgY2hlY2tLZXkgPSBrZXlJc0JleW9uZEN1cnJlbnRFbnRyeTtcbiAgICAgICAgY29uc3QgYyA9IG5ldyB0aGlzLkNvbGxlY3Rpb24odGhpcywgKCkgPT4gY3JlYXRlUmFuZ2Uoc2V0WzBdWzBdLCBzZXRbc2V0Lmxlbmd0aCAtIDFdWzFdLCAhaW5jbHVkZUxvd2VycywgIWluY2x1ZGVVcHBlcnMpKTtcbiAgICAgICAgYy5fb25kaXJlY3Rpb25jaGFuZ2UgPSBkaXJlY3Rpb24gPT4ge1xuICAgICAgICAgICAgaWYgKGRpcmVjdGlvbiA9PT0gXCJuZXh0XCIpIHtcbiAgICAgICAgICAgICAgICBjaGVja0tleSA9IGtleUlzQmV5b25kQ3VycmVudEVudHJ5O1xuICAgICAgICAgICAgICAgIHNvcnREaXJlY3Rpb24gPSBhc2NlbmRpbmc7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBjaGVja0tleSA9IGtleUlzQmVmb3JlQ3VycmVudEVudHJ5O1xuICAgICAgICAgICAgICAgIHNvcnREaXJlY3Rpb24gPSBkZXNjZW5kaW5nO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgc2V0LnNvcnQocmFuZ2VTb3J0ZXIpO1xuICAgICAgICB9O1xuICAgICAgICBjLl9hZGRBbGdvcml0aG0oKGN1cnNvciwgYWR2YW5jZSwgcmVzb2x2ZSkgPT4ge1xuICAgICAgICAgICAgdmFyIGtleSA9IGN1cnNvci5rZXk7XG4gICAgICAgICAgICB3aGlsZSAoY2hlY2tLZXkoa2V5KSkge1xuICAgICAgICAgICAgICAgICsrcmFuZ2VQb3M7XG4gICAgICAgICAgICAgICAgaWYgKHJhbmdlUG9zID09PSBzZXQubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgIGFkdmFuY2UocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoa2V5V2l0aGluQ3VycmVudFJhbmdlKGtleSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2UgaWYgKHRoaXMuX2NtcChrZXksIHNldFtyYW5nZVBvc11bMV0pID09PSAwIHx8IHRoaXMuX2NtcChrZXksIHNldFtyYW5nZVBvc11bMF0pID09PSAwKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgYWR2YW5jZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChzb3J0RGlyZWN0aW9uID09PSBhc2NlbmRpbmcpXG4gICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IuY29udGludWUoc2V0W3JhbmdlUG9zXVswXSk7XG4gICAgICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZShzZXRbcmFuZ2VQb3NdWzFdKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gYztcbiAgICB9XG4gICAgc3RhcnRzV2l0aEFueU9mKCkge1xuICAgICAgICBjb25zdCBzZXQgPSBnZXRBcnJheU9mLmFwcGx5KE5PX0NIQVJfQVJSQVksIGFyZ3VtZW50cyk7XG4gICAgICAgIGlmICghc2V0LmV2ZXJ5KHMgPT4gdHlwZW9mIHMgPT09ICdzdHJpbmcnKSkge1xuICAgICAgICAgICAgcmV0dXJuIGZhaWwodGhpcywgXCJzdGFydHNXaXRoQW55T2YoKSBvbmx5IHdvcmtzIHdpdGggc3RyaW5nc1wiKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoc2V0Lmxlbmd0aCA9PT0gMClcbiAgICAgICAgICAgIHJldHVybiBlbXB0eUNvbGxlY3Rpb24odGhpcyk7XG4gICAgICAgIHJldHVybiB0aGlzLmluQW55UmFuZ2Uoc2V0Lm1hcCgoc3RyKSA9PiBbc3RyLCBzdHIgKyBtYXhTdHJpbmddKSk7XG4gICAgfVxufVxuXG5mdW5jdGlvbiBjcmVhdGVXaGVyZUNsYXVzZUNvbnN0cnVjdG9yKGRiKSB7XG4gICAgcmV0dXJuIG1ha2VDbGFzc0NvbnN0cnVjdG9yKFdoZXJlQ2xhdXNlLnByb3RvdHlwZSwgZnVuY3Rpb24gV2hlcmVDbGF1c2UodGFibGUsIGluZGV4LCBvckNvbGxlY3Rpb24pIHtcbiAgICAgICAgdGhpcy5kYiA9IGRiO1xuICAgICAgICB0aGlzLl9jdHggPSB7XG4gICAgICAgICAgICB0YWJsZTogdGFibGUsXG4gICAgICAgICAgICBpbmRleDogaW5kZXggPT09IFwiOmlkXCIgPyBudWxsIDogaW5kZXgsXG4gICAgICAgICAgICBvcjogb3JDb2xsZWN0aW9uXG4gICAgICAgIH07XG4gICAgICAgIGNvbnN0IGluZGV4ZWREQiA9IGRiLl9kZXBzLmluZGV4ZWREQjtcbiAgICAgICAgaWYgKCFpbmRleGVkREIpXG4gICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5NaXNzaW5nQVBJKCk7XG4gICAgICAgIHRoaXMuX2NtcCA9IHRoaXMuX2FzY2VuZGluZyA9IGluZGV4ZWREQi5jbXAuYmluZChpbmRleGVkREIpO1xuICAgICAgICB0aGlzLl9kZXNjZW5kaW5nID0gKGEsIGIpID0+IGluZGV4ZWREQi5jbXAoYiwgYSk7XG4gICAgICAgIHRoaXMuX21heCA9IChhLCBiKSA9PiBpbmRleGVkREIuY21wKGEsIGIpID4gMCA/IGEgOiBiO1xuICAgICAgICB0aGlzLl9taW4gPSAoYSwgYikgPT4gaW5kZXhlZERCLmNtcChhLCBiKSA8IDAgPyBhIDogYjtcbiAgICAgICAgdGhpcy5fSURCS2V5UmFuZ2UgPSBkYi5fZGVwcy5JREJLZXlSYW5nZTtcbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCkge1xuICAgIHJldHVybiB3cmFwKGZ1bmN0aW9uIChldmVudCkge1xuICAgICAgICBwcmV2ZW50RGVmYXVsdChldmVudCk7XG4gICAgICAgIHJlamVjdChldmVudC50YXJnZXQuZXJyb3IpO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfSk7XG59XG5mdW5jdGlvbiBwcmV2ZW50RGVmYXVsdChldmVudCkge1xuICAgIGlmIChldmVudC5zdG9wUHJvcGFnYXRpb24pXG4gICAgICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIGlmIChldmVudC5wcmV2ZW50RGVmYXVsdClcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbn1cblxuY29uc3QgREVYSUVfU1RPUkFHRV9NVVRBVEVEX0VWRU5UX05BTUUgPSAnc3RvcmFnZW11dGF0ZWQnO1xuY29uc3QgU1RPUkFHRV9NVVRBVEVEX0RPTV9FVkVOVF9OQU1FID0gJ3gtc3RvcmFnZW11dGF0ZWQtMSc7XG5jb25zdCBnbG9iYWxFdmVudHMgPSBFdmVudHMobnVsbCwgREVYSUVfU1RPUkFHRV9NVVRBVEVEX0VWRU5UX05BTUUpO1xuXG5jbGFzcyBUcmFuc2FjdGlvbiB7XG4gICAgX2xvY2soKSB7XG4gICAgICAgIGFzc2VydCghUFNELmdsb2JhbCk7XG4gICAgICAgICsrdGhpcy5fcmVjdWxvY2s7XG4gICAgICAgIGlmICh0aGlzLl9yZWN1bG9jayA9PT0gMSAmJiAhUFNELmdsb2JhbClcbiAgICAgICAgICAgIFBTRC5sb2NrT3duZXJGb3IgPSB0aGlzO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgX3VubG9jaygpIHtcbiAgICAgICAgYXNzZXJ0KCFQU0QuZ2xvYmFsKTtcbiAgICAgICAgaWYgKC0tdGhpcy5fcmVjdWxvY2sgPT09IDApIHtcbiAgICAgICAgICAgIGlmICghUFNELmdsb2JhbClcbiAgICAgICAgICAgICAgICBQU0QubG9ja093bmVyRm9yID0gbnVsbDtcbiAgICAgICAgICAgIHdoaWxlICh0aGlzLl9ibG9ja2VkRnVuY3MubGVuZ3RoID4gMCAmJiAhdGhpcy5fbG9ja2VkKCkpIHtcbiAgICAgICAgICAgICAgICB2YXIgZm5BbmRQU0QgPSB0aGlzLl9ibG9ja2VkRnVuY3Muc2hpZnQoKTtcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICB1c2VQU0QoZm5BbmRQU0RbMV0sIGZuQW5kUFNEWzBdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgY2F0Y2ggKGUpIHsgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICBfbG9ja2VkKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fcmVjdWxvY2sgJiYgUFNELmxvY2tPd25lckZvciAhPT0gdGhpcztcbiAgICB9XG4gICAgY3JlYXRlKGlkYnRyYW5zKSB7XG4gICAgICAgIGlmICghdGhpcy5tb2RlKVxuICAgICAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgICAgIGNvbnN0IGlkYmRiID0gdGhpcy5kYi5pZGJkYjtcbiAgICAgICAgY29uc3QgZGJPcGVuRXJyb3IgPSB0aGlzLmRiLl9zdGF0ZS5kYk9wZW5FcnJvcjtcbiAgICAgICAgYXNzZXJ0KCF0aGlzLmlkYnRyYW5zKTtcbiAgICAgICAgaWYgKCFpZGJ0cmFucyAmJiAhaWRiZGIpIHtcbiAgICAgICAgICAgIHN3aXRjaCAoZGJPcGVuRXJyb3IgJiYgZGJPcGVuRXJyb3IubmFtZSkge1xuICAgICAgICAgICAgICAgIGNhc2UgXCJEYXRhYmFzZUNsb3NlZEVycm9yXCI6XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkRhdGFiYXNlQ2xvc2VkKGRiT3BlbkVycm9yKTtcbiAgICAgICAgICAgICAgICBjYXNlIFwiTWlzc2luZ0FQSUVycm9yXCI6XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk1pc3NpbmdBUEkoZGJPcGVuRXJyb3IubWVzc2FnZSwgZGJPcGVuRXJyb3IpO1xuICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk9wZW5GYWlsZWQoZGJPcGVuRXJyb3IpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGlmICghdGhpcy5hY3RpdmUpXG4gICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5UcmFuc2FjdGlvbkluYWN0aXZlKCk7XG4gICAgICAgIGFzc2VydCh0aGlzLl9jb21wbGV0aW9uLl9zdGF0ZSA9PT0gbnVsbCk7XG4gICAgICAgIGlkYnRyYW5zID0gdGhpcy5pZGJ0cmFucyA9IGlkYnRyYW5zIHx8XG4gICAgICAgICAgICAodGhpcy5kYi5jb3JlXG4gICAgICAgICAgICAgICAgPyB0aGlzLmRiLmNvcmUudHJhbnNhY3Rpb24odGhpcy5zdG9yZU5hbWVzLCB0aGlzLm1vZGUsIHsgZHVyYWJpbGl0eTogdGhpcy5jaHJvbWVUcmFuc2FjdGlvbkR1cmFiaWxpdHkgfSlcbiAgICAgICAgICAgICAgICA6IGlkYmRiLnRyYW5zYWN0aW9uKHRoaXMuc3RvcmVOYW1lcywgdGhpcy5tb2RlLCB7IGR1cmFiaWxpdHk6IHRoaXMuY2hyb21lVHJhbnNhY3Rpb25EdXJhYmlsaXR5IH0pKTtcbiAgICAgICAgaWRidHJhbnMub25lcnJvciA9IHdyYXAoZXYgPT4ge1xuICAgICAgICAgICAgcHJldmVudERlZmF1bHQoZXYpO1xuICAgICAgICAgICAgdGhpcy5fcmVqZWN0KGlkYnRyYW5zLmVycm9yKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGlkYnRyYW5zLm9uYWJvcnQgPSB3cmFwKGV2ID0+IHtcbiAgICAgICAgICAgIHByZXZlbnREZWZhdWx0KGV2KTtcbiAgICAgICAgICAgIHRoaXMuYWN0aXZlICYmIHRoaXMuX3JlamVjdChuZXcgZXhjZXB0aW9ucy5BYm9ydChpZGJ0cmFucy5lcnJvcikpO1xuICAgICAgICAgICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMub24oXCJhYm9ydFwiKS5maXJlKGV2KTtcbiAgICAgICAgfSk7XG4gICAgICAgIGlkYnRyYW5zLm9uY29tcGxldGUgPSB3cmFwKCgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLl9yZXNvbHZlKCk7XG4gICAgICAgICAgICBpZiAoJ211dGF0ZWRQYXJ0cycgaW4gaWRidHJhbnMpIHtcbiAgICAgICAgICAgICAgICBnbG9iYWxFdmVudHMuc3RvcmFnZW11dGF0ZWQuZmlyZShpZGJ0cmFuc1tcIm11dGF0ZWRQYXJ0c1wiXSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgX3Byb21pc2UobW9kZSwgZm4sIGJXcml0ZUxvY2spIHtcbiAgICAgICAgaWYgKG1vZGUgPT09ICdyZWFkd3JpdGUnICYmIHRoaXMubW9kZSAhPT0gJ3JlYWR3cml0ZScpXG4gICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKG5ldyBleGNlcHRpb25zLlJlYWRPbmx5KFwiVHJhbnNhY3Rpb24gaXMgcmVhZG9ubHlcIikpO1xuICAgICAgICBpZiAoIXRoaXMuYWN0aXZlKVxuICAgICAgICAgICAgcmV0dXJuIHJlamVjdGlvbihuZXcgZXhjZXB0aW9ucy5UcmFuc2FjdGlvbkluYWN0aXZlKCkpO1xuICAgICAgICBpZiAodGhpcy5fbG9ja2VkKCkpIHtcbiAgICAgICAgICAgIHJldHVybiBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLl9ibG9ja2VkRnVuY3MucHVzaChbKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgdGhpcy5fcHJvbWlzZShtb2RlLCBmbiwgYldyaXRlTG9jaykudGhlbihyZXNvbHZlLCByZWplY3QpO1xuICAgICAgICAgICAgICAgICAgICB9LCBQU0RdKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKGJXcml0ZUxvY2spIHtcbiAgICAgICAgICAgIHJldHVybiBuZXdTY29wZSgoKSA9PiB7XG4gICAgICAgICAgICAgICAgdmFyIHAgPSBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5fbG9jaygpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBydiA9IGZuKHJlc29sdmUsIHJlamVjdCwgdGhpcyk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChydiAmJiBydi50aGVuKVxuICAgICAgICAgICAgICAgICAgICAgICAgcnYudGhlbihyZXNvbHZlLCByZWplY3QpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHAuZmluYWxseSgoKSA9PiB0aGlzLl91bmxvY2soKSk7XG4gICAgICAgICAgICAgICAgcC5fbGliID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICByZXR1cm4gcDtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgdmFyIHAgPSBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgICAgICAgICB2YXIgcnYgPSBmbihyZXNvbHZlLCByZWplY3QsIHRoaXMpO1xuICAgICAgICAgICAgICAgIGlmIChydiAmJiBydi50aGVuKVxuICAgICAgICAgICAgICAgICAgICBydi50aGVuKHJlc29sdmUsIHJlamVjdCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHAuX2xpYiA9IHRydWU7XG4gICAgICAgICAgICByZXR1cm4gcDtcbiAgICAgICAgfVxuICAgIH1cbiAgICBfcm9vdCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucGFyZW50ID8gdGhpcy5wYXJlbnQuX3Jvb3QoKSA6IHRoaXM7XG4gICAgfVxuICAgIHdhaXRGb3IocHJvbWlzZUxpa2UpIHtcbiAgICAgICAgdmFyIHJvb3QgPSB0aGlzLl9yb290KCk7XG4gICAgICAgIGNvbnN0IHByb21pc2UgPSBEZXhpZVByb21pc2UucmVzb2x2ZShwcm9taXNlTGlrZSk7XG4gICAgICAgIGlmIChyb290Ll93YWl0aW5nRm9yKSB7XG4gICAgICAgICAgICByb290Ll93YWl0aW5nRm9yID0gcm9vdC5fd2FpdGluZ0Zvci50aGVuKCgpID0+IHByb21pc2UpO1xuICAgICAgICB9XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgcm9vdC5fd2FpdGluZ0ZvciA9IHByb21pc2U7XG4gICAgICAgICAgICByb290Ll93YWl0aW5nUXVldWUgPSBbXTtcbiAgICAgICAgICAgIHZhciBzdG9yZSA9IHJvb3QuaWRidHJhbnMub2JqZWN0U3RvcmUocm9vdC5zdG9yZU5hbWVzWzBdKTtcbiAgICAgICAgICAgIChmdW5jdGlvbiBzcGluKCkge1xuICAgICAgICAgICAgICAgICsrcm9vdC5fc3BpbkNvdW50O1xuICAgICAgICAgICAgICAgIHdoaWxlIChyb290Ll93YWl0aW5nUXVldWUubGVuZ3RoKVxuICAgICAgICAgICAgICAgICAgICAocm9vdC5fd2FpdGluZ1F1ZXVlLnNoaWZ0KCkpKCk7XG4gICAgICAgICAgICAgICAgaWYgKHJvb3QuX3dhaXRpbmdGb3IpXG4gICAgICAgICAgICAgICAgICAgIHN0b3JlLmdldCgtSW5maW5pdHkpLm9uc3VjY2VzcyA9IHNwaW47XG4gICAgICAgICAgICB9KCkpO1xuICAgICAgICB9XG4gICAgICAgIHZhciBjdXJyZW50V2FpdFByb21pc2UgPSByb290Ll93YWl0aW5nRm9yO1xuICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBwcm9taXNlLnRoZW4ocmVzID0+IHJvb3QuX3dhaXRpbmdRdWV1ZS5wdXNoKHdyYXAocmVzb2x2ZS5iaW5kKG51bGwsIHJlcykpKSwgZXJyID0+IHJvb3QuX3dhaXRpbmdRdWV1ZS5wdXNoKHdyYXAocmVqZWN0LmJpbmQobnVsbCwgZXJyKSkpKS5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAocm9vdC5fd2FpdGluZ0ZvciA9PT0gY3VycmVudFdhaXRQcm9taXNlKSB7XG4gICAgICAgICAgICAgICAgICAgIHJvb3QuX3dhaXRpbmdGb3IgPSBudWxsO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgYWJvcnQoKSB7XG4gICAgICAgIGlmICh0aGlzLmFjdGl2ZSkge1xuICAgICAgICAgICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIGlmICh0aGlzLmlkYnRyYW5zKVxuICAgICAgICAgICAgICAgIHRoaXMuaWRidHJhbnMuYWJvcnQoKTtcbiAgICAgICAgICAgIHRoaXMuX3JlamVjdChuZXcgZXhjZXB0aW9ucy5BYm9ydCgpKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICB0YWJsZSh0YWJsZU5hbWUpIHtcbiAgICAgICAgY29uc3QgbWVtb2l6ZWRUYWJsZXMgPSAodGhpcy5fbWVtb2l6ZWRUYWJsZXMgfHwgKHRoaXMuX21lbW9pemVkVGFibGVzID0ge30pKTtcbiAgICAgICAgaWYgKGhhc093bihtZW1vaXplZFRhYmxlcywgdGFibGVOYW1lKSlcbiAgICAgICAgICAgIHJldHVybiBtZW1vaXplZFRhYmxlc1t0YWJsZU5hbWVdO1xuICAgICAgICBjb25zdCB0YWJsZVNjaGVtYSA9IHRoaXMuc2NoZW1hW3RhYmxlTmFtZV07XG4gICAgICAgIGlmICghdGFibGVTY2hlbWEpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk5vdEZvdW5kKFwiVGFibGUgXCIgKyB0YWJsZU5hbWUgKyBcIiBub3QgcGFydCBvZiB0cmFuc2FjdGlvblwiKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCB0cmFuc2FjdGlvbkJvdW5kVGFibGUgPSBuZXcgdGhpcy5kYi5UYWJsZSh0YWJsZU5hbWUsIHRhYmxlU2NoZW1hLCB0aGlzKTtcbiAgICAgICAgdHJhbnNhY3Rpb25Cb3VuZFRhYmxlLmNvcmUgPSB0aGlzLmRiLmNvcmUudGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgbWVtb2l6ZWRUYWJsZXNbdGFibGVOYW1lXSA9IHRyYW5zYWN0aW9uQm91bmRUYWJsZTtcbiAgICAgICAgcmV0dXJuIHRyYW5zYWN0aW9uQm91bmRUYWJsZTtcbiAgICB9XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVRyYW5zYWN0aW9uQ29uc3RydWN0b3IoZGIpIHtcbiAgICByZXR1cm4gbWFrZUNsYXNzQ29uc3RydWN0b3IoVHJhbnNhY3Rpb24ucHJvdG90eXBlLCBmdW5jdGlvbiBUcmFuc2FjdGlvbihtb2RlLCBzdG9yZU5hbWVzLCBkYnNjaGVtYSwgY2hyb21lVHJhbnNhY3Rpb25EdXJhYmlsaXR5LCBwYXJlbnQpIHtcbiAgICAgICAgdGhpcy5kYiA9IGRiO1xuICAgICAgICB0aGlzLm1vZGUgPSBtb2RlO1xuICAgICAgICB0aGlzLnN0b3JlTmFtZXMgPSBzdG9yZU5hbWVzO1xuICAgICAgICB0aGlzLnNjaGVtYSA9IGRic2NoZW1hO1xuICAgICAgICB0aGlzLmNocm9tZVRyYW5zYWN0aW9uRHVyYWJpbGl0eSA9IGNocm9tZVRyYW5zYWN0aW9uRHVyYWJpbGl0eTtcbiAgICAgICAgdGhpcy5pZGJ0cmFucyA9IG51bGw7XG4gICAgICAgIHRoaXMub24gPSBFdmVudHModGhpcywgXCJjb21wbGV0ZVwiLCBcImVycm9yXCIsIFwiYWJvcnRcIik7XG4gICAgICAgIHRoaXMucGFyZW50ID0gcGFyZW50IHx8IG51bGw7XG4gICAgICAgIHRoaXMuYWN0aXZlID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5fcmVjdWxvY2sgPSAwO1xuICAgICAgICB0aGlzLl9ibG9ja2VkRnVuY3MgPSBbXTtcbiAgICAgICAgdGhpcy5fcmVzb2x2ZSA9IG51bGw7XG4gICAgICAgIHRoaXMuX3JlamVjdCA9IG51bGw7XG4gICAgICAgIHRoaXMuX3dhaXRpbmdGb3IgPSBudWxsO1xuICAgICAgICB0aGlzLl93YWl0aW5nUXVldWUgPSBudWxsO1xuICAgICAgICB0aGlzLl9zcGluQ291bnQgPSAwO1xuICAgICAgICB0aGlzLl9jb21wbGV0aW9uID0gbmV3IERleGllUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICB0aGlzLl9yZXNvbHZlID0gcmVzb2x2ZTtcbiAgICAgICAgICAgIHRoaXMuX3JlamVjdCA9IHJlamVjdDtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuX2NvbXBsZXRpb24udGhlbigoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLmFjdGl2ZSA9IGZhbHNlO1xuICAgICAgICAgICAgdGhpcy5vbi5jb21wbGV0ZS5maXJlKCk7XG4gICAgICAgIH0sIGUgPT4ge1xuICAgICAgICAgICAgdmFyIHdhc0FjdGl2ZSA9IHRoaXMuYWN0aXZlO1xuICAgICAgICAgICAgdGhpcy5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMub24uZXJyb3IuZmlyZShlKTtcbiAgICAgICAgICAgIHRoaXMucGFyZW50ID9cbiAgICAgICAgICAgICAgICB0aGlzLnBhcmVudC5fcmVqZWN0KGUpIDpcbiAgICAgICAgICAgICAgICB3YXNBY3RpdmUgJiYgdGhpcy5pZGJ0cmFucyAmJiB0aGlzLmlkYnRyYW5zLmFib3J0KCk7XG4gICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKGUpO1xuICAgICAgICB9KTtcbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlSW5kZXhTcGVjKG5hbWUsIGtleVBhdGgsIHVuaXF1ZSwgbXVsdGksIGF1dG8sIGNvbXBvdW5kLCBpc1ByaW1LZXkpIHtcbiAgICByZXR1cm4ge1xuICAgICAgICBuYW1lLFxuICAgICAgICBrZXlQYXRoLFxuICAgICAgICB1bmlxdWUsXG4gICAgICAgIG11bHRpLFxuICAgICAgICBhdXRvLFxuICAgICAgICBjb21wb3VuZCxcbiAgICAgICAgc3JjOiAodW5pcXVlICYmICFpc1ByaW1LZXkgPyAnJicgOiAnJykgKyAobXVsdGkgPyAnKicgOiAnJykgKyAoYXV0byA/IFwiKytcIiA6IFwiXCIpICsgbmFtZUZyb21LZXlQYXRoKGtleVBhdGgpXG4gICAgfTtcbn1cbmZ1bmN0aW9uIG5hbWVGcm9tS2V5UGF0aChrZXlQYXRoKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBrZXlQYXRoID09PSAnc3RyaW5nJyA/XG4gICAgICAgIGtleVBhdGggOlxuICAgICAgICBrZXlQYXRoID8gKCdbJyArIFtdLmpvaW4uY2FsbChrZXlQYXRoLCAnKycpICsgJ10nKSA6IFwiXCI7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVRhYmxlU2NoZW1hKG5hbWUsIHByaW1LZXksIGluZGV4ZXMpIHtcbiAgICByZXR1cm4ge1xuICAgICAgICBuYW1lLFxuICAgICAgICBwcmltS2V5LFxuICAgICAgICBpbmRleGVzLFxuICAgICAgICBtYXBwZWRDbGFzczogbnVsbCxcbiAgICAgICAgaWR4QnlOYW1lOiBhcnJheVRvT2JqZWN0KGluZGV4ZXMsIGluZGV4ID0+IFtpbmRleC5uYW1lLCBpbmRleF0pXG4gICAgfTtcbn1cblxuZnVuY3Rpb24gc2FmYXJpTXVsdGlTdG9yZUZpeChzdG9yZU5hbWVzKSB7XG4gICAgcmV0dXJuIHN0b3JlTmFtZXMubGVuZ3RoID09PSAxID8gc3RvcmVOYW1lc1swXSA6IHN0b3JlTmFtZXM7XG59XG5sZXQgZ2V0TWF4S2V5ID0gKElkYktleVJhbmdlKSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgICAgSWRiS2V5UmFuZ2Uub25seShbW11dKTtcbiAgICAgICAgZ2V0TWF4S2V5ID0gKCkgPT4gW1tdXTtcbiAgICAgICAgcmV0dXJuIFtbXV07XG4gICAgfVxuICAgIGNhdGNoIChlKSB7XG4gICAgICAgIGdldE1heEtleSA9ICgpID0+IG1heFN0cmluZztcbiAgICAgICAgcmV0dXJuIG1heFN0cmluZztcbiAgICB9XG59O1xuXG5mdW5jdGlvbiBnZXRLZXlFeHRyYWN0b3Ioa2V5UGF0aCkge1xuICAgIGlmIChrZXlQYXRoID09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICgpID0+IHVuZGVmaW5lZDtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIGtleVBhdGggPT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHJldHVybiBnZXRTaW5nbGVQYXRoS2V5RXh0cmFjdG9yKGtleVBhdGgpO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgcmV0dXJuIG9iaiA9PiBnZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoKTtcbiAgICB9XG59XG5mdW5jdGlvbiBnZXRTaW5nbGVQYXRoS2V5RXh0cmFjdG9yKGtleVBhdGgpIHtcbiAgICBjb25zdCBzcGxpdCA9IGtleVBhdGguc3BsaXQoJy4nKTtcbiAgICBpZiAoc3BsaXQubGVuZ3RoID09PSAxKSB7XG4gICAgICAgIHJldHVybiBvYmogPT4gb2JqW2tleVBhdGhdO1xuICAgIH1cbiAgICBlbHNlIHtcbiAgICAgICAgcmV0dXJuIG9iaiA9PiBnZXRCeUtleVBhdGgob2JqLCBrZXlQYXRoKTtcbiAgICB9XG59XG5cbmZ1bmN0aW9uIGFycmF5aWZ5KGFycmF5TGlrZSkge1xuICAgIHJldHVybiBbXS5zbGljZS5jYWxsKGFycmF5TGlrZSk7XG59XG5sZXQgX2lkX2NvdW50ZXIgPSAwO1xuZnVuY3Rpb24gZ2V0S2V5UGF0aEFsaWFzKGtleVBhdGgpIHtcbiAgICByZXR1cm4ga2V5UGF0aCA9PSBudWxsID9cbiAgICAgICAgXCI6aWRcIiA6XG4gICAgICAgIHR5cGVvZiBrZXlQYXRoID09PSAnc3RyaW5nJyA/XG4gICAgICAgICAgICBrZXlQYXRoIDpcbiAgICAgICAgICAgIGBbJHtrZXlQYXRoLmpvaW4oJysnKX1dYDtcbn1cbmZ1bmN0aW9uIGNyZWF0ZURCQ29yZShkYiwgSWRiS2V5UmFuZ2UsIHRtcFRyYW5zKSB7XG4gICAgZnVuY3Rpb24gZXh0cmFjdFNjaGVtYShkYiwgdHJhbnMpIHtcbiAgICAgICAgY29uc3QgdGFibGVzID0gYXJyYXlpZnkoZGIub2JqZWN0U3RvcmVOYW1lcyk7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICBzY2hlbWE6IHtcbiAgICAgICAgICAgICAgICBuYW1lOiBkYi5uYW1lLFxuICAgICAgICAgICAgICAgIHRhYmxlczogdGFibGVzLm1hcCh0YWJsZSA9PiB0cmFucy5vYmplY3RTdG9yZSh0YWJsZSkpLm1hcChzdG9yZSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHsga2V5UGF0aCwgYXV0b0luY3JlbWVudCB9ID0gc3RvcmU7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvbXBvdW5kID0gaXNBcnJheShrZXlQYXRoKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgb3V0Ym91bmQgPSBrZXlQYXRoID09IG51bGw7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGluZGV4QnlLZXlQYXRoID0ge307XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWU6IHN0b3JlLm5hbWUsXG4gICAgICAgICAgICAgICAgICAgICAgICBwcmltYXJ5S2V5OiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZTogbnVsbCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc1ByaW1hcnlLZXk6IHRydWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgb3V0Ym91bmQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29tcG91bmQsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5UGF0aCxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBhdXRvSW5jcmVtZW50LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVuaXF1ZTogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBleHRyYWN0S2V5OiBnZXRLZXlFeHRyYWN0b3Ioa2V5UGF0aClcbiAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICBpbmRleGVzOiBhcnJheWlmeShzdG9yZS5pbmRleE5hbWVzKS5tYXAoaW5kZXhOYW1lID0+IHN0b3JlLmluZGV4KGluZGV4TmFtZSkpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLm1hcChpbmRleCA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgeyBuYW1lLCB1bmlxdWUsIG11bHRpRW50cnksIGtleVBhdGggfSA9IGluZGV4O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvbXBvdW5kID0gaXNBcnJheShrZXlQYXRoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCByZXN1bHQgPSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5hbWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbXBvdW5kLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXlQYXRoLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1bmlxdWUsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG11bHRpRW50cnksXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGV4dHJhY3RLZXk6IGdldEtleUV4dHJhY3RvcihrZXlQYXRoKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXhCeUtleVBhdGhbZ2V0S2V5UGF0aEFsaWFzKGtleVBhdGgpXSA9IHJlc3VsdDtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgfSksXG4gICAgICAgICAgICAgICAgICAgICAgICBnZXRJbmRleEJ5S2V5UGF0aDogKGtleVBhdGgpID0+IGluZGV4QnlLZXlQYXRoW2dldEtleVBhdGhBbGlhcyhrZXlQYXRoKV1cbiAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgaW5kZXhCeUtleVBhdGhbXCI6aWRcIl0gPSByZXN1bHQucHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGtleVBhdGggIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXhCeUtleVBhdGhbZ2V0S2V5UGF0aEFsaWFzKGtleVBhdGgpXSA9IHJlc3VsdC5wcmltYXJ5S2V5O1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiByZXN1bHQ7XG4gICAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBoYXNHZXRBbGw6IHRhYmxlcy5sZW5ndGggPiAwICYmICgnZ2V0QWxsJyBpbiB0cmFucy5vYmplY3RTdG9yZSh0YWJsZXNbMF0pKSAmJlxuICAgICAgICAgICAgICAgICEodHlwZW9mIG5hdmlnYXRvciAhPT0gJ3VuZGVmaW5lZCcgJiYgL1NhZmFyaS8udGVzdChuYXZpZ2F0b3IudXNlckFnZW50KSAmJlxuICAgICAgICAgICAgICAgICAgICAhLyhDaHJvbWVcXC98RWRnZVxcLykvLnRlc3QobmF2aWdhdG9yLnVzZXJBZ2VudCkgJiZcbiAgICAgICAgICAgICAgICAgICAgW10uY29uY2F0KG5hdmlnYXRvci51c2VyQWdlbnQubWF0Y2goL1NhZmFyaVxcLyhcXGQqKS8pKVsxXSA8IDYwNClcbiAgICAgICAgfTtcbiAgICB9XG4gICAgZnVuY3Rpb24gbWFrZUlEQktleVJhbmdlKHJhbmdlKSB7XG4gICAgICAgIGlmIChyYW5nZS50eXBlID09PSAzIClcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICBpZiAocmFuZ2UudHlwZSA9PT0gNCApXG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXCJDYW5ub3QgY29udmVydCBuZXZlciB0eXBlIHRvIElEQktleVJhbmdlXCIpO1xuICAgICAgICBjb25zdCB7IGxvd2VyLCB1cHBlciwgbG93ZXJPcGVuLCB1cHBlck9wZW4gfSA9IHJhbmdlO1xuICAgICAgICBjb25zdCBpZGJSYW5nZSA9IGxvd2VyID09PSB1bmRlZmluZWQgP1xuICAgICAgICAgICAgdXBwZXIgPT09IHVuZGVmaW5lZCA/XG4gICAgICAgICAgICAgICAgbnVsbCA6XG4gICAgICAgICAgICAgICAgSWRiS2V5UmFuZ2UudXBwZXJCb3VuZCh1cHBlciwgISF1cHBlck9wZW4pIDpcbiAgICAgICAgICAgIHVwcGVyID09PSB1bmRlZmluZWQgP1xuICAgICAgICAgICAgICAgIElkYktleVJhbmdlLmxvd2VyQm91bmQobG93ZXIsICEhbG93ZXJPcGVuKSA6XG4gICAgICAgICAgICAgICAgSWRiS2V5UmFuZ2UuYm91bmQobG93ZXIsIHVwcGVyLCAhIWxvd2VyT3BlbiwgISF1cHBlck9wZW4pO1xuICAgICAgICByZXR1cm4gaWRiUmFuZ2U7XG4gICAgfVxuICAgIGZ1bmN0aW9uIGNyZWF0ZURiQ29yZVRhYmxlKHRhYmxlU2NoZW1hKSB7XG4gICAgICAgIGNvbnN0IHRhYmxlTmFtZSA9IHRhYmxlU2NoZW1hLm5hbWU7XG4gICAgICAgIGZ1bmN0aW9uIG11dGF0ZSh7IHRyYW5zLCB0eXBlLCBrZXlzLCB2YWx1ZXMsIHJhbmdlIH0pIHtcbiAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgcmVzb2x2ZSA9IHdyYXAocmVzb2x2ZSk7XG4gICAgICAgICAgICAgICAgY29uc3Qgc3RvcmUgPSB0cmFucy5vYmplY3RTdG9yZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgICAgIGNvbnN0IG91dGJvdW5kID0gc3RvcmUua2V5UGF0aCA9PSBudWxsO1xuICAgICAgICAgICAgICAgIGNvbnN0IGlzQWRkT3JQdXQgPSB0eXBlID09PSBcInB1dFwiIHx8IHR5cGUgPT09IFwiYWRkXCI7XG4gICAgICAgICAgICAgICAgaWYgKCFpc0FkZE9yUHV0ICYmIHR5cGUgIT09ICdkZWxldGUnICYmIHR5cGUgIT09ICdkZWxldGVSYW5nZScpXG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkludmFsaWQgb3BlcmF0aW9uIHR5cGU6IFwiICsgdHlwZSk7XG4gICAgICAgICAgICAgICAgY29uc3QgeyBsZW5ndGggfSA9IGtleXMgfHwgdmFsdWVzIHx8IHsgbGVuZ3RoOiAxIH07XG4gICAgICAgICAgICAgICAgaWYgKGtleXMgJiYgdmFsdWVzICYmIGtleXMubGVuZ3RoICE9PSB2YWx1ZXMubGVuZ3RoKSB7XG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihcIkdpdmVuIGtleXMgYXJyYXkgbXVzdCBoYXZlIHNhbWUgbGVuZ3RoIGFzIGdpdmVuIHZhbHVlcyBhcnJheS5cIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChsZW5ndGggPT09IDApXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKHsgbnVtRmFpbHVyZXM6IDAsIGZhaWx1cmVzOiB7fSwgcmVzdWx0czogW10sIGxhc3RSZXN1bHQ6IHVuZGVmaW5lZCB9KTtcbiAgICAgICAgICAgICAgICBsZXQgcmVxO1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlcXMgPSBbXTtcbiAgICAgICAgICAgICAgICBjb25zdCBmYWlsdXJlcyA9IFtdO1xuICAgICAgICAgICAgICAgIGxldCBudW1GYWlsdXJlcyA9IDA7XG4gICAgICAgICAgICAgICAgY29uc3QgZXJyb3JIYW5kbGVyID0gZXZlbnQgPT4ge1xuICAgICAgICAgICAgICAgICAgICArK251bUZhaWx1cmVzO1xuICAgICAgICAgICAgICAgICAgICBwcmV2ZW50RGVmYXVsdChldmVudCk7XG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ2RlbGV0ZVJhbmdlJykge1xuICAgICAgICAgICAgICAgICAgICBpZiAocmFuZ2UudHlwZSA9PT0gNCApXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSh7IG51bUZhaWx1cmVzLCBmYWlsdXJlcywgcmVzdWx0czogW10sIGxhc3RSZXN1bHQ6IHVuZGVmaW5lZCB9KTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHJhbmdlLnR5cGUgPT09IDMgKVxuICAgICAgICAgICAgICAgICAgICAgICAgcmVxcy5wdXNoKHJlcSA9IHN0b3JlLmNsZWFyKCkpO1xuICAgICAgICAgICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgICAgICAgICByZXFzLnB1c2gocmVxID0gc3RvcmUuZGVsZXRlKG1ha2VJREJLZXlSYW5nZShyYW5nZSkpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IFthcmdzMSwgYXJnczJdID0gaXNBZGRPclB1dCA/XG4gICAgICAgICAgICAgICAgICAgICAgICBvdXRib3VuZCA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgW3ZhbHVlcywga2V5c10gOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIFt2YWx1ZXMsIG51bGxdIDpcbiAgICAgICAgICAgICAgICAgICAgICAgIFtrZXlzLCBudWxsXTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKGlzQWRkT3JQdXQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXFzLnB1c2gocmVxID0gKGFyZ3MyICYmIGFyZ3MyW2ldICE9PSB1bmRlZmluZWQgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdG9yZVt0eXBlXShhcmdzMVtpXSwgYXJnczJbaV0pIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc3RvcmVbdHlwZV0oYXJnczFbaV0pKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBlcnJvckhhbmRsZXI7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxlbmd0aDsgKytpKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxcy5wdXNoKHJlcSA9IHN0b3JlW3R5cGVdKGFyZ3MxW2ldKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBlcnJvckhhbmRsZXI7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgY29uc3QgZG9uZSA9IGV2ZW50ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgbGFzdFJlc3VsdCA9IGV2ZW50LnRhcmdldC5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgIHJlcXMuZm9yRWFjaCgocmVxLCBpKSA9PiByZXEuZXJyb3IgIT0gbnVsbCAmJiAoZmFpbHVyZXNbaV0gPSByZXEuZXJyb3IpKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSh7XG4gICAgICAgICAgICAgICAgICAgICAgICBudW1GYWlsdXJlcyxcbiAgICAgICAgICAgICAgICAgICAgICAgIGZhaWx1cmVzLFxuICAgICAgICAgICAgICAgICAgICAgICAgcmVzdWx0czogdHlwZSA9PT0gXCJkZWxldGVcIiA/IGtleXMgOiByZXFzLm1hcChyZXEgPT4gcmVxLnJlc3VsdCksXG4gICAgICAgICAgICAgICAgICAgICAgICBsYXN0UmVzdWx0XG4gICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBldmVudCA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGVycm9ySGFuZGxlcihldmVudCk7XG4gICAgICAgICAgICAgICAgICAgIGRvbmUoZXZlbnQpO1xuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IGRvbmU7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICBmdW5jdGlvbiBvcGVuQ3Vyc29yKHsgdHJhbnMsIHZhbHVlcywgcXVlcnksIHJldmVyc2UsIHVuaXF1ZSB9KSB7XG4gICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgICAgIHJlc29sdmUgPSB3cmFwKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHsgaW5kZXgsIHJhbmdlIH0gPSBxdWVyeTtcbiAgICAgICAgICAgICAgICBjb25zdCBzdG9yZSA9IHRyYW5zLm9iamVjdFN0b3JlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgY29uc3Qgc291cmNlID0gaW5kZXguaXNQcmltYXJ5S2V5ID9cbiAgICAgICAgICAgICAgICAgICAgc3RvcmUgOlxuICAgICAgICAgICAgICAgICAgICBzdG9yZS5pbmRleChpbmRleC5uYW1lKTtcbiAgICAgICAgICAgICAgICBjb25zdCBkaXJlY3Rpb24gPSByZXZlcnNlID9cbiAgICAgICAgICAgICAgICAgICAgdW5pcXVlID9cbiAgICAgICAgICAgICAgICAgICAgICAgIFwicHJldnVuaXF1ZVwiIDpcbiAgICAgICAgICAgICAgICAgICAgICAgIFwicHJldlwiIDpcbiAgICAgICAgICAgICAgICAgICAgdW5pcXVlID9cbiAgICAgICAgICAgICAgICAgICAgICAgIFwibmV4dHVuaXF1ZVwiIDpcbiAgICAgICAgICAgICAgICAgICAgICAgIFwibmV4dFwiO1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlcSA9IHZhbHVlcyB8fCAhKCdvcGVuS2V5Q3Vyc29yJyBpbiBzb3VyY2UpID9cbiAgICAgICAgICAgICAgICAgICAgc291cmNlLm9wZW5DdXJzb3IobWFrZUlEQktleVJhbmdlKHJhbmdlKSwgZGlyZWN0aW9uKSA6XG4gICAgICAgICAgICAgICAgICAgIHNvdXJjZS5vcGVuS2V5Q3Vyc29yKG1ha2VJREJLZXlSYW5nZShyYW5nZSksIGRpcmVjdGlvbik7XG4gICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KTtcbiAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gd3JhcChldiA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGN1cnNvciA9IHJlcS5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgIGlmICghY3Vyc29yKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlKG51bGwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGN1cnNvci5fX19pZCA9ICsrX2lkX2NvdW50ZXI7XG4gICAgICAgICAgICAgICAgICAgIGN1cnNvci5kb25lID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IF9jdXJzb3JDb250aW51ZSA9IGN1cnNvci5jb250aW51ZS5iaW5kKGN1cnNvcik7XG4gICAgICAgICAgICAgICAgICAgIGxldCBfY3Vyc29yQ29udGludWVQcmltYXJ5S2V5ID0gY3Vyc29yLmNvbnRpbnVlUHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKF9jdXJzb3JDb250aW51ZVByaW1hcnlLZXkpXG4gICAgICAgICAgICAgICAgICAgICAgICBfY3Vyc29yQ29udGludWVQcmltYXJ5S2V5ID0gX2N1cnNvckNvbnRpbnVlUHJpbWFyeUtleS5iaW5kKGN1cnNvcik7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IF9jdXJzb3JBZHZhbmNlID0gY3Vyc29yLmFkdmFuY2UuYmluZChjdXJzb3IpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBkb1Rocm93Q3Vyc29ySXNOb3RTdGFydGVkID0gKCkgPT4geyB0aHJvdyBuZXcgRXJyb3IoXCJDdXJzb3Igbm90IHN0YXJ0ZWRcIik7IH07XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGRvVGhyb3dDdXJzb3JJc1N0b3BwZWQgPSAoKSA9PiB7IHRocm93IG5ldyBFcnJvcihcIkN1cnNvciBub3Qgc3RvcHBlZFwiKTsgfTtcbiAgICAgICAgICAgICAgICAgICAgY3Vyc29yLnRyYW5zID0gdHJhbnM7XG4gICAgICAgICAgICAgICAgICAgIGN1cnNvci5zdG9wID0gY3Vyc29yLmNvbnRpbnVlID0gY3Vyc29yLmNvbnRpbnVlUHJpbWFyeUtleSA9IGN1cnNvci5hZHZhbmNlID0gZG9UaHJvd0N1cnNvcklzTm90U3RhcnRlZDtcbiAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmZhaWwgPSB3cmFwKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICAgIGN1cnNvci5uZXh0ID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IGdvdE9uZSA9IDE7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGhpcy5zdGFydCgoKSA9PiBnb3RPbmUtLSA/IHRoaXMuY29udGludWUoKSA6IHRoaXMuc3RvcCgpKS50aGVuKCgpID0+IHRoaXMpO1xuICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICBjdXJzb3Iuc3RhcnQgPSAoY2FsbGJhY2spID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGl0ZXJhdGlvblByb21pc2UgPSBuZXcgUHJvbWlzZSgocmVzb2x2ZUl0ZXJhdGlvbiwgcmVqZWN0SXRlcmF0aW9uKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZUl0ZXJhdGlvbiA9IHdyYXAocmVzb2x2ZUl0ZXJhdGlvbik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0SXRlcmF0aW9uKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3IuZmFpbCA9IHJlamVjdEl0ZXJhdGlvbjtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3Iuc3RvcCA9IHZhbHVlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLnN0b3AgPSBjdXJzb3IuY29udGludWUgPSBjdXJzb3IuY29udGludWVQcmltYXJ5S2V5ID0gY3Vyc29yLmFkdmFuY2UgPSBkb1Rocm93Q3Vyc29ySXNTdG9wcGVkO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXNvbHZlSXRlcmF0aW9uKHZhbHVlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBndWFyZGVkQ2FsbGJhY2sgPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHJlcS5yZXN1bHQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2F0Y2ggKGVycikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmZhaWwoZXJyKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmRvbmUgPSB0cnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJzb3Iuc3RhcnQgPSAoKSA9PiB7IHRocm93IG5ldyBFcnJvcihcIkN1cnNvciBiZWhpbmQgbGFzdCBlbnRyeVwiKTsgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLnN0b3AoKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IHdyYXAoZXYgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbnN1Y2Nlc3MgPSBndWFyZGVkQ2FsbGJhY2s7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZ3VhcmRlZENhbGxiYWNrKCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZSA9IF9jdXJzb3JDb250aW51ZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZVByaW1hcnlLZXkgPSBfY3Vyc29yQ29udGludWVQcmltYXJ5S2V5O1xuICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmFkdmFuY2UgPSBfY3Vyc29yQWR2YW5jZTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGd1YXJkZWRDYWxsYmFjaygpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGl0ZXJhdGlvblByb21pc2U7XG4gICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUoY3Vyc29yKTtcbiAgICAgICAgICAgICAgICB9LCByZWplY3QpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgZnVuY3Rpb24gcXVlcnkoaGFzR2V0QWxsKSB7XG4gICAgICAgICAgICByZXR1cm4gKHJlcXVlc3QpID0+IHtcbiAgICAgICAgICAgICAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICByZXNvbHZlID0gd3JhcChyZXNvbHZlKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgeyB0cmFucywgdmFsdWVzLCBsaW1pdCwgcXVlcnkgfSA9IHJlcXVlc3Q7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG5vbkluZmluaXRMaW1pdCA9IGxpbWl0ID09PSBJbmZpbml0eSA/IHVuZGVmaW5lZCA6IGxpbWl0O1xuICAgICAgICAgICAgICAgICAgICBjb25zdCB7IGluZGV4LCByYW5nZSB9ID0gcXVlcnk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHN0b3JlID0gdHJhbnMub2JqZWN0U3RvcmUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgc291cmNlID0gaW5kZXguaXNQcmltYXJ5S2V5ID8gc3RvcmUgOiBzdG9yZS5pbmRleChpbmRleC5uYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgaWRiS2V5UmFuZ2UgPSBtYWtlSURCS2V5UmFuZ2UocmFuZ2UpO1xuICAgICAgICAgICAgICAgICAgICBpZiAobGltaXQgPT09IDApXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gcmVzb2x2ZSh7IHJlc3VsdDogW10gfSk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChoYXNHZXRBbGwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlcSA9IHZhbHVlcyA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc291cmNlLmdldEFsbChpZGJLZXlSYW5nZSwgbm9uSW5maW5pdExpbWl0KSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc291cmNlLmdldEFsbEtleXMoaWRiS2V5UmFuZ2UsIG5vbkluZmluaXRMaW1pdCk7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gZXZlbnQgPT4gcmVzb2x2ZSh7IHJlc3VsdDogZXZlbnQudGFyZ2V0LnJlc3VsdCB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBsZXQgY291bnQgPSAwO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmVxID0gdmFsdWVzIHx8ICEoJ29wZW5LZXlDdXJzb3InIGluIHNvdXJjZSkgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNvdXJjZS5vcGVuQ3Vyc29yKGlkYktleVJhbmdlKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc291cmNlLm9wZW5LZXlDdXJzb3IoaWRiS2V5UmFuZ2UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcmVzdWx0ID0gW107XG4gICAgICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gZXZlbnQgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGN1cnNvciA9IHJlcS5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFjdXJzb3IpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKHsgcmVzdWx0IH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlc3VsdC5wdXNoKHZhbHVlcyA/IGN1cnNvci52YWx1ZSA6IGN1cnNvci5wcmltYXJ5S2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoKytjb3VudCA9PT0gbGltaXQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiByZXNvbHZlKHsgcmVzdWx0IH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIG5hbWU6IHRhYmxlTmFtZSxcbiAgICAgICAgICAgIHNjaGVtYTogdGFibGVTY2hlbWEsXG4gICAgICAgICAgICBtdXRhdGUsXG4gICAgICAgICAgICBnZXRNYW55KHsgdHJhbnMsIGtleXMgfSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUgPSB3cmFwKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBzdG9yZSA9IHRyYW5zLm9iamVjdFN0b3JlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGxlbmd0aCA9IGtleXMubGVuZ3RoO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCByZXN1bHQgPSBuZXcgQXJyYXkobGVuZ3RoKTtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGtleUNvdW50ID0gMDtcbiAgICAgICAgICAgICAgICAgICAgbGV0IGNhbGxiYWNrQ291bnQgPSAwO1xuICAgICAgICAgICAgICAgICAgICBsZXQgcmVxO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBzdWNjZXNzSGFuZGxlciA9IGV2ZW50ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlcSA9IGV2ZW50LnRhcmdldDtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICgocmVzdWx0W3JlcS5fcG9zXSA9IHJlcS5yZXN1bHQpICE9IG51bGwpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCsrY2FsbGJhY2tDb3VudCA9PT0ga2V5Q291bnQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQpO1xuICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBlcnJvckhhbmRsZXIgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KTtcbiAgICAgICAgICAgICAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBsZW5ndGg7ICsraSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3Qga2V5ID0ga2V5c1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChrZXkgIT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcSA9IHN0b3JlLmdldChrZXlzW2ldKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEuX3BvcyA9IGk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IHN1Y2Nlc3NIYW5kbGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXJyb3JIYW5kbGVyO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICsra2V5Q291bnQ7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgaWYgKGtleUNvdW50ID09PSAwKVxuICAgICAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZShyZXN1bHQpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGdldCh7IHRyYW5zLCBrZXkgfSkge1xuICAgICAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJlc29sdmUgPSB3cmFwKHJlc29sdmUpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBzdG9yZSA9IHRyYW5zLm9iamVjdFN0b3JlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlcSA9IHN0b3JlLmdldChrZXkpO1xuICAgICAgICAgICAgICAgICAgICByZXEub25zdWNjZXNzID0gZXZlbnQgPT4gcmVzb2x2ZShldmVudC50YXJnZXQucmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgICAgcmVxLm9uZXJyb3IgPSBldmVudFJlamVjdEhhbmRsZXIocmVqZWN0KTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBxdWVyeTogcXVlcnkoaGFzR2V0QWxsKSxcbiAgICAgICAgICAgIG9wZW5DdXJzb3IsXG4gICAgICAgICAgICBjb3VudCh7IHF1ZXJ5LCB0cmFucyB9KSB7XG4gICAgICAgICAgICAgICAgY29uc3QgeyBpbmRleCwgcmFuZ2UgfSA9IHF1ZXJ5O1xuICAgICAgICAgICAgICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHN0b3JlID0gdHJhbnMub2JqZWN0U3RvcmUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgc291cmNlID0gaW5kZXguaXNQcmltYXJ5S2V5ID8gc3RvcmUgOiBzdG9yZS5pbmRleChpbmRleC5uYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgaWRiS2V5UmFuZ2UgPSBtYWtlSURCS2V5UmFuZ2UocmFuZ2UpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCByZXEgPSBpZGJLZXlSYW5nZSA/IHNvdXJjZS5jb3VudChpZGJLZXlSYW5nZSkgOiBzb3VyY2UuY291bnQoKTtcbiAgICAgICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IHdyYXAoZXYgPT4gcmVzb2x2ZShldi50YXJnZXQucmVzdWx0KSk7XG4gICAgICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG4gICAgfVxuICAgIGNvbnN0IHsgc2NoZW1hLCBoYXNHZXRBbGwgfSA9IGV4dHJhY3RTY2hlbWEoZGIsIHRtcFRyYW5zKTtcbiAgICBjb25zdCB0YWJsZXMgPSBzY2hlbWEudGFibGVzLm1hcCh0YWJsZVNjaGVtYSA9PiBjcmVhdGVEYkNvcmVUYWJsZSh0YWJsZVNjaGVtYSkpO1xuICAgIGNvbnN0IHRhYmxlTWFwID0ge307XG4gICAgdGFibGVzLmZvckVhY2godGFibGUgPT4gdGFibGVNYXBbdGFibGUubmFtZV0gPSB0YWJsZSk7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgc3RhY2s6IFwiZGJjb3JlXCIsXG4gICAgICAgIHRyYW5zYWN0aW9uOiBkYi50cmFuc2FjdGlvbi5iaW5kKGRiKSxcbiAgICAgICAgdGFibGUobmFtZSkge1xuICAgICAgICAgICAgY29uc3QgcmVzdWx0ID0gdGFibGVNYXBbbmFtZV07XG4gICAgICAgICAgICBpZiAoIXJlc3VsdClcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFRhYmxlICcke25hbWV9JyBub3QgZm91bmRgKTtcbiAgICAgICAgICAgIHJldHVybiB0YWJsZU1hcFtuYW1lXTtcbiAgICAgICAgfSxcbiAgICAgICAgTUlOX0tFWTogLUluZmluaXR5LFxuICAgICAgICBNQVhfS0VZOiBnZXRNYXhLZXkoSWRiS2V5UmFuZ2UpLFxuICAgICAgICBzY2hlbWFcbiAgICB9O1xufVxuXG5mdW5jdGlvbiBjcmVhdGVNaWRkbGV3YXJlU3RhY2soc3RhY2tJbXBsLCBtaWRkbGV3YXJlcykge1xuICAgIHJldHVybiBtaWRkbGV3YXJlcy5yZWR1Y2UoKGRvd24sIHsgY3JlYXRlIH0pID0+ICh7IC4uLmRvd24sIC4uLmNyZWF0ZShkb3duKSB9KSwgc3RhY2tJbXBsKTtcbn1cbmZ1bmN0aW9uIGNyZWF0ZU1pZGRsZXdhcmVTdGFja3MobWlkZGxld2FyZXMsIGlkYmRiLCB7IElEQktleVJhbmdlLCBpbmRleGVkREIgfSwgdG1wVHJhbnMpIHtcbiAgICBjb25zdCBkYmNvcmUgPSBjcmVhdGVNaWRkbGV3YXJlU3RhY2soY3JlYXRlREJDb3JlKGlkYmRiLCBJREJLZXlSYW5nZSwgdG1wVHJhbnMpLCBtaWRkbGV3YXJlcy5kYmNvcmUpO1xuICAgIHJldHVybiB7XG4gICAgICAgIGRiY29yZVxuICAgIH07XG59XG5mdW5jdGlvbiBnZW5lcmF0ZU1pZGRsZXdhcmVTdGFja3MoeyBfbm92aXA6IGRiIH0sIHRtcFRyYW5zKSB7XG4gICAgY29uc3QgaWRiZGIgPSB0bXBUcmFucy5kYjtcbiAgICBjb25zdCBzdGFja3MgPSBjcmVhdGVNaWRkbGV3YXJlU3RhY2tzKGRiLl9taWRkbGV3YXJlcywgaWRiZGIsIGRiLl9kZXBzLCB0bXBUcmFucyk7XG4gICAgZGIuY29yZSA9IHN0YWNrcy5kYmNvcmU7XG4gICAgZGIudGFibGVzLmZvckVhY2godGFibGUgPT4ge1xuICAgICAgICBjb25zdCB0YWJsZU5hbWUgPSB0YWJsZS5uYW1lO1xuICAgICAgICBpZiAoZGIuY29yZS5zY2hlbWEudGFibGVzLnNvbWUodGJsID0+IHRibC5uYW1lID09PSB0YWJsZU5hbWUpKSB7XG4gICAgICAgICAgICB0YWJsZS5jb3JlID0gZGIuY29yZS50YWJsZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgaWYgKGRiW3RhYmxlTmFtZV0gaW5zdGFuY2VvZiBkYi5UYWJsZSkge1xuICAgICAgICAgICAgICAgIGRiW3RhYmxlTmFtZV0uY29yZSA9IHRhYmxlLmNvcmU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gc2V0QXBpT25QbGFjZSh7IF9ub3ZpcDogZGIgfSwgb2JqcywgdGFibGVOYW1lcywgZGJzY2hlbWEpIHtcbiAgICB0YWJsZU5hbWVzLmZvckVhY2godGFibGVOYW1lID0+IHtcbiAgICAgICAgY29uc3Qgc2NoZW1hID0gZGJzY2hlbWFbdGFibGVOYW1lXTtcbiAgICAgICAgb2Jqcy5mb3JFYWNoKG9iaiA9PiB7XG4gICAgICAgICAgICBjb25zdCBwcm9wRGVzYyA9IGdldFByb3BlcnR5RGVzY3JpcHRvcihvYmosIHRhYmxlTmFtZSk7XG4gICAgICAgICAgICBpZiAoIXByb3BEZXNjIHx8IChcInZhbHVlXCIgaW4gcHJvcERlc2MgJiYgcHJvcERlc2MudmFsdWUgPT09IHVuZGVmaW5lZCkpIHtcbiAgICAgICAgICAgICAgICBpZiAob2JqID09PSBkYi5UcmFuc2FjdGlvbi5wcm90b3R5cGUgfHwgb2JqIGluc3RhbmNlb2YgZGIuVHJhbnNhY3Rpb24pIHtcbiAgICAgICAgICAgICAgICAgICAgc2V0UHJvcChvYmosIHRhYmxlTmFtZSwge1xuICAgICAgICAgICAgICAgICAgICAgICAgZ2V0KCkgeyByZXR1cm4gdGhpcy50YWJsZSh0YWJsZU5hbWUpOyB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgc2V0KHZhbHVlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVmaW5lUHJvcGVydHkodGhpcywgdGFibGVOYW1lLCB7IHZhbHVlLCB3cml0YWJsZTogdHJ1ZSwgY29uZmlndXJhYmxlOiB0cnVlLCBlbnVtZXJhYmxlOiB0cnVlIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgIG9ialt0YWJsZU5hbWVdID0gbmV3IGRiLlRhYmxlKHRhYmxlTmFtZSwgc2NoZW1hKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH0pO1xufVxuZnVuY3Rpb24gcmVtb3ZlVGFibGVzQXBpKHsgX25vdmlwOiBkYiB9LCBvYmpzKSB7XG4gICAgb2Jqcy5mb3JFYWNoKG9iaiA9PiB7XG4gICAgICAgIGZvciAobGV0IGtleSBpbiBvYmopIHtcbiAgICAgICAgICAgIGlmIChvYmpba2V5XSBpbnN0YW5jZW9mIGRiLlRhYmxlKVxuICAgICAgICAgICAgICAgIGRlbGV0ZSBvYmpba2V5XTtcbiAgICAgICAgfVxuICAgIH0pO1xufVxuZnVuY3Rpb24gbG93ZXJWZXJzaW9uRmlyc3QoYSwgYikge1xuICAgIHJldHVybiBhLl9jZmcudmVyc2lvbiAtIGIuX2NmZy52ZXJzaW9uO1xufVxuZnVuY3Rpb24gcnVuVXBncmFkZXJzKGRiLCBvbGRWZXJzaW9uLCBpZGJVcGdyYWRlVHJhbnMsIHJlamVjdCkge1xuICAgIGNvbnN0IGdsb2JhbFNjaGVtYSA9IGRiLl9kYlNjaGVtYTtcbiAgICBjb25zdCB0cmFucyA9IGRiLl9jcmVhdGVUcmFuc2FjdGlvbigncmVhZHdyaXRlJywgZGIuX3N0b3JlTmFtZXMsIGdsb2JhbFNjaGVtYSk7XG4gICAgdHJhbnMuY3JlYXRlKGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgdHJhbnMuX2NvbXBsZXRpb24uY2F0Y2gocmVqZWN0KTtcbiAgICBjb25zdCByZWplY3RUcmFuc2FjdGlvbiA9IHRyYW5zLl9yZWplY3QuYmluZCh0cmFucyk7XG4gICAgY29uc3QgdHJhbnNsZXNzID0gUFNELnRyYW5zbGVzcyB8fCBQU0Q7XG4gICAgbmV3U2NvcGUoKCkgPT4ge1xuICAgICAgICBQU0QudHJhbnMgPSB0cmFucztcbiAgICAgICAgUFNELnRyYW5zbGVzcyA9IHRyYW5zbGVzcztcbiAgICAgICAgaWYgKG9sZFZlcnNpb24gPT09IDApIHtcbiAgICAgICAgICAgIGtleXMoZ2xvYmFsU2NoZW1hKS5mb3JFYWNoKHRhYmxlTmFtZSA9PiB7XG4gICAgICAgICAgICAgICAgY3JlYXRlVGFibGUoaWRiVXBncmFkZVRyYW5zLCB0YWJsZU5hbWUsIGdsb2JhbFNjaGVtYVt0YWJsZU5hbWVdLnByaW1LZXksIGdsb2JhbFNjaGVtYVt0YWJsZU5hbWVdLmluZGV4ZXMpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBnZW5lcmF0ZU1pZGRsZXdhcmVTdGFja3MoZGIsIGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICAgICAgICBEZXhpZVByb21pc2UuZm9sbG93KCgpID0+IGRiLm9uLnBvcHVsYXRlLmZpcmUodHJhbnMpKS5jYXRjaChyZWplY3RUcmFuc2FjdGlvbik7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZVxuICAgICAgICAgICAgdXBkYXRlVGFibGVzQW5kSW5kZXhlcyhkYiwgb2xkVmVyc2lvbiwgdHJhbnMsIGlkYlVwZ3JhZGVUcmFucykuY2F0Y2gocmVqZWN0VHJhbnNhY3Rpb24pO1xuICAgIH0pO1xufVxuZnVuY3Rpb24gdXBkYXRlVGFibGVzQW5kSW5kZXhlcyh7IF9ub3ZpcDogZGIgfSwgb2xkVmVyc2lvbiwgdHJhbnMsIGlkYlVwZ3JhZGVUcmFucykge1xuICAgIGNvbnN0IHF1ZXVlID0gW107XG4gICAgY29uc3QgdmVyc2lvbnMgPSBkYi5fdmVyc2lvbnM7XG4gICAgbGV0IGdsb2JhbFNjaGVtYSA9IGRiLl9kYlNjaGVtYSA9IGJ1aWxkR2xvYmFsU2NoZW1hKGRiLCBkYi5pZGJkYiwgaWRiVXBncmFkZVRyYW5zKTtcbiAgICBsZXQgYW55Q29udGVudFVwZ3JhZGVySGFzUnVuID0gZmFsc2U7XG4gICAgY29uc3QgdmVyc1RvUnVuID0gdmVyc2lvbnMuZmlsdGVyKHYgPT4gdi5fY2ZnLnZlcnNpb24gPj0gb2xkVmVyc2lvbik7XG4gICAgdmVyc1RvUnVuLmZvckVhY2godmVyc2lvbiA9PiB7XG4gICAgICAgIHF1ZXVlLnB1c2goKCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgb2xkU2NoZW1hID0gZ2xvYmFsU2NoZW1hO1xuICAgICAgICAgICAgY29uc3QgbmV3U2NoZW1hID0gdmVyc2lvbi5fY2ZnLmRic2NoZW1hO1xuICAgICAgICAgICAgYWRqdXN0VG9FeGlzdGluZ0luZGV4TmFtZXMoZGIsIG9sZFNjaGVtYSwgaWRiVXBncmFkZVRyYW5zKTtcbiAgICAgICAgICAgIGFkanVzdFRvRXhpc3RpbmdJbmRleE5hbWVzKGRiLCBuZXdTY2hlbWEsIGlkYlVwZ3JhZGVUcmFucyk7XG4gICAgICAgICAgICBnbG9iYWxTY2hlbWEgPSBkYi5fZGJTY2hlbWEgPSBuZXdTY2hlbWE7XG4gICAgICAgICAgICBjb25zdCBkaWZmID0gZ2V0U2NoZW1hRGlmZihvbGRTY2hlbWEsIG5ld1NjaGVtYSk7XG4gICAgICAgICAgICBkaWZmLmFkZC5mb3JFYWNoKHR1cGxlID0+IHtcbiAgICAgICAgICAgICAgICBjcmVhdGVUYWJsZShpZGJVcGdyYWRlVHJhbnMsIHR1cGxlWzBdLCB0dXBsZVsxXS5wcmltS2V5LCB0dXBsZVsxXS5pbmRleGVzKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgZGlmZi5jaGFuZ2UuZm9yRWFjaChjaGFuZ2UgPT4ge1xuICAgICAgICAgICAgICAgIGlmIChjaGFuZ2UucmVjcmVhdGUpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuVXBncmFkZShcIk5vdCB5ZXQgc3VwcG9ydCBmb3IgY2hhbmdpbmcgcHJpbWFyeSBrZXlcIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBzdG9yZSA9IGlkYlVwZ3JhZGVUcmFucy5vYmplY3RTdG9yZShjaGFuZ2UubmFtZSk7XG4gICAgICAgICAgICAgICAgICAgIGNoYW5nZS5hZGQuZm9yRWFjaChpZHggPT4gYWRkSW5kZXgoc3RvcmUsIGlkeCkpO1xuICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuY2hhbmdlLmZvckVhY2goaWR4ID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0b3JlLmRlbGV0ZUluZGV4KGlkeC5uYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGFkZEluZGV4KHN0b3JlLCBpZHgpO1xuICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgY2hhbmdlLmRlbC5mb3JFYWNoKGlkeE5hbWUgPT4gc3RvcmUuZGVsZXRlSW5kZXgoaWR4TmFtZSkpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgY29uc3QgY29udGVudFVwZ3JhZGUgPSB2ZXJzaW9uLl9jZmcuY29udGVudFVwZ3JhZGU7XG4gICAgICAgICAgICBpZiAoY29udGVudFVwZ3JhZGUgJiYgdmVyc2lvbi5fY2ZnLnZlcnNpb24gPiBvbGRWZXJzaW9uKSB7XG4gICAgICAgICAgICAgICAgZ2VuZXJhdGVNaWRkbGV3YXJlU3RhY2tzKGRiLCBpZGJVcGdyYWRlVHJhbnMpO1xuICAgICAgICAgICAgICAgIHRyYW5zLl9tZW1vaXplZFRhYmxlcyA9IHt9O1xuICAgICAgICAgICAgICAgIGFueUNvbnRlbnRVcGdyYWRlckhhc1J1biA9IHRydWU7XG4gICAgICAgICAgICAgICAgbGV0IHVwZ3JhZGVTY2hlbWEgPSBzaGFsbG93Q2xvbmUobmV3U2NoZW1hKTtcbiAgICAgICAgICAgICAgICBkaWZmLmRlbC5mb3JFYWNoKHRhYmxlID0+IHtcbiAgICAgICAgICAgICAgICAgICAgdXBncmFkZVNjaGVtYVt0YWJsZV0gPSBvbGRTY2hlbWFbdGFibGVdO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHJlbW92ZVRhYmxlc0FwaShkYiwgW2RiLlRyYW5zYWN0aW9uLnByb3RvdHlwZV0pO1xuICAgICAgICAgICAgICAgIHNldEFwaU9uUGxhY2UoZGIsIFtkYi5UcmFuc2FjdGlvbi5wcm90b3R5cGVdLCBrZXlzKHVwZ3JhZGVTY2hlbWEpLCB1cGdyYWRlU2NoZW1hKTtcbiAgICAgICAgICAgICAgICB0cmFucy5zY2hlbWEgPSB1cGdyYWRlU2NoZW1hO1xuICAgICAgICAgICAgICAgIGNvbnN0IGNvbnRlbnRVcGdyYWRlSXNBc3luYyA9IGlzQXN5bmNGdW5jdGlvbihjb250ZW50VXBncmFkZSk7XG4gICAgICAgICAgICAgICAgaWYgKGNvbnRlbnRVcGdyYWRlSXNBc3luYykge1xuICAgICAgICAgICAgICAgICAgICBpbmNyZW1lbnRFeHBlY3RlZEF3YWl0cygpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBsZXQgcmV0dXJuVmFsdWU7XG4gICAgICAgICAgICAgICAgY29uc3QgcHJvbWlzZUZvbGxvd2VkID0gRGV4aWVQcm9taXNlLmZvbGxvdygoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVyblZhbHVlID0gY29udGVudFVwZ3JhZGUodHJhbnMpO1xuICAgICAgICAgICAgICAgICAgICBpZiAocmV0dXJuVmFsdWUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjb250ZW50VXBncmFkZUlzQXN5bmMpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YXIgZGVjcmVtZW50b3IgPSBkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cy5iaW5kKG51bGwsIG51bGwpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVyblZhbHVlLnRoZW4oZGVjcmVtZW50b3IsIGRlY3JlbWVudG9yKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHJldHVybiAocmV0dXJuVmFsdWUgJiYgdHlwZW9mIHJldHVyblZhbHVlLnRoZW4gPT09ICdmdW5jdGlvbicgP1xuICAgICAgICAgICAgICAgICAgICBEZXhpZVByb21pc2UucmVzb2x2ZShyZXR1cm5WYWx1ZSkgOiBwcm9taXNlRm9sbG93ZWQudGhlbigoKSA9PiByZXR1cm5WYWx1ZSkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgICAgcXVldWUucHVzaChpZGJ0cmFucyA9PiB7XG4gICAgICAgICAgICBpZiAoIWFueUNvbnRlbnRVcGdyYWRlckhhc1J1biB8fCAhaGFzSUVEZWxldGVPYmplY3RTdG9yZUJ1Zykge1xuICAgICAgICAgICAgICAgIGNvbnN0IG5ld1NjaGVtYSA9IHZlcnNpb24uX2NmZy5kYnNjaGVtYTtcbiAgICAgICAgICAgICAgICBkZWxldGVSZW1vdmVkVGFibGVzKG5ld1NjaGVtYSwgaWRidHJhbnMpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmVtb3ZlVGFibGVzQXBpKGRiLCBbZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlXSk7XG4gICAgICAgICAgICBzZXRBcGlPblBsYWNlKGRiLCBbZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlXSwgZGIuX3N0b3JlTmFtZXMsIGRiLl9kYlNjaGVtYSk7XG4gICAgICAgICAgICB0cmFucy5zY2hlbWEgPSBkYi5fZGJTY2hlbWE7XG4gICAgICAgIH0pO1xuICAgIH0pO1xuICAgIGZ1bmN0aW9uIHJ1blF1ZXVlKCkge1xuICAgICAgICByZXR1cm4gcXVldWUubGVuZ3RoID8gRGV4aWVQcm9taXNlLnJlc29sdmUocXVldWUuc2hpZnQoKSh0cmFucy5pZGJ0cmFucykpLnRoZW4ocnVuUXVldWUpIDpcbiAgICAgICAgICAgIERleGllUHJvbWlzZS5yZXNvbHZlKCk7XG4gICAgfVxuICAgIHJldHVybiBydW5RdWV1ZSgpLnRoZW4oKCkgPT4ge1xuICAgICAgICBjcmVhdGVNaXNzaW5nVGFibGVzKGdsb2JhbFNjaGVtYSwgaWRiVXBncmFkZVRyYW5zKTtcbiAgICB9KTtcbn1cbmZ1bmN0aW9uIGdldFNjaGVtYURpZmYob2xkU2NoZW1hLCBuZXdTY2hlbWEpIHtcbiAgICBjb25zdCBkaWZmID0ge1xuICAgICAgICBkZWw6IFtdLFxuICAgICAgICBhZGQ6IFtdLFxuICAgICAgICBjaGFuZ2U6IFtdXG4gICAgfTtcbiAgICBsZXQgdGFibGU7XG4gICAgZm9yICh0YWJsZSBpbiBvbGRTY2hlbWEpIHtcbiAgICAgICAgaWYgKCFuZXdTY2hlbWFbdGFibGVdKVxuICAgICAgICAgICAgZGlmZi5kZWwucHVzaCh0YWJsZSk7XG4gICAgfVxuICAgIGZvciAodGFibGUgaW4gbmV3U2NoZW1hKSB7XG4gICAgICAgIGNvbnN0IG9sZERlZiA9IG9sZFNjaGVtYVt0YWJsZV0sIG5ld0RlZiA9IG5ld1NjaGVtYVt0YWJsZV07XG4gICAgICAgIGlmICghb2xkRGVmKSB7XG4gICAgICAgICAgICBkaWZmLmFkZC5wdXNoKFt0YWJsZSwgbmV3RGVmXSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBjaGFuZ2UgPSB7XG4gICAgICAgICAgICAgICAgbmFtZTogdGFibGUsXG4gICAgICAgICAgICAgICAgZGVmOiBuZXdEZWYsXG4gICAgICAgICAgICAgICAgcmVjcmVhdGU6IGZhbHNlLFxuICAgICAgICAgICAgICAgIGRlbDogW10sXG4gICAgICAgICAgICAgICAgYWRkOiBbXSxcbiAgICAgICAgICAgICAgICBjaGFuZ2U6IFtdXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgaWYgKChcbiAgICAgICAgICAgICcnICsgKG9sZERlZi5wcmltS2V5LmtleVBhdGggfHwgJycpKSAhPT0gKCcnICsgKG5ld0RlZi5wcmltS2V5LmtleVBhdGggfHwgJycpKSB8fFxuICAgICAgICAgICAgICAgIChvbGREZWYucHJpbUtleS5hdXRvICE9PSBuZXdEZWYucHJpbUtleS5hdXRvICYmICFpc0lFT3JFZGdlKSlcbiAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgY2hhbmdlLnJlY3JlYXRlID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICBkaWZmLmNoYW5nZS5wdXNoKGNoYW5nZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb25zdCBvbGRJbmRleGVzID0gb2xkRGVmLmlkeEJ5TmFtZTtcbiAgICAgICAgICAgICAgICBjb25zdCBuZXdJbmRleGVzID0gbmV3RGVmLmlkeEJ5TmFtZTtcbiAgICAgICAgICAgICAgICBsZXQgaWR4TmFtZTtcbiAgICAgICAgICAgICAgICBmb3IgKGlkeE5hbWUgaW4gb2xkSW5kZXhlcykge1xuICAgICAgICAgICAgICAgICAgICBpZiAoIW5ld0luZGV4ZXNbaWR4TmFtZV0pXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuZGVsLnB1c2goaWR4TmFtZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGZvciAoaWR4TmFtZSBpbiBuZXdJbmRleGVzKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IG9sZElkeCA9IG9sZEluZGV4ZXNbaWR4TmFtZV0sIG5ld0lkeCA9IG5ld0luZGV4ZXNbaWR4TmFtZV07XG4gICAgICAgICAgICAgICAgICAgIGlmICghb2xkSWR4KVxuICAgICAgICAgICAgICAgICAgICAgICAgY2hhbmdlLmFkZC5wdXNoKG5ld0lkeCk7XG4gICAgICAgICAgICAgICAgICAgIGVsc2UgaWYgKG9sZElkeC5zcmMgIT09IG5ld0lkeC5zcmMpXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2UuY2hhbmdlLnB1c2gobmV3SWR4KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKGNoYW5nZS5kZWwubGVuZ3RoID4gMCB8fCBjaGFuZ2UuYWRkLmxlbmd0aCA+IDAgfHwgY2hhbmdlLmNoYW5nZS5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICAgICAgICAgIGRpZmYuY2hhbmdlLnB1c2goY2hhbmdlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGRpZmY7XG59XG5mdW5jdGlvbiBjcmVhdGVUYWJsZShpZGJ0cmFucywgdGFibGVOYW1lLCBwcmltS2V5LCBpbmRleGVzKSB7XG4gICAgY29uc3Qgc3RvcmUgPSBpZGJ0cmFucy5kYi5jcmVhdGVPYmplY3RTdG9yZSh0YWJsZU5hbWUsIHByaW1LZXkua2V5UGF0aCA/XG4gICAgICAgIHsga2V5UGF0aDogcHJpbUtleS5rZXlQYXRoLCBhdXRvSW5jcmVtZW50OiBwcmltS2V5LmF1dG8gfSA6XG4gICAgICAgIHsgYXV0b0luY3JlbWVudDogcHJpbUtleS5hdXRvIH0pO1xuICAgIGluZGV4ZXMuZm9yRWFjaChpZHggPT4gYWRkSW5kZXgoc3RvcmUsIGlkeCkpO1xuICAgIHJldHVybiBzdG9yZTtcbn1cbmZ1bmN0aW9uIGNyZWF0ZU1pc3NpbmdUYWJsZXMobmV3U2NoZW1hLCBpZGJ0cmFucykge1xuICAgIGtleXMobmV3U2NoZW1hKS5mb3JFYWNoKHRhYmxlTmFtZSA9PiB7XG4gICAgICAgIGlmICghaWRidHJhbnMuZGIub2JqZWN0U3RvcmVOYW1lcy5jb250YWlucyh0YWJsZU5hbWUpKSB7XG4gICAgICAgICAgICBjcmVhdGVUYWJsZShpZGJ0cmFucywgdGFibGVOYW1lLCBuZXdTY2hlbWFbdGFibGVOYW1lXS5wcmltS2V5LCBuZXdTY2hlbWFbdGFibGVOYW1lXS5pbmRleGVzKTtcbiAgICAgICAgfVxuICAgIH0pO1xufVxuZnVuY3Rpb24gZGVsZXRlUmVtb3ZlZFRhYmxlcyhuZXdTY2hlbWEsIGlkYnRyYW5zKSB7XG4gICAgW10uc2xpY2UuY2FsbChpZGJ0cmFucy5kYi5vYmplY3RTdG9yZU5hbWVzKS5mb3JFYWNoKHN0b3JlTmFtZSA9PiBuZXdTY2hlbWFbc3RvcmVOYW1lXSA9PSBudWxsICYmIGlkYnRyYW5zLmRiLmRlbGV0ZU9iamVjdFN0b3JlKHN0b3JlTmFtZSkpO1xufVxuZnVuY3Rpb24gYWRkSW5kZXgoc3RvcmUsIGlkeCkge1xuICAgIHN0b3JlLmNyZWF0ZUluZGV4KGlkeC5uYW1lLCBpZHgua2V5UGF0aCwgeyB1bmlxdWU6IGlkeC51bmlxdWUsIG11bHRpRW50cnk6IGlkeC5tdWx0aSB9KTtcbn1cbmZ1bmN0aW9uIGJ1aWxkR2xvYmFsU2NoZW1hKGRiLCBpZGJkYiwgdG1wVHJhbnMpIHtcbiAgICBjb25zdCBnbG9iYWxTY2hlbWEgPSB7fTtcbiAgICBjb25zdCBkYlN0b3JlTmFtZXMgPSBzbGljZShpZGJkYi5vYmplY3RTdG9yZU5hbWVzLCAwKTtcbiAgICBkYlN0b3JlTmFtZXMuZm9yRWFjaChzdG9yZU5hbWUgPT4ge1xuICAgICAgICBjb25zdCBzdG9yZSA9IHRtcFRyYW5zLm9iamVjdFN0b3JlKHN0b3JlTmFtZSk7XG4gICAgICAgIGxldCBrZXlQYXRoID0gc3RvcmUua2V5UGF0aDtcbiAgICAgICAgY29uc3QgcHJpbUtleSA9IGNyZWF0ZUluZGV4U3BlYyhuYW1lRnJvbUtleVBhdGgoa2V5UGF0aCksIGtleVBhdGggfHwgXCJcIiwgZmFsc2UsIGZhbHNlLCAhIXN0b3JlLmF1dG9JbmNyZW1lbnQsIGtleVBhdGggJiYgdHlwZW9mIGtleVBhdGggIT09IFwic3RyaW5nXCIsIHRydWUpO1xuICAgICAgICBjb25zdCBpbmRleGVzID0gW107XG4gICAgICAgIGZvciAobGV0IGogPSAwOyBqIDwgc3RvcmUuaW5kZXhOYW1lcy5sZW5ndGg7ICsraikge1xuICAgICAgICAgICAgY29uc3QgaWRiaW5kZXggPSBzdG9yZS5pbmRleChzdG9yZS5pbmRleE5hbWVzW2pdKTtcbiAgICAgICAgICAgIGtleVBhdGggPSBpZGJpbmRleC5rZXlQYXRoO1xuICAgICAgICAgICAgdmFyIGluZGV4ID0gY3JlYXRlSW5kZXhTcGVjKGlkYmluZGV4Lm5hbWUsIGtleVBhdGgsICEhaWRiaW5kZXgudW5pcXVlLCAhIWlkYmluZGV4Lm11bHRpRW50cnksIGZhbHNlLCBrZXlQYXRoICYmIHR5cGVvZiBrZXlQYXRoICE9PSBcInN0cmluZ1wiLCBmYWxzZSk7XG4gICAgICAgICAgICBpbmRleGVzLnB1c2goaW5kZXgpO1xuICAgICAgICB9XG4gICAgICAgIGdsb2JhbFNjaGVtYVtzdG9yZU5hbWVdID0gY3JlYXRlVGFibGVTY2hlbWEoc3RvcmVOYW1lLCBwcmltS2V5LCBpbmRleGVzKTtcbiAgICB9KTtcbiAgICByZXR1cm4gZ2xvYmFsU2NoZW1hO1xufVxuZnVuY3Rpb24gcmVhZEdsb2JhbFNjaGVtYSh7IF9ub3ZpcDogZGIgfSwgaWRiZGIsIHRtcFRyYW5zKSB7XG4gICAgZGIudmVybm8gPSBpZGJkYi52ZXJzaW9uIC8gMTA7XG4gICAgY29uc3QgZ2xvYmFsU2NoZW1hID0gZGIuX2RiU2NoZW1hID0gYnVpbGRHbG9iYWxTY2hlbWEoZGIsIGlkYmRiLCB0bXBUcmFucyk7XG4gICAgZGIuX3N0b3JlTmFtZXMgPSBzbGljZShpZGJkYi5vYmplY3RTdG9yZU5hbWVzLCAwKTtcbiAgICBzZXRBcGlPblBsYWNlKGRiLCBbZGIuX2FsbFRhYmxlc10sIGtleXMoZ2xvYmFsU2NoZW1hKSwgZ2xvYmFsU2NoZW1hKTtcbn1cbmZ1bmN0aW9uIHZlcmlmeUluc3RhbGxlZFNjaGVtYShkYiwgdG1wVHJhbnMpIHtcbiAgICBjb25zdCBpbnN0YWxsZWRTY2hlbWEgPSBidWlsZEdsb2JhbFNjaGVtYShkYiwgZGIuaWRiZGIsIHRtcFRyYW5zKTtcbiAgICBjb25zdCBkaWZmID0gZ2V0U2NoZW1hRGlmZihpbnN0YWxsZWRTY2hlbWEsIGRiLl9kYlNjaGVtYSk7XG4gICAgcmV0dXJuICEoZGlmZi5hZGQubGVuZ3RoIHx8IGRpZmYuY2hhbmdlLnNvbWUoY2ggPT4gY2guYWRkLmxlbmd0aCB8fCBjaC5jaGFuZ2UubGVuZ3RoKSk7XG59XG5mdW5jdGlvbiBhZGp1c3RUb0V4aXN0aW5nSW5kZXhOYW1lcyh7IF9ub3ZpcDogZGIgfSwgc2NoZW1hLCBpZGJ0cmFucykge1xuICAgIGNvbnN0IHN0b3JlTmFtZXMgPSBpZGJ0cmFucy5kYi5vYmplY3RTdG9yZU5hbWVzO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RvcmVOYW1lcy5sZW5ndGg7ICsraSkge1xuICAgICAgICBjb25zdCBzdG9yZU5hbWUgPSBzdG9yZU5hbWVzW2ldO1xuICAgICAgICBjb25zdCBzdG9yZSA9IGlkYnRyYW5zLm9iamVjdFN0b3JlKHN0b3JlTmFtZSk7XG4gICAgICAgIGRiLl9oYXNHZXRBbGwgPSAnZ2V0QWxsJyBpbiBzdG9yZTtcbiAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCBzdG9yZS5pbmRleE5hbWVzLmxlbmd0aDsgKytqKSB7XG4gICAgICAgICAgICBjb25zdCBpbmRleE5hbWUgPSBzdG9yZS5pbmRleE5hbWVzW2pdO1xuICAgICAgICAgICAgY29uc3Qga2V5UGF0aCA9IHN0b3JlLmluZGV4KGluZGV4TmFtZSkua2V5UGF0aDtcbiAgICAgICAgICAgIGNvbnN0IGRleGllTmFtZSA9IHR5cGVvZiBrZXlQYXRoID09PSAnc3RyaW5nJyA/IGtleVBhdGggOiBcIltcIiArIHNsaWNlKGtleVBhdGgpLmpvaW4oJysnKSArIFwiXVwiO1xuICAgICAgICAgICAgaWYgKHNjaGVtYVtzdG9yZU5hbWVdKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgaW5kZXhTcGVjID0gc2NoZW1hW3N0b3JlTmFtZV0uaWR4QnlOYW1lW2RleGllTmFtZV07XG4gICAgICAgICAgICAgICAgaWYgKGluZGV4U3BlYykge1xuICAgICAgICAgICAgICAgICAgICBpbmRleFNwZWMubmFtZSA9IGluZGV4TmFtZTtcbiAgICAgICAgICAgICAgICAgICAgZGVsZXRlIHNjaGVtYVtzdG9yZU5hbWVdLmlkeEJ5TmFtZVtkZXhpZU5hbWVdO1xuICAgICAgICAgICAgICAgICAgICBzY2hlbWFbc3RvcmVOYW1lXS5pZHhCeU5hbWVbaW5kZXhOYW1lXSA9IGluZGV4U3BlYztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgaWYgKHR5cGVvZiBuYXZpZ2F0b3IgIT09ICd1bmRlZmluZWQnICYmIC9TYWZhcmkvLnRlc3QobmF2aWdhdG9yLnVzZXJBZ2VudCkgJiZcbiAgICAgICAgIS8oQ2hyb21lXFwvfEVkZ2VcXC8pLy50ZXN0KG5hdmlnYXRvci51c2VyQWdlbnQpICYmXG4gICAgICAgIF9nbG9iYWwuV29ya2VyR2xvYmFsU2NvcGUgJiYgX2dsb2JhbCBpbnN0YW5jZW9mIF9nbG9iYWwuV29ya2VyR2xvYmFsU2NvcGUgJiZcbiAgICAgICAgW10uY29uY2F0KG5hdmlnYXRvci51c2VyQWdlbnQubWF0Y2goL1NhZmFyaVxcLyhcXGQqKS8pKVsxXSA8IDYwNCkge1xuICAgICAgICBkYi5faGFzR2V0QWxsID0gZmFsc2U7XG4gICAgfVxufVxuZnVuY3Rpb24gcGFyc2VJbmRleFN5bnRheChwcmltS2V5QW5kSW5kZXhlcykge1xuICAgIHJldHVybiBwcmltS2V5QW5kSW5kZXhlcy5zcGxpdCgnLCcpLm1hcCgoaW5kZXgsIGluZGV4TnVtKSA9PiB7XG4gICAgICAgIGluZGV4ID0gaW5kZXgudHJpbSgpO1xuICAgICAgICBjb25zdCBuYW1lID0gaW5kZXgucmVwbGFjZSgvKFsmKl18XFwrXFwrKS9nLCBcIlwiKTtcbiAgICAgICAgY29uc3Qga2V5UGF0aCA9IC9eXFxbLy50ZXN0KG5hbWUpID8gbmFtZS5tYXRjaCgvXlxcWyguKilcXF0kLylbMV0uc3BsaXQoJysnKSA6IG5hbWU7XG4gICAgICAgIHJldHVybiBjcmVhdGVJbmRleFNwZWMobmFtZSwga2V5UGF0aCB8fCBudWxsLCAvXFwmLy50ZXN0KGluZGV4KSwgL1xcKi8udGVzdChpbmRleCksIC9cXCtcXCsvLnRlc3QoaW5kZXgpLCBpc0FycmF5KGtleVBhdGgpLCBpbmRleE51bSA9PT0gMCk7XG4gICAgfSk7XG59XG5cbmNsYXNzIFZlcnNpb24ge1xuICAgIF9wYXJzZVN0b3Jlc1NwZWMoc3RvcmVzLCBvdXRTY2hlbWEpIHtcbiAgICAgICAga2V5cyhzdG9yZXMpLmZvckVhY2godGFibGVOYW1lID0+IHtcbiAgICAgICAgICAgIGlmIChzdG9yZXNbdGFibGVOYW1lXSAhPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgIHZhciBpbmRleGVzID0gcGFyc2VJbmRleFN5bnRheChzdG9yZXNbdGFibGVOYW1lXSk7XG4gICAgICAgICAgICAgICAgdmFyIHByaW1LZXkgPSBpbmRleGVzLnNoaWZ0KCk7XG4gICAgICAgICAgICAgICAgaWYgKHByaW1LZXkubXVsdGkpXG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlNjaGVtYShcIlByaW1hcnkga2V5IGNhbm5vdCBiZSBtdWx0aS12YWx1ZWRcIik7XG4gICAgICAgICAgICAgICAgaW5kZXhlcy5mb3JFYWNoKGlkeCA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmIChpZHguYXV0bylcbiAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlNjaGVtYShcIk9ubHkgcHJpbWFyeSBrZXkgY2FuIGJlIG1hcmtlZCBhcyBhdXRvSW5jcmVtZW50ICgrKylcIik7XG4gICAgICAgICAgICAgICAgICAgIGlmICghaWR4LmtleVBhdGgpXG4gICAgICAgICAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5TY2hlbWEoXCJJbmRleCBtdXN0IGhhdmUgYSBuYW1lIGFuZCBjYW5ub3QgYmUgYW4gZW1wdHkgc3RyaW5nXCIpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIG91dFNjaGVtYVt0YWJsZU5hbWVdID0gY3JlYXRlVGFibGVTY2hlbWEodGFibGVOYW1lLCBwcmltS2V5LCBpbmRleGVzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIHN0b3JlcyhzdG9yZXMpIHtcbiAgICAgICAgY29uc3QgZGIgPSB0aGlzLmRiO1xuICAgICAgICB0aGlzLl9jZmcuc3RvcmVzU291cmNlID0gdGhpcy5fY2ZnLnN0b3Jlc1NvdXJjZSA/XG4gICAgICAgICAgICBleHRlbmQodGhpcy5fY2ZnLnN0b3Jlc1NvdXJjZSwgc3RvcmVzKSA6XG4gICAgICAgICAgICBzdG9yZXM7XG4gICAgICAgIGNvbnN0IHZlcnNpb25zID0gZGIuX3ZlcnNpb25zO1xuICAgICAgICBjb25zdCBzdG9yZXNTcGVjID0ge307XG4gICAgICAgIGxldCBkYnNjaGVtYSA9IHt9O1xuICAgICAgICB2ZXJzaW9ucy5mb3JFYWNoKHZlcnNpb24gPT4ge1xuICAgICAgICAgICAgZXh0ZW5kKHN0b3Jlc1NwZWMsIHZlcnNpb24uX2NmZy5zdG9yZXNTb3VyY2UpO1xuICAgICAgICAgICAgZGJzY2hlbWEgPSAodmVyc2lvbi5fY2ZnLmRic2NoZW1hID0ge30pO1xuICAgICAgICAgICAgdmVyc2lvbi5fcGFyc2VTdG9yZXNTcGVjKHN0b3Jlc1NwZWMsIGRic2NoZW1hKTtcbiAgICAgICAgfSk7XG4gICAgICAgIGRiLl9kYlNjaGVtYSA9IGRic2NoZW1hO1xuICAgICAgICByZW1vdmVUYWJsZXNBcGkoZGIsIFtkYi5fYWxsVGFibGVzLCBkYiwgZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlXSk7XG4gICAgICAgIHNldEFwaU9uUGxhY2UoZGIsIFtkYi5fYWxsVGFibGVzLCBkYiwgZGIuVHJhbnNhY3Rpb24ucHJvdG90eXBlLCB0aGlzLl9jZmcudGFibGVzXSwga2V5cyhkYnNjaGVtYSksIGRic2NoZW1hKTtcbiAgICAgICAgZGIuX3N0b3JlTmFtZXMgPSBrZXlzKGRic2NoZW1hKTtcbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIHVwZ3JhZGUodXBncmFkZUZ1bmN0aW9uKSB7XG4gICAgICAgIHRoaXMuX2NmZy5jb250ZW50VXBncmFkZSA9IHByb21pc2FibGVDaGFpbih0aGlzLl9jZmcuY29udGVudFVwZ3JhZGUgfHwgbm9wLCB1cGdyYWRlRnVuY3Rpb24pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZVZlcnNpb25Db25zdHJ1Y3RvcihkYikge1xuICAgIHJldHVybiBtYWtlQ2xhc3NDb25zdHJ1Y3RvcihWZXJzaW9uLnByb3RvdHlwZSwgZnVuY3Rpb24gVmVyc2lvbih2ZXJzaW9uTnVtYmVyKSB7XG4gICAgICAgIHRoaXMuZGIgPSBkYjtcbiAgICAgICAgdGhpcy5fY2ZnID0ge1xuICAgICAgICAgICAgdmVyc2lvbjogdmVyc2lvbk51bWJlcixcbiAgICAgICAgICAgIHN0b3Jlc1NvdXJjZTogbnVsbCxcbiAgICAgICAgICAgIGRic2NoZW1hOiB7fSxcbiAgICAgICAgICAgIHRhYmxlczoge30sXG4gICAgICAgICAgICBjb250ZW50VXBncmFkZTogbnVsbFxuICAgICAgICB9O1xuICAgIH0pO1xufVxuXG5mdW5jdGlvbiBnZXREYk5hbWVzVGFibGUoaW5kZXhlZERCLCBJREJLZXlSYW5nZSkge1xuICAgIGxldCBkYk5hbWVzREIgPSBpbmRleGVkREJbXCJfZGJOYW1lc0RCXCJdO1xuICAgIGlmICghZGJOYW1lc0RCKSB7XG4gICAgICAgIGRiTmFtZXNEQiA9IGluZGV4ZWREQltcIl9kYk5hbWVzREJcIl0gPSBuZXcgRGV4aWUkMShEQk5BTUVTX0RCLCB7XG4gICAgICAgICAgICBhZGRvbnM6IFtdLFxuICAgICAgICAgICAgaW5kZXhlZERCLFxuICAgICAgICAgICAgSURCS2V5UmFuZ2UsXG4gICAgICAgIH0pO1xuICAgICAgICBkYk5hbWVzREIudmVyc2lvbigxKS5zdG9yZXMoeyBkYm5hbWVzOiBcIm5hbWVcIiB9KTtcbiAgICB9XG4gICAgcmV0dXJuIGRiTmFtZXNEQi50YWJsZShcImRibmFtZXNcIik7XG59XG5mdW5jdGlvbiBoYXNEYXRhYmFzZXNOYXRpdmUoaW5kZXhlZERCKSB7XG4gICAgcmV0dXJuIGluZGV4ZWREQiAmJiB0eXBlb2YgaW5kZXhlZERCLmRhdGFiYXNlcyA9PT0gXCJmdW5jdGlvblwiO1xufVxuZnVuY3Rpb24gZ2V0RGF0YWJhc2VOYW1lcyh7IGluZGV4ZWREQiwgSURCS2V5UmFuZ2UsIH0pIHtcbiAgICByZXR1cm4gaGFzRGF0YWJhc2VzTmF0aXZlKGluZGV4ZWREQilcbiAgICAgICAgPyBQcm9taXNlLnJlc29sdmUoaW5kZXhlZERCLmRhdGFiYXNlcygpKS50aGVuKChpbmZvcykgPT4gaW5mb3NcbiAgICAgICAgICAgIC5tYXAoKGluZm8pID0+IGluZm8ubmFtZSlcbiAgICAgICAgICAgIC5maWx0ZXIoKG5hbWUpID0+IG5hbWUgIT09IERCTkFNRVNfREIpKVxuICAgICAgICA6IGdldERiTmFtZXNUYWJsZShpbmRleGVkREIsIElEQktleVJhbmdlKS50b0NvbGxlY3Rpb24oKS5wcmltYXJ5S2V5cygpO1xufVxuZnVuY3Rpb24gX29uRGF0YWJhc2VDcmVhdGVkKHsgaW5kZXhlZERCLCBJREJLZXlSYW5nZSB9LCBuYW1lKSB7XG4gICAgIWhhc0RhdGFiYXNlc05hdGl2ZShpbmRleGVkREIpICYmXG4gICAgICAgIG5hbWUgIT09IERCTkFNRVNfREIgJiZcbiAgICAgICAgZ2V0RGJOYW1lc1RhYmxlKGluZGV4ZWREQiwgSURCS2V5UmFuZ2UpLnB1dCh7IG5hbWUgfSkuY2F0Y2gobm9wKTtcbn1cbmZ1bmN0aW9uIF9vbkRhdGFiYXNlRGVsZXRlZCh7IGluZGV4ZWREQiwgSURCS2V5UmFuZ2UgfSwgbmFtZSkge1xuICAgICFoYXNEYXRhYmFzZXNOYXRpdmUoaW5kZXhlZERCKSAmJlxuICAgICAgICBuYW1lICE9PSBEQk5BTUVTX0RCICYmXG4gICAgICAgIGdldERiTmFtZXNUYWJsZShpbmRleGVkREIsIElEQktleVJhbmdlKS5kZWxldGUobmFtZSkuY2F0Y2gobm9wKTtcbn1cblxuZnVuY3Rpb24gdmlwKGZuKSB7XG4gICAgcmV0dXJuIG5ld1Njb3BlKGZ1bmN0aW9uICgpIHtcbiAgICAgICAgUFNELmxldFRocm91Z2ggPSB0cnVlO1xuICAgICAgICByZXR1cm4gZm4oKTtcbiAgICB9KTtcbn1cblxuZnVuY3Rpb24gaWRiUmVhZHkoKSB7XG4gICAgdmFyIGlzU2FmYXJpID0gIW5hdmlnYXRvci51c2VyQWdlbnREYXRhICYmXG4gICAgICAgIC9TYWZhcmlcXC8vLnRlc3QobmF2aWdhdG9yLnVzZXJBZ2VudCkgJiZcbiAgICAgICAgIS9DaHJvbShlfGl1bSlcXC8vLnRlc3QobmF2aWdhdG9yLnVzZXJBZ2VudCk7XG4gICAgaWYgKCFpc1NhZmFyaSB8fCAhaW5kZXhlZERCLmRhdGFiYXNlcylcbiAgICAgICAgcmV0dXJuIFByb21pc2UucmVzb2x2ZSgpO1xuICAgIHZhciBpbnRlcnZhbElkO1xuICAgIHJldHVybiBuZXcgUHJvbWlzZShmdW5jdGlvbiAocmVzb2x2ZSkge1xuICAgICAgICB2YXIgdHJ5SWRiID0gZnVuY3Rpb24gKCkgeyByZXR1cm4gaW5kZXhlZERCLmRhdGFiYXNlcygpLmZpbmFsbHkocmVzb2x2ZSk7IH07XG4gICAgICAgIGludGVydmFsSWQgPSBzZXRJbnRlcnZhbCh0cnlJZGIsIDEwMCk7XG4gICAgICAgIHRyeUlkYigpO1xuICAgIH0pLmZpbmFsbHkoZnVuY3Rpb24gKCkgeyByZXR1cm4gY2xlYXJJbnRlcnZhbChpbnRlcnZhbElkKTsgfSk7XG59XG5cbmZ1bmN0aW9uIGRleGllT3BlbihkYikge1xuICAgIGNvbnN0IHN0YXRlID0gZGIuX3N0YXRlO1xuICAgIGNvbnN0IHsgaW5kZXhlZERCIH0gPSBkYi5fZGVwcztcbiAgICBpZiAoc3RhdGUuaXNCZWluZ09wZW5lZCB8fCBkYi5pZGJkYilcbiAgICAgICAgcmV0dXJuIHN0YXRlLmRiUmVhZHlQcm9taXNlLnRoZW4oKCkgPT4gc3RhdGUuZGJPcGVuRXJyb3IgP1xuICAgICAgICAgICAgcmVqZWN0aW9uKHN0YXRlLmRiT3BlbkVycm9yKSA6XG4gICAgICAgICAgICBkYik7XG4gICAgZGVidWcgJiYgKHN0YXRlLm9wZW5DYW5jZWxsZXIuX3N0YWNrSG9sZGVyID0gZ2V0RXJyb3JXaXRoU3RhY2soKSk7XG4gICAgc3RhdGUuaXNCZWluZ09wZW5lZCA9IHRydWU7XG4gICAgc3RhdGUuZGJPcGVuRXJyb3IgPSBudWxsO1xuICAgIHN0YXRlLm9wZW5Db21wbGV0ZSA9IGZhbHNlO1xuICAgIGNvbnN0IG9wZW5DYW5jZWxsZXIgPSBzdGF0ZS5vcGVuQ2FuY2VsbGVyO1xuICAgIGZ1bmN0aW9uIHRocm93SWZDYW5jZWxsZWQoKSB7XG4gICAgICAgIGlmIChzdGF0ZS5vcGVuQ2FuY2VsbGVyICE9PSBvcGVuQ2FuY2VsbGVyKVxuICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuRGF0YWJhc2VDbG9zZWQoJ2RiLm9wZW4oKSB3YXMgY2FuY2VsbGVkJyk7XG4gICAgfVxuICAgIGxldCByZXNvbHZlRGJSZWFkeSA9IHN0YXRlLmRiUmVhZHlSZXNvbHZlLFxuICAgIHVwZ3JhZGVUcmFuc2FjdGlvbiA9IG51bGwsIHdhc0NyZWF0ZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0cnlPcGVuREIgPSAoKSA9PiBuZXcgRGV4aWVQcm9taXNlKChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICAgICAgdGhyb3dJZkNhbmNlbGxlZCgpO1xuICAgICAgICBpZiAoIWluZGV4ZWREQilcbiAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLk1pc3NpbmdBUEkoKTtcbiAgICAgICAgY29uc3QgZGJOYW1lID0gZGIubmFtZTtcbiAgICAgICAgY29uc3QgcmVxID0gc3RhdGUuYXV0b1NjaGVtYSA/XG4gICAgICAgICAgICBpbmRleGVkREIub3BlbihkYk5hbWUpIDpcbiAgICAgICAgICAgIGluZGV4ZWREQi5vcGVuKGRiTmFtZSwgTWF0aC5yb3VuZChkYi52ZXJubyAqIDEwKSk7XG4gICAgICAgIGlmICghcmVxKVxuICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuTWlzc2luZ0FQSSgpO1xuICAgICAgICByZXEub25lcnJvciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3QpO1xuICAgICAgICByZXEub25ibG9ja2VkID0gd3JhcChkYi5fZmlyZU9uQmxvY2tlZCk7XG4gICAgICAgIHJlcS5vbnVwZ3JhZGVuZWVkZWQgPSB3cmFwKGUgPT4ge1xuICAgICAgICAgICAgdXBncmFkZVRyYW5zYWN0aW9uID0gcmVxLnRyYW5zYWN0aW9uO1xuICAgICAgICAgICAgaWYgKHN0YXRlLmF1dG9TY2hlbWEgJiYgIWRiLl9vcHRpb25zLmFsbG93RW1wdHlEQikge1xuICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gcHJldmVudERlZmF1bHQ7XG4gICAgICAgICAgICAgICAgdXBncmFkZVRyYW5zYWN0aW9uLmFib3J0KCk7XG4gICAgICAgICAgICAgICAgcmVxLnJlc3VsdC5jbG9zZSgpO1xuICAgICAgICAgICAgICAgIGNvbnN0IGRlbHJlcSA9IGluZGV4ZWREQi5kZWxldGVEYXRhYmFzZShkYk5hbWUpO1xuICAgICAgICAgICAgICAgIGRlbHJlcS5vbnN1Y2Nlc3MgPSBkZWxyZXEub25lcnJvciA9IHdyYXAoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICByZWplY3QobmV3IGV4Y2VwdGlvbnMuTm9TdWNoRGF0YWJhc2UoYERhdGFiYXNlICR7ZGJOYW1lfSBkb2VzbnQgZXhpc3RgKSk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICB1cGdyYWRlVHJhbnNhY3Rpb24ub25lcnJvciA9IGV2ZW50UmVqZWN0SGFuZGxlcihyZWplY3QpO1xuICAgICAgICAgICAgICAgIHZhciBvbGRWZXIgPSBlLm9sZFZlcnNpb24gPiBNYXRoLnBvdygyLCA2MikgPyAwIDogZS5vbGRWZXJzaW9uO1xuICAgICAgICAgICAgICAgIHdhc0NyZWF0ZWQgPSBvbGRWZXIgPCAxO1xuICAgICAgICAgICAgICAgIGRiLl9ub3ZpcC5pZGJkYiA9IHJlcS5yZXN1bHQ7XG4gICAgICAgICAgICAgICAgcnVuVXBncmFkZXJzKGRiLCBvbGRWZXIgLyAxMCwgdXBncmFkZVRyYW5zYWN0aW9uLCByZWplY3QpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9LCByZWplY3QpO1xuICAgICAgICByZXEub25zdWNjZXNzID0gd3JhcCgoKSA9PiB7XG4gICAgICAgICAgICB1cGdyYWRlVHJhbnNhY3Rpb24gPSBudWxsO1xuICAgICAgICAgICAgY29uc3QgaWRiZGIgPSBkYi5fbm92aXAuaWRiZGIgPSByZXEucmVzdWx0O1xuICAgICAgICAgICAgY29uc3Qgb2JqZWN0U3RvcmVOYW1lcyA9IHNsaWNlKGlkYmRiLm9iamVjdFN0b3JlTmFtZXMpO1xuICAgICAgICAgICAgaWYgKG9iamVjdFN0b3JlTmFtZXMubGVuZ3RoID4gMClcbiAgICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCB0bXBUcmFucyA9IGlkYmRiLnRyYW5zYWN0aW9uKHNhZmFyaU11bHRpU3RvcmVGaXgob2JqZWN0U3RvcmVOYW1lcyksICdyZWFkb25seScpO1xuICAgICAgICAgICAgICAgICAgICBpZiAoc3RhdGUuYXV0b1NjaGVtYSlcbiAgICAgICAgICAgICAgICAgICAgICAgIHJlYWRHbG9iYWxTY2hlbWEoZGIsIGlkYmRiLCB0bXBUcmFucyk7XG4gICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgYWRqdXN0VG9FeGlzdGluZ0luZGV4TmFtZXMoZGIsIGRiLl9kYlNjaGVtYSwgdG1wVHJhbnMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCF2ZXJpZnlJbnN0YWxsZWRTY2hlbWEoZGIsIHRtcFRyYW5zKSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihgRGV4aWUgU2NoZW1hRGlmZjogU2NoZW1hIHdhcyBleHRlbmRlZCB3aXRob3V0IGluY3JlYXNpbmcgdGhlIG51bWJlciBwYXNzZWQgdG8gZGIudmVyc2lvbigpLiBTb21lIHF1ZXJpZXMgbWF5IGZhaWwuYCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZ2VuZXJhdGVNaWRkbGV3YXJlU3RhY2tzKGRiLCB0bXBUcmFucyk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGNhdGNoIChlKSB7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29ubmVjdGlvbnMucHVzaChkYik7XG4gICAgICAgICAgICBpZGJkYi5vbnZlcnNpb25jaGFuZ2UgPSB3cmFwKGV2ID0+IHtcbiAgICAgICAgICAgICAgICBzdGF0ZS52Y0ZpcmVkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgICBkYi5vbihcInZlcnNpb25jaGFuZ2VcIikuZmlyZShldik7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlkYmRiLm9uY2xvc2UgPSB3cmFwKGV2ID0+IHtcbiAgICAgICAgICAgICAgICBkYi5vbihcImNsb3NlXCIpLmZpcmUoZXYpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBpZiAod2FzQ3JlYXRlZClcbiAgICAgICAgICAgICAgICBfb25EYXRhYmFzZUNyZWF0ZWQoZGIuX2RlcHMsIGRiTmFtZSk7XG4gICAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgIH0sIHJlamVjdCk7XG4gICAgfSkuY2F0Y2goZXJyID0+IHtcbiAgICAgICAgaWYgKGVyciAmJiBlcnIubmFtZSA9PT0gJ1Vua25vd25FcnJvcicgJiYgc3RhdGUuUFIxMzk4X21heExvb3AgPiAwKSB7XG4gICAgICAgICAgICBzdGF0ZS5QUjEzOThfbWF4TG9vcC0tO1xuICAgICAgICAgICAgY29uc29sZS53YXJuKCdEZXhpZTogV29ya2Fyb3VuZCBmb3IgQ2hyb21lIFVua25vd25FcnJvciBvbiBvcGVuKCknKTtcbiAgICAgICAgICAgIHJldHVybiB0cnlPcGVuREIoKTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVqZWN0KGVycik7XG4gICAgICAgIH1cbiAgICB9KTtcbiAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJhY2UoW1xuICAgICAgICBvcGVuQ2FuY2VsbGVyLFxuICAgICAgICAodHlwZW9mIG5hdmlnYXRvciA9PT0gJ3VuZGVmaW5lZCcgPyBEZXhpZVByb21pc2UucmVzb2x2ZSgpIDogaWRiUmVhZHkoKSkudGhlbih0cnlPcGVuREIpXG4gICAgXSkudGhlbigoKSA9PiB7XG4gICAgICAgIHRocm93SWZDYW5jZWxsZWQoKTtcbiAgICAgICAgc3RhdGUub25SZWFkeUJlaW5nRmlyZWQgPSBbXTtcbiAgICAgICAgcmV0dXJuIERleGllUHJvbWlzZS5yZXNvbHZlKHZpcCgoKSA9PiBkYi5vbi5yZWFkeS5maXJlKGRiLnZpcCkpKS50aGVuKGZ1bmN0aW9uIGZpcmVSZW1haW5kZXJzKCkge1xuICAgICAgICAgICAgaWYgKHN0YXRlLm9uUmVhZHlCZWluZ0ZpcmVkLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICBsZXQgcmVtYWluZGVycyA9IHN0YXRlLm9uUmVhZHlCZWluZ0ZpcmVkLnJlZHVjZShwcm9taXNhYmxlQ2hhaW4sIG5vcCk7XG4gICAgICAgICAgICAgICAgc3RhdGUub25SZWFkeUJlaW5nRmlyZWQgPSBbXTtcbiAgICAgICAgICAgICAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUodmlwKCgpID0+IHJlbWFpbmRlcnMoZGIudmlwKSkpLnRoZW4oZmlyZVJlbWFpbmRlcnMpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9KS5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgc3RhdGUub25SZWFkeUJlaW5nRmlyZWQgPSBudWxsO1xuICAgICAgICBzdGF0ZS5pc0JlaW5nT3BlbmVkID0gZmFsc2U7XG4gICAgfSkudGhlbigoKSA9PiB7XG4gICAgICAgIHJldHVybiBkYjtcbiAgICB9KS5jYXRjaChlcnIgPT4ge1xuICAgICAgICBzdGF0ZS5kYk9wZW5FcnJvciA9IGVycjtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHVwZ3JhZGVUcmFuc2FjdGlvbiAmJiB1cGdyYWRlVHJhbnNhY3Rpb24uYWJvcnQoKTtcbiAgICAgICAgfVxuICAgICAgICBjYXRjaCAoX2EpIHsgfVxuICAgICAgICBpZiAob3BlbkNhbmNlbGxlciA9PT0gc3RhdGUub3BlbkNhbmNlbGxlcikge1xuICAgICAgICAgICAgZGIuX2Nsb3NlKCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJlamVjdGlvbihlcnIpO1xuICAgIH0pLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICBzdGF0ZS5vcGVuQ29tcGxldGUgPSB0cnVlO1xuICAgICAgICByZXNvbHZlRGJSZWFkeSgpO1xuICAgIH0pO1xufVxuXG5mdW5jdGlvbiBhd2FpdEl0ZXJhdG9yKGl0ZXJhdG9yKSB7XG4gICAgdmFyIGNhbGxOZXh0ID0gcmVzdWx0ID0+IGl0ZXJhdG9yLm5leHQocmVzdWx0KSwgZG9UaHJvdyA9IGVycm9yID0+IGl0ZXJhdG9yLnRocm93KGVycm9yKSwgb25TdWNjZXNzID0gc3RlcChjYWxsTmV4dCksIG9uRXJyb3IgPSBzdGVwKGRvVGhyb3cpO1xuICAgIGZ1bmN0aW9uIHN0ZXAoZ2V0TmV4dCkge1xuICAgICAgICByZXR1cm4gKHZhbCkgPT4ge1xuICAgICAgICAgICAgdmFyIG5leHQgPSBnZXROZXh0KHZhbCksIHZhbHVlID0gbmV4dC52YWx1ZTtcbiAgICAgICAgICAgIHJldHVybiBuZXh0LmRvbmUgPyB2YWx1ZSA6XG4gICAgICAgICAgICAgICAgKCF2YWx1ZSB8fCB0eXBlb2YgdmFsdWUudGhlbiAhPT0gJ2Z1bmN0aW9uJyA/XG4gICAgICAgICAgICAgICAgICAgIGlzQXJyYXkodmFsdWUpID8gUHJvbWlzZS5hbGwodmFsdWUpLnRoZW4ob25TdWNjZXNzLCBvbkVycm9yKSA6IG9uU3VjY2Vzcyh2YWx1ZSkgOlxuICAgICAgICAgICAgICAgICAgICB2YWx1ZS50aGVuKG9uU3VjY2Vzcywgb25FcnJvcikpO1xuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gc3RlcChjYWxsTmV4dCkoKTtcbn1cblxuZnVuY3Rpb24gZXh0cmFjdFRyYW5zYWN0aW9uQXJncyhtb2RlLCBfdGFibGVBcmdzXywgc2NvcGVGdW5jKSB7XG4gICAgdmFyIGkgPSBhcmd1bWVudHMubGVuZ3RoO1xuICAgIGlmIChpIDwgMilcbiAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KFwiVG9vIGZldyBhcmd1bWVudHNcIik7XG4gICAgdmFyIGFyZ3MgPSBuZXcgQXJyYXkoaSAtIDEpO1xuICAgIHdoaWxlICgtLWkpXG4gICAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIHNjb3BlRnVuYyA9IGFyZ3MucG9wKCk7XG4gICAgdmFyIHRhYmxlcyA9IGZsYXR0ZW4oYXJncyk7XG4gICAgcmV0dXJuIFttb2RlLCB0YWJsZXMsIHNjb3BlRnVuY107XG59XG5mdW5jdGlvbiBlbnRlclRyYW5zYWN0aW9uU2NvcGUoZGIsIG1vZGUsIHN0b3JlTmFtZXMsIHBhcmVudFRyYW5zYWN0aW9uLCBzY29wZUZ1bmMpIHtcbiAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUoKS50aGVuKCgpID0+IHtcbiAgICAgICAgY29uc3QgdHJhbnNsZXNzID0gUFNELnRyYW5zbGVzcyB8fCBQU0Q7XG4gICAgICAgIGNvbnN0IHRyYW5zID0gZGIuX2NyZWF0ZVRyYW5zYWN0aW9uKG1vZGUsIHN0b3JlTmFtZXMsIGRiLl9kYlNjaGVtYSwgcGFyZW50VHJhbnNhY3Rpb24pO1xuICAgICAgICBjb25zdCB6b25lUHJvcHMgPSB7XG4gICAgICAgICAgICB0cmFuczogdHJhbnMsXG4gICAgICAgICAgICB0cmFuc2xlc3M6IHRyYW5zbGVzc1xuICAgICAgICB9O1xuICAgICAgICBpZiAocGFyZW50VHJhbnNhY3Rpb24pIHtcbiAgICAgICAgICAgIHRyYW5zLmlkYnRyYW5zID0gcGFyZW50VHJhbnNhY3Rpb24uaWRidHJhbnM7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHRyYW5zLmNyZWF0ZSgpO1xuICAgICAgICAgICAgICAgIGRiLl9zdGF0ZS5QUjEzOThfbWF4TG9vcCA9IDM7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXgpIHtcbiAgICAgICAgICAgICAgICBpZiAoZXgubmFtZSA9PT0gZXJybmFtZXMuSW52YWxpZFN0YXRlICYmIGRiLmlzT3BlbigpICYmIC0tZGIuX3N0YXRlLlBSMTM5OF9tYXhMb29wID4gMCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oJ0RleGllOiBOZWVkIHRvIHJlb3BlbiBkYicpO1xuICAgICAgICAgICAgICAgICAgICBkYi5fY2xvc2UoKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRiLm9wZW4oKS50aGVuKCgpID0+IGVudGVyVHJhbnNhY3Rpb25TY29wZShkYiwgbW9kZSwgc3RvcmVOYW1lcywgbnVsbCwgc2NvcGVGdW5jKSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24oZXgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHNjb3BlRnVuY0lzQXN5bmMgPSBpc0FzeW5jRnVuY3Rpb24oc2NvcGVGdW5jKTtcbiAgICAgICAgaWYgKHNjb3BlRnVuY0lzQXN5bmMpIHtcbiAgICAgICAgICAgIGluY3JlbWVudEV4cGVjdGVkQXdhaXRzKCk7XG4gICAgICAgIH1cbiAgICAgICAgbGV0IHJldHVyblZhbHVlO1xuICAgICAgICBjb25zdCBwcm9taXNlRm9sbG93ZWQgPSBEZXhpZVByb21pc2UuZm9sbG93KCgpID0+IHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlID0gc2NvcGVGdW5jLmNhbGwodHJhbnMsIHRyYW5zKTtcbiAgICAgICAgICAgIGlmIChyZXR1cm5WYWx1ZSkge1xuICAgICAgICAgICAgICAgIGlmIChzY29wZUZ1bmNJc0FzeW5jKSB7XG4gICAgICAgICAgICAgICAgICAgIHZhciBkZWNyZW1lbnRvciA9IGRlY3JlbWVudEV4cGVjdGVkQXdhaXRzLmJpbmQobnVsbCwgbnVsbCk7XG4gICAgICAgICAgICAgICAgICAgIHJldHVyblZhbHVlLnRoZW4oZGVjcmVtZW50b3IsIGRlY3JlbWVudG9yKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZWxzZSBpZiAodHlwZW9mIHJldHVyblZhbHVlLm5leHQgPT09ICdmdW5jdGlvbicgJiYgdHlwZW9mIHJldHVyblZhbHVlLnRocm93ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICAgICAgICAgIHJldHVyblZhbHVlID0gYXdhaXRJdGVyYXRvcihyZXR1cm5WYWx1ZSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICB9LCB6b25lUHJvcHMpO1xuICAgICAgICByZXR1cm4gKHJldHVyblZhbHVlICYmIHR5cGVvZiByZXR1cm5WYWx1ZS50aGVuID09PSAnZnVuY3Rpb24nID9cbiAgICAgICAgICAgIERleGllUHJvbWlzZS5yZXNvbHZlKHJldHVyblZhbHVlKS50aGVuKHggPT4gdHJhbnMuYWN0aXZlID9cbiAgICAgICAgICAgICAgICB4XG4gICAgICAgICAgICAgICAgOiByZWplY3Rpb24obmV3IGV4Y2VwdGlvbnMuUHJlbWF0dXJlQ29tbWl0KFwiVHJhbnNhY3Rpb24gY29tbWl0dGVkIHRvbyBlYXJseS4gU2VlIGh0dHA6Ly9iaXQubHkvMmtkY2tNblwiKSkpXG4gICAgICAgICAgICA6IHByb21pc2VGb2xsb3dlZC50aGVuKCgpID0+IHJldHVyblZhbHVlKSkudGhlbih4ID0+IHtcbiAgICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbilcbiAgICAgICAgICAgICAgICB0cmFucy5fcmVzb2x2ZSgpO1xuICAgICAgICAgICAgcmV0dXJuIHRyYW5zLl9jb21wbGV0aW9uLnRoZW4oKCkgPT4geCk7XG4gICAgICAgIH0pLmNhdGNoKGUgPT4ge1xuICAgICAgICAgICAgdHJhbnMuX3JlamVjdChlKTtcbiAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24oZSk7XG4gICAgICAgIH0pO1xuICAgIH0pO1xufVxuXG5mdW5jdGlvbiBwYWQoYSwgdmFsdWUsIGNvdW50KSB7XG4gICAgY29uc3QgcmVzdWx0ID0gaXNBcnJheShhKSA/IGEuc2xpY2UoKSA6IFthXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyArK2kpXG4gICAgICAgIHJlc3VsdC5wdXNoKHZhbHVlKTtcbiAgICByZXR1cm4gcmVzdWx0O1xufVxuZnVuY3Rpb24gY3JlYXRlVmlydHVhbEluZGV4TWlkZGxld2FyZShkb3duKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgICAgLi4uZG93bixcbiAgICAgICAgdGFibGUodGFibGVOYW1lKSB7XG4gICAgICAgICAgICBjb25zdCB0YWJsZSA9IGRvd24udGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgICAgIGNvbnN0IHsgc2NoZW1hIH0gPSB0YWJsZTtcbiAgICAgICAgICAgIGNvbnN0IGluZGV4TG9va3VwID0ge307XG4gICAgICAgICAgICBjb25zdCBhbGxWaXJ0dWFsSW5kZXhlcyA9IFtdO1xuICAgICAgICAgICAgZnVuY3Rpb24gYWRkVmlydHVhbEluZGV4ZXMoa2V5UGF0aCwga2V5VGFpbCwgbG93TGV2ZWxJbmRleCkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGtleVBhdGhBbGlhcyA9IGdldEtleVBhdGhBbGlhcyhrZXlQYXRoKTtcbiAgICAgICAgICAgICAgICBjb25zdCBpbmRleExpc3QgPSAoaW5kZXhMb29rdXBba2V5UGF0aEFsaWFzXSA9IGluZGV4TG9va3VwW2tleVBhdGhBbGlhc10gfHwgW10pO1xuICAgICAgICAgICAgICAgIGNvbnN0IGtleUxlbmd0aCA9IGtleVBhdGggPT0gbnVsbCA/IDAgOiB0eXBlb2Yga2V5UGF0aCA9PT0gJ3N0cmluZycgPyAxIDoga2V5UGF0aC5sZW5ndGg7XG4gICAgICAgICAgICAgICAgY29uc3QgaXNWaXJ0dWFsID0ga2V5VGFpbCA+IDA7XG4gICAgICAgICAgICAgICAgY29uc3QgdmlydHVhbEluZGV4ID0ge1xuICAgICAgICAgICAgICAgICAgICAuLi5sb3dMZXZlbEluZGV4LFxuICAgICAgICAgICAgICAgICAgICBpc1ZpcnR1YWwsXG4gICAgICAgICAgICAgICAgICAgIGtleVRhaWwsXG4gICAgICAgICAgICAgICAgICAgIGtleUxlbmd0aCxcbiAgICAgICAgICAgICAgICAgICAgZXh0cmFjdEtleTogZ2V0S2V5RXh0cmFjdG9yKGtleVBhdGgpLFxuICAgICAgICAgICAgICAgICAgICB1bmlxdWU6ICFpc1ZpcnR1YWwgJiYgbG93TGV2ZWxJbmRleC51bmlxdWVcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgIGluZGV4TGlzdC5wdXNoKHZpcnR1YWxJbmRleCk7XG4gICAgICAgICAgICAgICAgaWYgKCF2aXJ0dWFsSW5kZXguaXNQcmltYXJ5S2V5KSB7XG4gICAgICAgICAgICAgICAgICAgIGFsbFZpcnR1YWxJbmRleGVzLnB1c2godmlydHVhbEluZGV4KTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKGtleUxlbmd0aCA+IDEpIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgdmlydHVhbEtleVBhdGggPSBrZXlMZW5ndGggPT09IDIgP1xuICAgICAgICAgICAgICAgICAgICAgICAga2V5UGF0aFswXSA6XG4gICAgICAgICAgICAgICAgICAgICAgICBrZXlQYXRoLnNsaWNlKDAsIGtleUxlbmd0aCAtIDEpO1xuICAgICAgICAgICAgICAgICAgICBhZGRWaXJ0dWFsSW5kZXhlcyh2aXJ0dWFsS2V5UGF0aCwga2V5VGFpbCArIDEsIGxvd0xldmVsSW5kZXgpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBpbmRleExpc3Quc29ydCgoYSwgYikgPT4gYS5rZXlUYWlsIC0gYi5rZXlUYWlsKTtcbiAgICAgICAgICAgICAgICByZXR1cm4gdmlydHVhbEluZGV4O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgcHJpbWFyeUtleSA9IGFkZFZpcnR1YWxJbmRleGVzKHNjaGVtYS5wcmltYXJ5S2V5LmtleVBhdGgsIDAsIHNjaGVtYS5wcmltYXJ5S2V5KTtcbiAgICAgICAgICAgIGluZGV4TG9va3VwW1wiOmlkXCJdID0gW3ByaW1hcnlLZXldO1xuICAgICAgICAgICAgZm9yIChjb25zdCBpbmRleCBvZiBzY2hlbWEuaW5kZXhlcykge1xuICAgICAgICAgICAgICAgIGFkZFZpcnR1YWxJbmRleGVzKGluZGV4LmtleVBhdGgsIDAsIGluZGV4KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGZ1bmN0aW9uIGZpbmRCZXN0SW5kZXgoa2V5UGF0aCkge1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGluZGV4TG9va3VwW2dldEtleVBhdGhBbGlhcyhrZXlQYXRoKV07XG4gICAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdCAmJiByZXN1bHRbMF07XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBmdW5jdGlvbiB0cmFuc2xhdGVSYW5nZShyYW5nZSwga2V5VGFpbCkge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIHR5cGU6IHJhbmdlLnR5cGUgPT09IDEgID9cbiAgICAgICAgICAgICAgICAgICAgICAgIDIgIDpcbiAgICAgICAgICAgICAgICAgICAgICAgIHJhbmdlLnR5cGUsXG4gICAgICAgICAgICAgICAgICAgIGxvd2VyOiBwYWQocmFuZ2UubG93ZXIsIHJhbmdlLmxvd2VyT3BlbiA/IGRvd24uTUFYX0tFWSA6IGRvd24uTUlOX0tFWSwga2V5VGFpbCksXG4gICAgICAgICAgICAgICAgICAgIGxvd2VyT3BlbjogdHJ1ZSxcbiAgICAgICAgICAgICAgICAgICAgdXBwZXI6IHBhZChyYW5nZS51cHBlciwgcmFuZ2UudXBwZXJPcGVuID8gZG93bi5NSU5fS0VZIDogZG93bi5NQVhfS0VZLCBrZXlUYWlsKSxcbiAgICAgICAgICAgICAgICAgICAgdXBwZXJPcGVuOiB0cnVlXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGZ1bmN0aW9uIHRyYW5zbGF0ZVJlcXVlc3QocmVxKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgaW5kZXggPSByZXEucXVlcnkuaW5kZXg7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGluZGV4LmlzVmlydHVhbCA/IHtcbiAgICAgICAgICAgICAgICAgICAgLi4ucmVxLFxuICAgICAgICAgICAgICAgICAgICBxdWVyeToge1xuICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXgsXG4gICAgICAgICAgICAgICAgICAgICAgICByYW5nZTogdHJhbnNsYXRlUmFuZ2UocmVxLnF1ZXJ5LnJhbmdlLCBpbmRleC5rZXlUYWlsKVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSA6IHJlcTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IHtcbiAgICAgICAgICAgICAgICAuLi50YWJsZSxcbiAgICAgICAgICAgICAgICBzY2hlbWE6IHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc2NoZW1hLFxuICAgICAgICAgICAgICAgICAgICBwcmltYXJ5S2V5LFxuICAgICAgICAgICAgICAgICAgICBpbmRleGVzOiBhbGxWaXJ0dWFsSW5kZXhlcyxcbiAgICAgICAgICAgICAgICAgICAgZ2V0SW5kZXhCeUtleVBhdGg6IGZpbmRCZXN0SW5kZXhcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIGNvdW50KHJlcSkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGUuY291bnQodHJhbnNsYXRlUmVxdWVzdChyZXEpKTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIHF1ZXJ5KHJlcSkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGUucXVlcnkodHJhbnNsYXRlUmVxdWVzdChyZXEpKTtcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIG9wZW5DdXJzb3IocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHsga2V5VGFpbCwgaXNWaXJ0dWFsLCBrZXlMZW5ndGggfSA9IHJlcS5xdWVyeS5pbmRleDtcbiAgICAgICAgICAgICAgICAgICAgaWYgKCFpc1ZpcnR1YWwpXG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGUub3BlbkN1cnNvcihyZXEpO1xuICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbiBjcmVhdGVWaXJ0dWFsQ3Vyc29yKGN1cnNvcikge1xuICAgICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb24gX2NvbnRpbnVlKGtleSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleSAhPSBudWxsID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3Vyc29yLmNvbnRpbnVlKHBhZChrZXksIHJlcS5yZXZlcnNlID8gZG93bi5NQVhfS0VZIDogZG93bi5NSU5fS0VZLCBrZXlUYWlsKSkgOlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEudW5pcXVlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZShjdXJzb3Iua2V5LnNsaWNlKDAsIGtleUxlbmd0aClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuY29uY2F0KHJlcS5yZXZlcnNlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyBkb3duLk1JTl9LRVlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6IGRvd24uTUFYX0tFWSwga2V5VGFpbCkpIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZSgpO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgdmlydHVhbEN1cnNvciA9IE9iamVjdC5jcmVhdGUoY3Vyc29yLCB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29udGludWU6IHsgdmFsdWU6IF9jb250aW51ZSB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlUHJpbWFyeUtleToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZShrZXksIHByaW1hcnlLZXkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1cnNvci5jb250aW51ZVByaW1hcnlLZXkocGFkKGtleSwgZG93bi5NQVhfS0VZLCBrZXlUYWlsKSwgcHJpbWFyeUtleSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaW1hcnlLZXk6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0KCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGN1cnNvci5wcmltYXJ5S2V5O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXk6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0KCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3Qga2V5ID0gY3Vyc29yLmtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBrZXlMZW5ndGggPT09IDEgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleVswXSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5LnNsaWNlKDAsIGtleUxlbmd0aCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGdldCgpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBjdXJzb3IudmFsdWU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB2aXJ0dWFsQ3Vyc29yO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZS5vcGVuQ3Vyc29yKHRyYW5zbGF0ZVJlcXVlc3QocmVxKSlcbiAgICAgICAgICAgICAgICAgICAgICAgIC50aGVuKGN1cnNvciA9PiBjdXJzb3IgJiYgY3JlYXRlVmlydHVhbEN1cnNvcihjdXJzb3IpKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgICAgfVxuICAgIH07XG59XG5jb25zdCB2aXJ0dWFsSW5kZXhNaWRkbGV3YXJlID0ge1xuICAgIHN0YWNrOiBcImRiY29yZVwiLFxuICAgIG5hbWU6IFwiVmlydHVhbEluZGV4TWlkZGxld2FyZVwiLFxuICAgIGxldmVsOiAxLFxuICAgIGNyZWF0ZTogY3JlYXRlVmlydHVhbEluZGV4TWlkZGxld2FyZVxufTtcblxuZnVuY3Rpb24gZ2V0T2JqZWN0RGlmZihhLCBiLCBydiwgcHJmeCkge1xuICAgIHJ2ID0gcnYgfHwge307XG4gICAgcHJmeCA9IHByZnggfHwgJyc7XG4gICAga2V5cyhhKS5mb3JFYWNoKChwcm9wKSA9PiB7XG4gICAgICAgIGlmICghaGFzT3duKGIsIHByb3ApKSB7XG4gICAgICAgICAgICBydltwcmZ4ICsgcHJvcF0gPSB1bmRlZmluZWQ7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICB2YXIgYXAgPSBhW3Byb3BdLCBicCA9IGJbcHJvcF07XG4gICAgICAgICAgICBpZiAodHlwZW9mIGFwID09PSAnb2JqZWN0JyAmJiB0eXBlb2YgYnAgPT09ICdvYmplY3QnICYmIGFwICYmIGJwKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYXBUeXBlTmFtZSA9IHRvU3RyaW5nVGFnKGFwKTtcbiAgICAgICAgICAgICAgICBjb25zdCBicFR5cGVOYW1lID0gdG9TdHJpbmdUYWcoYnApO1xuICAgICAgICAgICAgICAgIGlmIChhcFR5cGVOYW1lICE9PSBicFR5cGVOYW1lKSB7XG4gICAgICAgICAgICAgICAgICAgIHJ2W3ByZnggKyBwcm9wXSA9IGJbcHJvcF07XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2UgaWYgKGFwVHlwZU5hbWUgPT09ICdPYmplY3QnKSB7XG4gICAgICAgICAgICAgICAgICAgIGdldE9iamVjdERpZmYoYXAsIGJwLCBydiwgcHJmeCArIHByb3AgKyAnLicpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbHNlIGlmIChhcCAhPT0gYnApIHtcbiAgICAgICAgICAgICAgICAgICAgcnZbcHJmeCArIHByb3BdID0gYltwcm9wXTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIGlmIChhcCAhPT0gYnApXG4gICAgICAgICAgICAgICAgcnZbcHJmeCArIHByb3BdID0gYltwcm9wXTtcbiAgICAgICAgfVxuICAgIH0pO1xuICAgIGtleXMoYikuZm9yRWFjaCgocHJvcCkgPT4ge1xuICAgICAgICBpZiAoIWhhc093bihhLCBwcm9wKSkge1xuICAgICAgICAgICAgcnZbcHJmeCArIHByb3BdID0gYltwcm9wXTtcbiAgICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiBydjtcbn1cblxuZnVuY3Rpb24gZ2V0RWZmZWN0aXZlS2V5cyhwcmltYXJ5S2V5LCByZXEpIHtcbiAgICBpZiAocmVxLnR5cGUgPT09ICdkZWxldGUnKVxuICAgICAgICByZXR1cm4gcmVxLmtleXM7XG4gICAgcmV0dXJuIHJlcS5rZXlzIHx8IHJlcS52YWx1ZXMubWFwKHByaW1hcnlLZXkuZXh0cmFjdEtleSk7XG59XG5cbmNvbnN0IGhvb2tzTWlkZGxld2FyZSA9IHtcbiAgICBzdGFjazogXCJkYmNvcmVcIixcbiAgICBuYW1lOiBcIkhvb2tzTWlkZGxld2FyZVwiLFxuICAgIGxldmVsOiAyLFxuICAgIGNyZWF0ZTogKGRvd25Db3JlKSA9PiAoe1xuICAgICAgICAuLi5kb3duQ29yZSxcbiAgICAgICAgdGFibGUodGFibGVOYW1lKSB7XG4gICAgICAgICAgICBjb25zdCBkb3duVGFibGUgPSBkb3duQ29yZS50YWJsZSh0YWJsZU5hbWUpO1xuICAgICAgICAgICAgY29uc3QgeyBwcmltYXJ5S2V5IH0gPSBkb3duVGFibGUuc2NoZW1hO1xuICAgICAgICAgICAgY29uc3QgdGFibGVNaWRkbGV3YXJlID0ge1xuICAgICAgICAgICAgICAgIC4uLmRvd25UYWJsZSxcbiAgICAgICAgICAgICAgICBtdXRhdGUocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGR4VHJhbnMgPSBQU0QudHJhbnM7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHsgZGVsZXRpbmcsIGNyZWF0aW5nLCB1cGRhdGluZyB9ID0gZHhUcmFucy50YWJsZSh0YWJsZU5hbWUpLmhvb2s7XG4gICAgICAgICAgICAgICAgICAgIHN3aXRjaCAocmVxLnR5cGUpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNhc2UgJ2FkZCc6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGNyZWF0aW5nLmZpcmUgPT09IG5vcClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGR4VHJhbnMuX3Byb21pc2UoJ3JlYWR3cml0ZScsICgpID0+IGFkZFB1dE9yRGVsZXRlKHJlcSksIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY2FzZSAncHV0JzpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoY3JlYXRpbmcuZmlyZSA9PT0gbm9wICYmIHVwZGF0aW5nLmZpcmUgPT09IG5vcClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGR4VHJhbnMuX3Byb21pc2UoJ3JlYWR3cml0ZScsICgpID0+IGFkZFB1dE9yRGVsZXRlKHJlcSksIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY2FzZSAnZGVsZXRlJzpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoZGVsZXRpbmcuZmlyZSA9PT0gbm9wKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZHhUcmFucy5fcHJvbWlzZSgncmVhZHdyaXRlJywgKCkgPT4gYWRkUHV0T3JEZWxldGUocmVxKSwgdHJ1ZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBjYXNlICdkZWxldGVSYW5nZSc6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGRlbGV0aW5nLmZpcmUgPT09IG5vcClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGR4VHJhbnMuX3Byb21pc2UoJ3JlYWR3cml0ZScsICgpID0+IGRlbGV0ZVJhbmdlKHJlcSksIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBkb3duVGFibGUubXV0YXRlKHJlcSk7XG4gICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uIGFkZFB1dE9yRGVsZXRlKHJlcSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZHhUcmFucyA9IFBTRC50cmFucztcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGtleXMgPSByZXEua2V5cyB8fCBnZXRFZmZlY3RpdmVLZXlzKHByaW1hcnlLZXksIHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoIWtleXMpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKFwiS2V5cyBtaXNzaW5nXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmVxID0gcmVxLnR5cGUgPT09ICdhZGQnIHx8IHJlcS50eXBlID09PSAncHV0JyA/XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgeyAuLi5yZXEsIGtleXMgfSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgeyAuLi5yZXEgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXEudHlwZSAhPT0gJ2RlbGV0ZScpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLnZhbHVlcyA9IFsuLi5yZXEudmFsdWVzXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXEua2V5cylcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEua2V5cyA9IFsuLi5yZXEua2V5c107XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZ2V0RXhpc3RpbmdWYWx1ZXMoZG93blRhYmxlLCByZXEsIGtleXMpLnRoZW4oZXhpc3RpbmdWYWx1ZXMgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGNvbnRleHRzID0ga2V5cy5tYXAoKGtleSwgaSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBleGlzdGluZ1ZhbHVlID0gZXhpc3RpbmdWYWx1ZXNbaV07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGN0eCA9IHsgb25lcnJvcjogbnVsbCwgb25zdWNjZXNzOiBudWxsIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXEudHlwZSA9PT0gJ2RlbGV0ZScpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbGV0aW5nLmZpcmUuY2FsbChjdHgsIGtleSwgZXhpc3RpbmdWYWx1ZSwgZHhUcmFucyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAocmVxLnR5cGUgPT09ICdhZGQnIHx8IGV4aXN0aW5nVmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZ2VuZXJhdGVkUHJpbWFyeUtleSA9IGNyZWF0aW5nLmZpcmUuY2FsbChjdHgsIGtleSwgcmVxLnZhbHVlc1tpXSwgZHhUcmFucyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoa2V5ID09IG51bGwgJiYgZ2VuZXJhdGVkUHJpbWFyeUtleSAhPSBudWxsKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAga2V5ID0gZ2VuZXJhdGVkUHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEua2V5c1tpXSA9IGtleTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIXByaW1hcnlLZXkub3V0Ym91bmQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2V0QnlLZXlQYXRoKHJlcS52YWx1ZXNbaV0sIHByaW1hcnlLZXkua2V5UGF0aCwga2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBvYmplY3REaWZmID0gZ2V0T2JqZWN0RGlmZihleGlzdGluZ1ZhbHVlLCByZXEudmFsdWVzW2ldKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGFkZGl0aW9uYWxDaGFuZ2VzID0gdXBkYXRpbmcuZmlyZS5jYWxsKGN0eCwgb2JqZWN0RGlmZiwga2V5LCBleGlzdGluZ1ZhbHVlLCBkeFRyYW5zKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChhZGRpdGlvbmFsQ2hhbmdlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHJlcXVlc3RlZFZhbHVlID0gcmVxLnZhbHVlc1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBPYmplY3Qua2V5cyhhZGRpdGlvbmFsQ2hhbmdlcykuZm9yRWFjaChrZXlQYXRoID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKGhhc093bihyZXF1ZXN0ZWRWYWx1ZSwga2V5UGF0aCkpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlcXVlc3RlZFZhbHVlW2tleVBhdGhdID0gYWRkaXRpb25hbENoYW5nZXNba2V5UGF0aF07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXRCeUtleVBhdGgocmVxdWVzdGVkVmFsdWUsIGtleVBhdGgsIGFkZGl0aW9uYWxDaGFuZ2VzW2tleVBhdGhdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBjdHg7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRvd25UYWJsZS5tdXRhdGUocmVxKS50aGVuKCh7IGZhaWx1cmVzLCByZXN1bHRzLCBudW1GYWlsdXJlcywgbGFzdFJlc3VsdCB9KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwga2V5cy5sZW5ndGg7ICsraSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcHJpbUtleSA9IHJlc3VsdHMgPyByZXN1bHRzW2ldIDoga2V5c1tpXTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGN0eCA9IGNvbnRleHRzW2ldO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHByaW1LZXkgPT0gbnVsbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5vbmVycm9yICYmIGN0eC5vbmVycm9yKGZhaWx1cmVzW2ldKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN0eC5vbnN1Y2Nlc3MgJiYgY3R4Lm9uc3VjY2VzcyhyZXEudHlwZSA9PT0gJ3B1dCcgJiYgZXhpc3RpbmdWYWx1ZXNbaV0gP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEudmFsdWVzW2ldIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpbUtleVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHsgZmFpbHVyZXMsIHJlc3VsdHMsIG51bUZhaWx1cmVzLCBsYXN0UmVzdWx0IH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfSkuY2F0Y2goZXJyb3IgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb250ZXh0cy5mb3JFYWNoKGN0eCA9PiBjdHgub25lcnJvciAmJiBjdHgub25lcnJvcihlcnJvcikpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QoZXJyb3IpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb24gZGVsZXRlUmFuZ2UocmVxKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gZGVsZXRlTmV4dENodW5rKHJlcS50cmFucywgcmVxLnJhbmdlLCAxMDAwMCk7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb24gZGVsZXRlTmV4dENodW5rKHRyYW5zLCByYW5nZSwgbGltaXQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBkb3duVGFibGUucXVlcnkoeyB0cmFucywgdmFsdWVzOiBmYWxzZSwgcXVlcnk6IHsgaW5kZXg6IHByaW1hcnlLZXksIHJhbmdlIH0sIGxpbWl0IH0pXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgLnRoZW4oKHsgcmVzdWx0IH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gYWRkUHV0T3JEZWxldGUoeyB0eXBlOiAnZGVsZXRlJywga2V5czogcmVzdWx0LCB0cmFucyB9KS50aGVuKHJlcyA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXMubnVtRmFpbHVyZXMgPiAwKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIFByb21pc2UucmVqZWN0KHJlcy5mYWlsdXJlc1swXSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXN1bHQubGVuZ3RoIDwgbGltaXQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB7IGZhaWx1cmVzOiBbXSwgbnVtRmFpbHVyZXM6IDAsIGxhc3RSZXN1bHQ6IHVuZGVmaW5lZCB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGRlbGV0ZU5leHRDaHVuayh0cmFucywgeyAuLi5yYW5nZSwgbG93ZXI6IHJlc3VsdFtyZXN1bHQubGVuZ3RoIC0gMV0sIGxvd2VyT3BlbjogdHJ1ZSB9LCBsaW1pdCk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIHJldHVybiB0YWJsZU1pZGRsZXdhcmU7XG4gICAgICAgIH0sXG4gICAgfSlcbn07XG5mdW5jdGlvbiBnZXRFeGlzdGluZ1ZhbHVlcyh0YWJsZSwgcmVxLCBlZmZlY3RpdmVLZXlzKSB7XG4gICAgcmV0dXJuIHJlcS50eXBlID09PSBcImFkZFwiXG4gICAgICAgID8gUHJvbWlzZS5yZXNvbHZlKFtdKVxuICAgICAgICA6IHRhYmxlLmdldE1hbnkoeyB0cmFuczogcmVxLnRyYW5zLCBrZXlzOiBlZmZlY3RpdmVLZXlzLCBjYWNoZTogXCJpbW11dGFibGVcIiB9KTtcbn1cblxuZnVuY3Rpb24gZ2V0RnJvbVRyYW5zYWN0aW9uQ2FjaGUoa2V5cywgY2FjaGUsIGNsb25lKSB7XG4gICAgdHJ5IHtcbiAgICAgICAgaWYgKCFjYWNoZSlcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICBpZiAoY2FjaGUua2V5cy5sZW5ndGggPCBrZXlzLmxlbmd0aClcbiAgICAgICAgICAgIHJldHVybiBudWxsO1xuICAgICAgICBjb25zdCByZXN1bHQgPSBbXTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDAsIGogPSAwOyBpIDwgY2FjaGUua2V5cy5sZW5ndGggJiYgaiA8IGtleXMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgIGlmIChjbXAoY2FjaGUua2V5c1tpXSwga2V5c1tqXSkgIT09IDApXG4gICAgICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgICByZXN1bHQucHVzaChjbG9uZSA/IGRlZXBDbG9uZShjYWNoZS52YWx1ZXNbaV0pIDogY2FjaGUudmFsdWVzW2ldKTtcbiAgICAgICAgICAgICsrajtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gcmVzdWx0Lmxlbmd0aCA9PT0ga2V5cy5sZW5ndGggPyByZXN1bHQgOiBudWxsO1xuICAgIH1cbiAgICBjYXRjaCAoX2EpIHtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxufVxuY29uc3QgY2FjaGVFeGlzdGluZ1ZhbHVlc01pZGRsZXdhcmUgPSB7XG4gICAgc3RhY2s6IFwiZGJjb3JlXCIsXG4gICAgbGV2ZWw6IC0xLFxuICAgIGNyZWF0ZTogKGNvcmUpID0+IHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHRhYmxlOiAodGFibGVOYW1lKSA9PiB7XG4gICAgICAgICAgICAgICAgY29uc3QgdGFibGUgPSBjb3JlLnRhYmxlKHRhYmxlTmFtZSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4udGFibGUsXG4gICAgICAgICAgICAgICAgICAgIGdldE1hbnk6IChyZXEpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICghcmVxLmNhY2hlKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlLmdldE1hbnkocmVxKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGNhY2hlZFJlc3VsdCA9IGdldEZyb21UcmFuc2FjdGlvbkNhY2hlKHJlcS5rZXlzLCByZXEudHJhbnNbXCJfY2FjaGVcIl0sIHJlcS5jYWNoZSA9PT0gXCJjbG9uZVwiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChjYWNoZWRSZXN1bHQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gRGV4aWVQcm9taXNlLnJlc29sdmUoY2FjaGVkUmVzdWx0KTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZS5nZXRNYW55KHJlcSkudGhlbigocmVzKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmVxLnRyYW5zW1wiX2NhY2hlXCJdID0ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBrZXlzOiByZXEua2V5cyxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVzOiByZXEuY2FjaGUgPT09IFwiY2xvbmVcIiA/IGRlZXBDbG9uZShyZXMpIDogcmVzLFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICBtdXRhdGU6IChyZXEpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChyZXEudHlwZSAhPT0gXCJhZGRcIilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEudHJhbnNbXCJfY2FjaGVcIl0gPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlLm11dGF0ZShyZXEpO1xuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgIH0sXG59O1xuXG5mdW5jdGlvbiBpc0VtcHR5UmFuZ2Uobm9kZSkge1xuICAgIHJldHVybiAhKFwiZnJvbVwiIGluIG5vZGUpO1xufVxuY29uc3QgUmFuZ2VTZXQgPSBmdW5jdGlvbiAoZnJvbU9yVHJlZSwgdG8pIHtcbiAgICBpZiAodGhpcykge1xuICAgICAgICBleHRlbmQodGhpcywgYXJndW1lbnRzLmxlbmd0aCA/IHsgZDogMSwgZnJvbTogZnJvbU9yVHJlZSwgdG86IGFyZ3VtZW50cy5sZW5ndGggPiAxID8gdG8gOiBmcm9tT3JUcmVlIH0gOiB7IGQ6IDAgfSk7XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICBjb25zdCBydiA9IG5ldyBSYW5nZVNldCgpO1xuICAgICAgICBpZiAoZnJvbU9yVHJlZSAmJiAoXCJkXCIgaW4gZnJvbU9yVHJlZSkpIHtcbiAgICAgICAgICAgIGV4dGVuZChydiwgZnJvbU9yVHJlZSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHJ2O1xuICAgIH1cbn07XG5wcm9wcyhSYW5nZVNldC5wcm90b3R5cGUsIHtcbiAgICBhZGQocmFuZ2VTZXQpIHtcbiAgICAgICAgbWVyZ2VSYW5nZXModGhpcywgcmFuZ2VTZXQpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9LFxuICAgIGFkZEtleShrZXkpIHtcbiAgICAgICAgYWRkUmFuZ2UodGhpcywga2V5LCBrZXkpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9LFxuICAgIGFkZEtleXMoa2V5cykge1xuICAgICAgICBrZXlzLmZvckVhY2goa2V5ID0+IGFkZFJhbmdlKHRoaXMsIGtleSwga2V5KSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH0sXG4gICAgW2l0ZXJhdG9yU3ltYm9sXSgpIHtcbiAgICAgICAgcmV0dXJuIGdldFJhbmdlU2V0SXRlcmF0b3IodGhpcyk7XG4gICAgfVxufSk7XG5mdW5jdGlvbiBhZGRSYW5nZSh0YXJnZXQsIGZyb20sIHRvKSB7XG4gICAgY29uc3QgZGlmZiA9IGNtcChmcm9tLCB0byk7XG4gICAgaWYgKGlzTmFOKGRpZmYpKVxuICAgICAgICByZXR1cm47XG4gICAgaWYgKGRpZmYgPiAwKVxuICAgICAgICB0aHJvdyBSYW5nZUVycm9yKCk7XG4gICAgaWYgKGlzRW1wdHlSYW5nZSh0YXJnZXQpKVxuICAgICAgICByZXR1cm4gZXh0ZW5kKHRhcmdldCwgeyBmcm9tLCB0bywgZDogMSB9KTtcbiAgICBjb25zdCBsZWZ0ID0gdGFyZ2V0Lmw7XG4gICAgY29uc3QgcmlnaHQgPSB0YXJnZXQucjtcbiAgICBpZiAoY21wKHRvLCB0YXJnZXQuZnJvbSkgPCAwKSB7XG4gICAgICAgIGxlZnRcbiAgICAgICAgICAgID8gYWRkUmFuZ2UobGVmdCwgZnJvbSwgdG8pXG4gICAgICAgICAgICA6ICh0YXJnZXQubCA9IHsgZnJvbSwgdG8sIGQ6IDEsIGw6IG51bGwsIHI6IG51bGwgfSk7XG4gICAgICAgIHJldHVybiByZWJhbGFuY2UodGFyZ2V0KTtcbiAgICB9XG4gICAgaWYgKGNtcChmcm9tLCB0YXJnZXQudG8pID4gMCkge1xuICAgICAgICByaWdodFxuICAgICAgICAgICAgPyBhZGRSYW5nZShyaWdodCwgZnJvbSwgdG8pXG4gICAgICAgICAgICA6ICh0YXJnZXQuciA9IHsgZnJvbSwgdG8sIGQ6IDEsIGw6IG51bGwsIHI6IG51bGwgfSk7XG4gICAgICAgIHJldHVybiByZWJhbGFuY2UodGFyZ2V0KTtcbiAgICB9XG4gICAgaWYgKGNtcChmcm9tLCB0YXJnZXQuZnJvbSkgPCAwKSB7XG4gICAgICAgIHRhcmdldC5mcm9tID0gZnJvbTtcbiAgICAgICAgdGFyZ2V0LmwgPSBudWxsO1xuICAgICAgICB0YXJnZXQuZCA9IHJpZ2h0ID8gcmlnaHQuZCArIDEgOiAxO1xuICAgIH1cbiAgICBpZiAoY21wKHRvLCB0YXJnZXQudG8pID4gMCkge1xuICAgICAgICB0YXJnZXQudG8gPSB0bztcbiAgICAgICAgdGFyZ2V0LnIgPSBudWxsO1xuICAgICAgICB0YXJnZXQuZCA9IHRhcmdldC5sID8gdGFyZ2V0LmwuZCArIDEgOiAxO1xuICAgIH1cbiAgICBjb25zdCByaWdodFdhc0N1dE9mZiA9ICF0YXJnZXQucjtcbiAgICBpZiAobGVmdCAmJiAhdGFyZ2V0LmwpIHtcbiAgICAgICAgbWVyZ2VSYW5nZXModGFyZ2V0LCBsZWZ0KTtcbiAgICB9XG4gICAgaWYgKHJpZ2h0ICYmIHJpZ2h0V2FzQ3V0T2ZmKSB7XG4gICAgICAgIG1lcmdlUmFuZ2VzKHRhcmdldCwgcmlnaHQpO1xuICAgIH1cbn1cbmZ1bmN0aW9uIG1lcmdlUmFuZ2VzKHRhcmdldCwgbmV3U2V0KSB7XG4gICAgZnVuY3Rpb24gX2FkZFJhbmdlU2V0KHRhcmdldCwgeyBmcm9tLCB0bywgbCwgciB9KSB7XG4gICAgICAgIGFkZFJhbmdlKHRhcmdldCwgZnJvbSwgdG8pO1xuICAgICAgICBpZiAobClcbiAgICAgICAgICAgIF9hZGRSYW5nZVNldCh0YXJnZXQsIGwpO1xuICAgICAgICBpZiAocilcbiAgICAgICAgICAgIF9hZGRSYW5nZVNldCh0YXJnZXQsIHIpO1xuICAgIH1cbiAgICBpZiAoIWlzRW1wdHlSYW5nZShuZXdTZXQpKVxuICAgICAgICBfYWRkUmFuZ2VTZXQodGFyZ2V0LCBuZXdTZXQpO1xufVxuZnVuY3Rpb24gcmFuZ2VzT3ZlcmxhcChyYW5nZVNldDEsIHJhbmdlU2V0Mikge1xuICAgIGNvbnN0IGkxID0gZ2V0UmFuZ2VTZXRJdGVyYXRvcihyYW5nZVNldDIpO1xuICAgIGxldCBuZXh0UmVzdWx0MSA9IGkxLm5leHQoKTtcbiAgICBpZiAobmV4dFJlc3VsdDEuZG9uZSlcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIGxldCBhID0gbmV4dFJlc3VsdDEudmFsdWU7XG4gICAgY29uc3QgaTIgPSBnZXRSYW5nZVNldEl0ZXJhdG9yKHJhbmdlU2V0MSk7XG4gICAgbGV0IG5leHRSZXN1bHQyID0gaTIubmV4dChhLmZyb20pO1xuICAgIGxldCBiID0gbmV4dFJlc3VsdDIudmFsdWU7XG4gICAgd2hpbGUgKCFuZXh0UmVzdWx0MS5kb25lICYmICFuZXh0UmVzdWx0Mi5kb25lKSB7XG4gICAgICAgIGlmIChjbXAoYi5mcm9tLCBhLnRvKSA8PSAwICYmIGNtcChiLnRvLCBhLmZyb20pID49IDApXG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgY21wKGEuZnJvbSwgYi5mcm9tKSA8IDBcbiAgICAgICAgICAgID8gKGEgPSAobmV4dFJlc3VsdDEgPSBpMS5uZXh0KGIuZnJvbSkpLnZhbHVlKVxuICAgICAgICAgICAgOiAoYiA9IChuZXh0UmVzdWx0MiA9IGkyLm5leHQoYS5mcm9tKSkudmFsdWUpO1xuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG59XG5mdW5jdGlvbiBnZXRSYW5nZVNldEl0ZXJhdG9yKG5vZGUpIHtcbiAgICBsZXQgc3RhdGUgPSBpc0VtcHR5UmFuZ2Uobm9kZSkgPyBudWxsIDogeyBzOiAwLCBuOiBub2RlIH07XG4gICAgcmV0dXJuIHtcbiAgICAgICAgbmV4dChrZXkpIHtcbiAgICAgICAgICAgIGNvbnN0IGtleVByb3ZpZGVkID0gYXJndW1lbnRzLmxlbmd0aCA+IDA7XG4gICAgICAgICAgICB3aGlsZSAoc3RhdGUpIHtcbiAgICAgICAgICAgICAgICBzd2l0Y2ggKHN0YXRlLnMpIHtcbiAgICAgICAgICAgICAgICAgICAgY2FzZSAwOlxuICAgICAgICAgICAgICAgICAgICAgICAgc3RhdGUucyA9IDE7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoa2V5UHJvdmlkZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aGlsZSAoc3RhdGUubi5sICYmIGNtcChrZXksIHN0YXRlLm4uZnJvbSkgPCAwKVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZSA9IHsgdXA6IHN0YXRlLCBuOiBzdGF0ZS5uLmwsIHM6IDEgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdoaWxlIChzdGF0ZS5uLmwpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlID0geyB1cDogc3RhdGUsIG46IHN0YXRlLm4ubCwgczogMSB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBjYXNlIDE6XG4gICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZS5zID0gMjtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmICgha2V5UHJvdmlkZWQgfHwgY21wKGtleSwgc3RhdGUubi50bykgPD0gMClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4geyB2YWx1ZTogc3RhdGUubiwgZG9uZTogZmFsc2UgfTtcbiAgICAgICAgICAgICAgICAgICAgY2FzZSAyOlxuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHN0YXRlLm4ucikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlLnMgPSAzO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlID0geyB1cDogc3RhdGUsIG46IHN0YXRlLm4uciwgczogMCB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICBjYXNlIDM6XG4gICAgICAgICAgICAgICAgICAgICAgICBzdGF0ZSA9IHN0YXRlLnVwO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB7IGRvbmU6IHRydWUgfTtcbiAgICAgICAgfSxcbiAgICB9O1xufVxuZnVuY3Rpb24gcmViYWxhbmNlKHRhcmdldCkge1xuICAgIHZhciBfYSwgX2I7XG4gICAgY29uc3QgZGlmZiA9ICgoKF9hID0gdGFyZ2V0LnIpID09PSBudWxsIHx8IF9hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYS5kKSB8fCAwKSAtICgoKF9iID0gdGFyZ2V0LmwpID09PSBudWxsIHx8IF9iID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYi5kKSB8fCAwKTtcbiAgICBjb25zdCByID0gZGlmZiA+IDEgPyBcInJcIiA6IGRpZmYgPCAtMSA/IFwibFwiIDogXCJcIjtcbiAgICBpZiAocikge1xuICAgICAgICBjb25zdCBsID0gciA9PT0gXCJyXCIgPyBcImxcIiA6IFwiclwiO1xuICAgICAgICBjb25zdCByb290Q2xvbmUgPSB7IC4uLnRhcmdldCB9O1xuICAgICAgICBjb25zdCBvbGRSb290UmlnaHQgPSB0YXJnZXRbcl07XG4gICAgICAgIHRhcmdldC5mcm9tID0gb2xkUm9vdFJpZ2h0LmZyb207XG4gICAgICAgIHRhcmdldC50byA9IG9sZFJvb3RSaWdodC50bztcbiAgICAgICAgdGFyZ2V0W3JdID0gb2xkUm9vdFJpZ2h0W3JdO1xuICAgICAgICByb290Q2xvbmVbcl0gPSBvbGRSb290UmlnaHRbbF07XG4gICAgICAgIHRhcmdldFtsXSA9IHJvb3RDbG9uZTtcbiAgICAgICAgcm9vdENsb25lLmQgPSBjb21wdXRlRGVwdGgocm9vdENsb25lKTtcbiAgICB9XG4gICAgdGFyZ2V0LmQgPSBjb21wdXRlRGVwdGgodGFyZ2V0KTtcbn1cbmZ1bmN0aW9uIGNvbXB1dGVEZXB0aCh7IHIsIGwgfSkge1xuICAgIHJldHVybiAociA/IChsID8gTWF0aC5tYXgoci5kLCBsLmQpIDogci5kKSA6IGwgPyBsLmQgOiAwKSArIDE7XG59XG5cbmNvbnN0IG9ic2VydmFiaWxpdHlNaWRkbGV3YXJlID0ge1xuICAgIHN0YWNrOiBcImRiY29yZVwiLFxuICAgIGxldmVsOiAwLFxuICAgIGNyZWF0ZTogKGNvcmUpID0+IHtcbiAgICAgICAgY29uc3QgZGJOYW1lID0gY29yZS5zY2hlbWEubmFtZTtcbiAgICAgICAgY29uc3QgRlVMTF9SQU5HRSA9IG5ldyBSYW5nZVNldChjb3JlLk1JTl9LRVksIGNvcmUuTUFYX0tFWSk7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAuLi5jb3JlLFxuICAgICAgICAgICAgdGFibGU6ICh0YWJsZU5hbWUpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCB0YWJsZSA9IGNvcmUudGFibGUodGFibGVOYW1lKTtcbiAgICAgICAgICAgICAgICBjb25zdCB7IHNjaGVtYSB9ID0gdGFibGU7XG4gICAgICAgICAgICAgICAgY29uc3QgeyBwcmltYXJ5S2V5IH0gPSBzY2hlbWE7XG4gICAgICAgICAgICAgICAgY29uc3QgeyBleHRyYWN0S2V5LCBvdXRib3VuZCB9ID0gcHJpbWFyeUtleTtcbiAgICAgICAgICAgICAgICBjb25zdCB0YWJsZUNsb25lID0ge1xuICAgICAgICAgICAgICAgICAgICAuLi50YWJsZSxcbiAgICAgICAgICAgICAgICAgICAgbXV0YXRlOiAocmVxKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCB0cmFucyA9IHJlcS50cmFucztcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IG11dGF0ZWRQYXJ0cyA9IHRyYW5zLm11dGF0ZWRQYXJ0cyB8fCAodHJhbnMubXV0YXRlZFBhcnRzID0ge30pO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZ2V0UmFuZ2VTZXQgPSAoaW5kZXhOYW1lKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcGFydCA9IGBpZGI6Ly8ke2RiTmFtZX0vJHt0YWJsZU5hbWV9LyR7aW5kZXhOYW1lfWA7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIChtdXRhdGVkUGFydHNbcGFydF0gfHxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKG11dGF0ZWRQYXJ0c1twYXJ0XSA9IG5ldyBSYW5nZVNldCgpKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgcGtSYW5nZVNldCA9IGdldFJhbmdlU2V0KFwiXCIpO1xuICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZGVsc1JhbmdlU2V0ID0gZ2V0UmFuZ2VTZXQoXCI6ZGVsc1wiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHsgdHlwZSB9ID0gcmVxO1xuICAgICAgICAgICAgICAgICAgICAgICAgbGV0IFtrZXlzLCBuZXdPYmpzXSA9IHJlcS50eXBlID09PSBcImRlbGV0ZVJhbmdlXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFtyZXEucmFuZ2VdXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgOiByZXEudHlwZSA9PT0gXCJkZWxldGVcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFtyZXEua2V5c11cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiByZXEudmFsdWVzLmxlbmd0aCA8IDUwXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IFtbXSwgcmVxLnZhbHVlc11cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDogW107XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBvbGRDYWNoZSA9IHJlcS50cmFuc1tcIl9jYWNoZVwiXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiB0YWJsZS5tdXRhdGUocmVxKS50aGVuKChyZXMpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoaXNBcnJheShrZXlzKSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSAhPT0gXCJkZWxldGVcIilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleXMgPSByZXMucmVzdWx0cztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGtSYW5nZVNldC5hZGRLZXlzKGtleXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBvbGRPYmpzID0gZ2V0RnJvbVRyYW5zYWN0aW9uQ2FjaGUoa2V5cywgb2xkQ2FjaGUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAoIW9sZE9ianMgJiYgdHlwZSAhPT0gXCJhZGRcIikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsc1JhbmdlU2V0LmFkZEtleXMoa2V5cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgKG9sZE9ianMgfHwgbmV3T2Jqcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdHJhY2tBZmZlY3RlZEluZGV4ZXMoZ2V0UmFuZ2VTZXQsIHNjaGVtYSwgb2xkT2JqcywgbmV3T2Jqcyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAoa2V5cykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCByYW5nZSA9IHsgZnJvbToga2V5cy5sb3dlciwgdG86IGtleXMudXBwZXIgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVsc1JhbmdlU2V0LmFkZChyYW5nZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBrUmFuZ2VTZXQuYWRkKHJhbmdlKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHBrUmFuZ2VTZXQuYWRkKEZVTExfUkFOR0UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxzUmFuZ2VTZXQuYWRkKEZVTExfUkFOR0UpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzY2hlbWEuaW5kZXhlcy5mb3JFYWNoKGlkeCA9PiBnZXRSYW5nZVNldChpZHgubmFtZSkuYWRkKEZVTExfUkFOR0UpKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICAgICAgY29uc3QgZ2V0UmFuZ2UgPSAoeyBxdWVyeTogeyBpbmRleCwgcmFuZ2UgfSwgfSkgPT4ge1xuICAgICAgICAgICAgICAgICAgICB2YXIgX2EsIF9iO1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gW1xuICAgICAgICAgICAgICAgICAgICAgICAgaW5kZXgsXG4gICAgICAgICAgICAgICAgICAgICAgICBuZXcgUmFuZ2VTZXQoKF9hID0gcmFuZ2UubG93ZXIpICE9PSBudWxsICYmIF9hICE9PSB2b2lkIDAgPyBfYSA6IGNvcmUuTUlOX0tFWSwgKF9iID0gcmFuZ2UudXBwZXIpICE9PSBudWxsICYmIF9iICE9PSB2b2lkIDAgPyBfYiA6IGNvcmUuTUFYX0tFWSksXG4gICAgICAgICAgICAgICAgICAgIF07XG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICBjb25zdCByZWFkU3Vic2NyaWJlcnMgPSB7XG4gICAgICAgICAgICAgICAgICAgIGdldDogKHJlcSkgPT4gW3ByaW1hcnlLZXksIG5ldyBSYW5nZVNldChyZXEua2V5KV0sXG4gICAgICAgICAgICAgICAgICAgIGdldE1hbnk6IChyZXEpID0+IFtwcmltYXJ5S2V5LCBuZXcgUmFuZ2VTZXQoKS5hZGRLZXlzKHJlcS5rZXlzKV0sXG4gICAgICAgICAgICAgICAgICAgIGNvdW50OiBnZXRSYW5nZSxcbiAgICAgICAgICAgICAgICAgICAgcXVlcnk6IGdldFJhbmdlLFxuICAgICAgICAgICAgICAgICAgICBvcGVuQ3Vyc29yOiBnZXRSYW5nZSxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgIGtleXMocmVhZFN1YnNjcmliZXJzKS5mb3JFYWNoKG1ldGhvZCA9PiB7XG4gICAgICAgICAgICAgICAgICAgIHRhYmxlQ2xvbmVbbWV0aG9kXSA9IGZ1bmN0aW9uIChyZXEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHsgc3Vic2NyIH0gPSBQU0Q7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoc3Vic2NyKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZ2V0UmFuZ2VTZXQgPSAoaW5kZXhOYW1lKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHBhcnQgPSBgaWRiOi8vJHtkYk5hbWV9LyR7dGFibGVOYW1lfS8ke2luZGV4TmFtZX1gO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gKHN1YnNjcltwYXJ0XSB8fFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgKHN1YnNjcltwYXJ0XSA9IG5ldyBSYW5nZVNldCgpKSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwa1JhbmdlU2V0ID0gZ2V0UmFuZ2VTZXQoXCJcIik7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3QgZGVsc1JhbmdlU2V0ID0gZ2V0UmFuZ2VTZXQoXCI6ZGVsc1wiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBbcXVlcmllZEluZGV4LCBxdWVyaWVkUmFuZ2VzXSA9IHJlYWRTdWJzY3JpYmVyc1ttZXRob2RdKHJlcSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZ2V0UmFuZ2VTZXQocXVlcmllZEluZGV4Lm5hbWUgfHwgXCJcIikuYWRkKHF1ZXJpZWRSYW5nZXMpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmICghcXVlcmllZEluZGV4LmlzUHJpbWFyeUtleSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAobWV0aG9kID09PSBcImNvdW50XCIpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbHNSYW5nZVNldC5hZGQoRlVMTF9SQU5HRSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBrZXlzUHJvbWlzZSA9IG1ldGhvZCA9PT0gXCJxdWVyeVwiICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgb3V0Ym91bmQgJiZcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXEudmFsdWVzICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGFibGUucXVlcnkoe1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5yZXEsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlczogZmFsc2UsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm4gdGFibGVbbWV0aG9kXS5hcHBseSh0aGlzLCBhcmd1bWVudHMpLnRoZW4oKHJlcykgPT4ge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGlmIChtZXRob2QgPT09IFwicXVlcnlcIikge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob3V0Ym91bmQgJiYgcmVxLnZhbHVlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIGtleXNQcm9taXNlLnRoZW4oKHsgcmVzdWx0OiByZXN1bHRpbmdLZXlzIH0pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwa1JhbmdlU2V0LmFkZEtleXMocmVzdWx0aW5nS2V5cyk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IHBLZXlzID0gcmVxLnZhbHVlc1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPyByZXMucmVzdWx0Lm1hcChleHRyYWN0S2V5KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgOiByZXMucmVzdWx0O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAocmVxLnZhbHVlcykge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGtSYW5nZVNldC5hZGRLZXlzKHBLZXlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlbHNSYW5nZVNldC5hZGRLZXlzKHBLZXlzKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlbHNlIGlmIChtZXRob2QgPT09IFwib3BlbkN1cnNvclwiKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGN1cnNvciA9IHJlcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY29uc3Qgd2FudFZhbHVlcyA9IHJlcS52YWx1ZXM7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiAoY3Vyc29yICYmXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBPYmplY3QuY3JlYXRlKGN1cnNvciwge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGtleToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXQoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxzUmFuZ2VTZXQuYWRkS2V5KGN1cnNvci5wcmltYXJ5S2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBjdXJzb3Iua2V5O1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpbWFyeUtleToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXQoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwa2V5ID0gY3Vyc29yLnByaW1hcnlLZXk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkZWxzUmFuZ2VTZXQuYWRkS2V5KHBrZXkpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHBrZXk7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZToge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBnZXQoKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3YW50VmFsdWVzICYmIHBrUmFuZ2VTZXQuYWRkS2V5KGN1cnNvci5wcmltYXJ5S2V5KTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBjdXJzb3IudmFsdWU7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcztcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHRhYmxlW21ldGhvZF0uYXBwbHkodGhpcywgYXJndW1lbnRzKTtcbiAgICAgICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgICAgICByZXR1cm4gdGFibGVDbG9uZTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH07XG4gICAgfSxcbn07XG5mdW5jdGlvbiB0cmFja0FmZmVjdGVkSW5kZXhlcyhnZXRSYW5nZVNldCwgc2NoZW1hLCBvbGRPYmpzLCBuZXdPYmpzKSB7XG4gICAgZnVuY3Rpb24gYWRkQWZmZWN0ZWRJbmRleChpeCkge1xuICAgICAgICBjb25zdCByYW5nZVNldCA9IGdldFJhbmdlU2V0KGl4Lm5hbWUgfHwgXCJcIik7XG4gICAgICAgIGZ1bmN0aW9uIGV4dHJhY3RLZXkob2JqKSB7XG4gICAgICAgICAgICByZXR1cm4gb2JqICE9IG51bGwgPyBpeC5leHRyYWN0S2V5KG9iaikgOiBudWxsO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGFkZEtleU9yS2V5cyA9IChrZXkpID0+IGl4Lm11bHRpRW50cnkgJiYgaXNBcnJheShrZXkpXG4gICAgICAgICAgICA/IGtleS5mb3JFYWNoKGtleSA9PiByYW5nZVNldC5hZGRLZXkoa2V5KSlcbiAgICAgICAgICAgIDogcmFuZ2VTZXQuYWRkS2V5KGtleSk7XG4gICAgICAgIChvbGRPYmpzIHx8IG5ld09ianMpLmZvckVhY2goKF8sIGkpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IG9sZEtleSA9IG9sZE9ianMgJiYgZXh0cmFjdEtleShvbGRPYmpzW2ldKTtcbiAgICAgICAgICAgIGNvbnN0IG5ld0tleSA9IG5ld09ianMgJiYgZXh0cmFjdEtleShuZXdPYmpzW2ldKTtcbiAgICAgICAgICAgIGlmIChjbXAob2xkS2V5LCBuZXdLZXkpICE9PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKG9sZEtleSAhPSBudWxsKVxuICAgICAgICAgICAgICAgICAgICBhZGRLZXlPcktleXMob2xkS2V5KTtcbiAgICAgICAgICAgICAgICBpZiAobmV3S2V5ICE9IG51bGwpXG4gICAgICAgICAgICAgICAgICAgIGFkZEtleU9yS2V5cyhuZXdLZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICB9XG4gICAgc2NoZW1hLmluZGV4ZXMuZm9yRWFjaChhZGRBZmZlY3RlZEluZGV4KTtcbn1cblxuY2xhc3MgRGV4aWUkMSB7XG4gICAgY29uc3RydWN0b3IobmFtZSwgb3B0aW9ucykge1xuICAgICAgICB0aGlzLl9taWRkbGV3YXJlcyA9IHt9O1xuICAgICAgICB0aGlzLnZlcm5vID0gMDtcbiAgICAgICAgY29uc3QgZGVwcyA9IERleGllJDEuZGVwZW5kZW5jaWVzO1xuICAgICAgICB0aGlzLl9vcHRpb25zID0gb3B0aW9ucyA9IHtcbiAgICAgICAgICAgIGFkZG9uczogRGV4aWUkMS5hZGRvbnMsXG4gICAgICAgICAgICBhdXRvT3BlbjogdHJ1ZSxcbiAgICAgICAgICAgIGluZGV4ZWREQjogZGVwcy5pbmRleGVkREIsXG4gICAgICAgICAgICBJREJLZXlSYW5nZTogZGVwcy5JREJLZXlSYW5nZSxcbiAgICAgICAgICAgIC4uLm9wdGlvbnNcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5fZGVwcyA9IHtcbiAgICAgICAgICAgIGluZGV4ZWREQjogb3B0aW9ucy5pbmRleGVkREIsXG4gICAgICAgICAgICBJREJLZXlSYW5nZTogb3B0aW9ucy5JREJLZXlSYW5nZVxuICAgICAgICB9O1xuICAgICAgICBjb25zdCB7IGFkZG9ucywgfSA9IG9wdGlvbnM7XG4gICAgICAgIHRoaXMuX2RiU2NoZW1hID0ge307XG4gICAgICAgIHRoaXMuX3ZlcnNpb25zID0gW107XG4gICAgICAgIHRoaXMuX3N0b3JlTmFtZXMgPSBbXTtcbiAgICAgICAgdGhpcy5fYWxsVGFibGVzID0ge307XG4gICAgICAgIHRoaXMuaWRiZGIgPSBudWxsO1xuICAgICAgICB0aGlzLl9ub3ZpcCA9IHRoaXM7XG4gICAgICAgIGNvbnN0IHN0YXRlID0ge1xuICAgICAgICAgICAgZGJPcGVuRXJyb3I6IG51bGwsXG4gICAgICAgICAgICBpc0JlaW5nT3BlbmVkOiBmYWxzZSxcbiAgICAgICAgICAgIG9uUmVhZHlCZWluZ0ZpcmVkOiBudWxsLFxuICAgICAgICAgICAgb3BlbkNvbXBsZXRlOiBmYWxzZSxcbiAgICAgICAgICAgIGRiUmVhZHlSZXNvbHZlOiBub3AsXG4gICAgICAgICAgICBkYlJlYWR5UHJvbWlzZTogbnVsbCxcbiAgICAgICAgICAgIGNhbmNlbE9wZW46IG5vcCxcbiAgICAgICAgICAgIG9wZW5DYW5jZWxsZXI6IG51bGwsXG4gICAgICAgICAgICBhdXRvU2NoZW1hOiB0cnVlLFxuICAgICAgICAgICAgUFIxMzk4X21heExvb3A6IDNcbiAgICAgICAgfTtcbiAgICAgICAgc3RhdGUuZGJSZWFkeVByb21pc2UgPSBuZXcgRGV4aWVQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgc3RhdGUuZGJSZWFkeVJlc29sdmUgPSByZXNvbHZlO1xuICAgICAgICB9KTtcbiAgICAgICAgc3RhdGUub3BlbkNhbmNlbGxlciA9IG5ldyBEZXhpZVByb21pc2UoKF8sIHJlamVjdCkgPT4ge1xuICAgICAgICAgICAgc3RhdGUuY2FuY2VsT3BlbiA9IHJlamVjdDtcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuX3N0YXRlID0gc3RhdGU7XG4gICAgICAgIHRoaXMubmFtZSA9IG5hbWU7XG4gICAgICAgIHRoaXMub24gPSBFdmVudHModGhpcywgXCJwb3B1bGF0ZVwiLCBcImJsb2NrZWRcIiwgXCJ2ZXJzaW9uY2hhbmdlXCIsIFwiY2xvc2VcIiwgeyByZWFkeTogW3Byb21pc2FibGVDaGFpbiwgbm9wXSB9KTtcbiAgICAgICAgdGhpcy5vbi5yZWFkeS5zdWJzY3JpYmUgPSBvdmVycmlkZSh0aGlzLm9uLnJlYWR5LnN1YnNjcmliZSwgc3Vic2NyaWJlID0+IHtcbiAgICAgICAgICAgIHJldHVybiAoc3Vic2NyaWJlciwgYlN0aWNreSkgPT4ge1xuICAgICAgICAgICAgICAgIERleGllJDEudmlwKCgpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgc3RhdGUgPSB0aGlzLl9zdGF0ZTtcbiAgICAgICAgICAgICAgICAgICAgaWYgKHN0YXRlLm9wZW5Db21wbGV0ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKCFzdGF0ZS5kYk9wZW5FcnJvcilcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBEZXhpZVByb21pc2UucmVzb2x2ZSgpLnRoZW4oc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoYlN0aWNreSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdWJzY3JpYmUoc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZWxzZSBpZiAoc3RhdGUub25SZWFkeUJlaW5nRmlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHN0YXRlLm9uUmVhZHlCZWluZ0ZpcmVkLnB1c2goc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoYlN0aWNreSlcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzdWJzY3JpYmUoc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzdWJzY3JpYmUoc3Vic2NyaWJlcik7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBkYiA9IHRoaXM7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAoIWJTdGlja3kpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3Vic2NyaWJlKGZ1bmN0aW9uIHVuc3Vic2NyaWJlKCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBkYi5vbi5yZWFkeS51bnN1YnNjcmliZShzdWJzY3JpYmVyKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZGIub24ucmVhZHkudW5zdWJzY3JpYmUodW5zdWJzY3JpYmUpO1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9O1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5Db2xsZWN0aW9uID0gY3JlYXRlQ29sbGVjdGlvbkNvbnN0cnVjdG9yKHRoaXMpO1xuICAgICAgICB0aGlzLlRhYmxlID0gY3JlYXRlVGFibGVDb25zdHJ1Y3Rvcih0aGlzKTtcbiAgICAgICAgdGhpcy5UcmFuc2FjdGlvbiA9IGNyZWF0ZVRyYW5zYWN0aW9uQ29uc3RydWN0b3IodGhpcyk7XG4gICAgICAgIHRoaXMuVmVyc2lvbiA9IGNyZWF0ZVZlcnNpb25Db25zdHJ1Y3Rvcih0aGlzKTtcbiAgICAgICAgdGhpcy5XaGVyZUNsYXVzZSA9IGNyZWF0ZVdoZXJlQ2xhdXNlQ29uc3RydWN0b3IodGhpcyk7XG4gICAgICAgIHRoaXMub24oXCJ2ZXJzaW9uY2hhbmdlXCIsIGV2ID0+IHtcbiAgICAgICAgICAgIGlmIChldi5uZXdWZXJzaW9uID4gMClcbiAgICAgICAgICAgICAgICBjb25zb2xlLndhcm4oYEFub3RoZXIgY29ubmVjdGlvbiB3YW50cyB0byB1cGdyYWRlIGRhdGFiYXNlICcke3RoaXMubmFtZX0nLiBDbG9zaW5nIGRiIG5vdyB0byByZXN1bWUgdGhlIHVwZ3JhZGUuYCk7XG4gICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgY29uc29sZS53YXJuKGBBbm90aGVyIGNvbm5lY3Rpb24gd2FudHMgdG8gZGVsZXRlIGRhdGFiYXNlICcke3RoaXMubmFtZX0nLiBDbG9zaW5nIGRiIG5vdyB0byByZXN1bWUgdGhlIGRlbGV0ZSByZXF1ZXN0LmApO1xuICAgICAgICAgICAgdGhpcy5jbG9zZSgpO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5vbihcImJsb2NrZWRcIiwgZXYgPT4ge1xuICAgICAgICAgICAgaWYgKCFldi5uZXdWZXJzaW9uIHx8IGV2Lm5ld1ZlcnNpb24gPCBldi5vbGRWZXJzaW9uKVxuICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihgRGV4aWUuZGVsZXRlKCcke3RoaXMubmFtZX0nKSB3YXMgYmxvY2tlZGApO1xuICAgICAgICAgICAgZWxzZVxuICAgICAgICAgICAgICAgIGNvbnNvbGUud2FybihgVXBncmFkZSAnJHt0aGlzLm5hbWV9JyBibG9ja2VkIGJ5IG90aGVyIGNvbm5lY3Rpb24gaG9sZGluZyB2ZXJzaW9uICR7ZXYub2xkVmVyc2lvbiAvIDEwfWApO1xuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5fbWF4S2V5ID0gZ2V0TWF4S2V5KG9wdGlvbnMuSURCS2V5UmFuZ2UpO1xuICAgICAgICB0aGlzLl9jcmVhdGVUcmFuc2FjdGlvbiA9IChtb2RlLCBzdG9yZU5hbWVzLCBkYnNjaGVtYSwgcGFyZW50VHJhbnNhY3Rpb24pID0+IG5ldyB0aGlzLlRyYW5zYWN0aW9uKG1vZGUsIHN0b3JlTmFtZXMsIGRic2NoZW1hLCB0aGlzLl9vcHRpb25zLmNocm9tZVRyYW5zYWN0aW9uRHVyYWJpbGl0eSwgcGFyZW50VHJhbnNhY3Rpb24pO1xuICAgICAgICB0aGlzLl9maXJlT25CbG9ja2VkID0gZXYgPT4ge1xuICAgICAgICAgICAgdGhpcy5vbihcImJsb2NrZWRcIikuZmlyZShldik7XG4gICAgICAgICAgICBjb25uZWN0aW9uc1xuICAgICAgICAgICAgICAgIC5maWx0ZXIoYyA9PiBjLm5hbWUgPT09IHRoaXMubmFtZSAmJiBjICE9PSB0aGlzICYmICFjLl9zdGF0ZS52Y0ZpcmVkKVxuICAgICAgICAgICAgICAgIC5tYXAoYyA9PiBjLm9uKFwidmVyc2lvbmNoYW5nZVwiKS5maXJlKGV2KSk7XG4gICAgICAgIH07XG4gICAgICAgIHRoaXMudXNlKHZpcnR1YWxJbmRleE1pZGRsZXdhcmUpO1xuICAgICAgICB0aGlzLnVzZShob29rc01pZGRsZXdhcmUpO1xuICAgICAgICB0aGlzLnVzZShvYnNlcnZhYmlsaXR5TWlkZGxld2FyZSk7XG4gICAgICAgIHRoaXMudXNlKGNhY2hlRXhpc3RpbmdWYWx1ZXNNaWRkbGV3YXJlKTtcbiAgICAgICAgdGhpcy52aXAgPSBPYmplY3QuY3JlYXRlKHRoaXMsIHsgX3ZpcDogeyB2YWx1ZTogdHJ1ZSB9IH0pO1xuICAgICAgICBhZGRvbnMuZm9yRWFjaChhZGRvbiA9PiBhZGRvbih0aGlzKSk7XG4gICAgfVxuICAgIHZlcnNpb24odmVyc2lvbk51bWJlcikge1xuICAgICAgICBpZiAoaXNOYU4odmVyc2lvbk51bWJlcikgfHwgdmVyc2lvbk51bWJlciA8IDAuMSlcbiAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlR5cGUoYEdpdmVuIHZlcnNpb24gaXMgbm90IGEgcG9zaXRpdmUgbnVtYmVyYCk7XG4gICAgICAgIHZlcnNpb25OdW1iZXIgPSBNYXRoLnJvdW5kKHZlcnNpb25OdW1iZXIgKiAxMCkgLyAxMDtcbiAgICAgICAgaWYgKHRoaXMuaWRiZGIgfHwgdGhpcy5fc3RhdGUuaXNCZWluZ09wZW5lZClcbiAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlNjaGVtYShcIkNhbm5vdCBhZGQgdmVyc2lvbiB3aGVuIGRhdGFiYXNlIGlzIG9wZW5cIik7XG4gICAgICAgIHRoaXMudmVybm8gPSBNYXRoLm1heCh0aGlzLnZlcm5vLCB2ZXJzaW9uTnVtYmVyKTtcbiAgICAgICAgY29uc3QgdmVyc2lvbnMgPSB0aGlzLl92ZXJzaW9ucztcbiAgICAgICAgdmFyIHZlcnNpb25JbnN0YW5jZSA9IHZlcnNpb25zLmZpbHRlcih2ID0+IHYuX2NmZy52ZXJzaW9uID09PSB2ZXJzaW9uTnVtYmVyKVswXTtcbiAgICAgICAgaWYgKHZlcnNpb25JbnN0YW5jZSlcbiAgICAgICAgICAgIHJldHVybiB2ZXJzaW9uSW5zdGFuY2U7XG4gICAgICAgIHZlcnNpb25JbnN0YW5jZSA9IG5ldyB0aGlzLlZlcnNpb24odmVyc2lvbk51bWJlcik7XG4gICAgICAgIHZlcnNpb25zLnB1c2godmVyc2lvbkluc3RhbmNlKTtcbiAgICAgICAgdmVyc2lvbnMuc29ydChsb3dlclZlcnNpb25GaXJzdCk7XG4gICAgICAgIHZlcnNpb25JbnN0YW5jZS5zdG9yZXMoe30pO1xuICAgICAgICB0aGlzLl9zdGF0ZS5hdXRvU2NoZW1hID0gZmFsc2U7XG4gICAgICAgIHJldHVybiB2ZXJzaW9uSW5zdGFuY2U7XG4gICAgfVxuICAgIF93aGVuUmVhZHkoZm4pIHtcbiAgICAgICAgcmV0dXJuICh0aGlzLmlkYmRiICYmICh0aGlzLl9zdGF0ZS5vcGVuQ29tcGxldGUgfHwgUFNELmxldFRocm91Z2ggfHwgdGhpcy5fdmlwKSkgPyBmbigpIDogbmV3IERleGllUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy5fc3RhdGUub3BlbkNvbXBsZXRlKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHJlamVjdChuZXcgZXhjZXB0aW9ucy5EYXRhYmFzZUNsb3NlZCh0aGlzLl9zdGF0ZS5kYk9wZW5FcnJvcikpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKCF0aGlzLl9zdGF0ZS5pc0JlaW5nT3BlbmVkKSB7XG4gICAgICAgICAgICAgICAgaWYgKCF0aGlzLl9vcHRpb25zLmF1dG9PcGVuKSB7XG4gICAgICAgICAgICAgICAgICAgIHJlamVjdChuZXcgZXhjZXB0aW9ucy5EYXRhYmFzZUNsb3NlZCgpKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB0aGlzLm9wZW4oKS5jYXRjaChub3ApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5fc3RhdGUuZGJSZWFkeVByb21pc2UudGhlbihyZXNvbHZlLCByZWplY3QpO1xuICAgICAgICB9KS50aGVuKGZuKTtcbiAgICB9XG4gICAgdXNlKHsgc3RhY2ssIGNyZWF0ZSwgbGV2ZWwsIG5hbWUgfSkge1xuICAgICAgICBpZiAobmFtZSlcbiAgICAgICAgICAgIHRoaXMudW51c2UoeyBzdGFjaywgbmFtZSB9KTtcbiAgICAgICAgY29uc3QgbWlkZGxld2FyZXMgPSB0aGlzLl9taWRkbGV3YXJlc1tzdGFja10gfHwgKHRoaXMuX21pZGRsZXdhcmVzW3N0YWNrXSA9IFtdKTtcbiAgICAgICAgbWlkZGxld2FyZXMucHVzaCh7IHN0YWNrLCBjcmVhdGUsIGxldmVsOiBsZXZlbCA9PSBudWxsID8gMTAgOiBsZXZlbCwgbmFtZSB9KTtcbiAgICAgICAgbWlkZGxld2FyZXMuc29ydCgoYSwgYikgPT4gYS5sZXZlbCAtIGIubGV2ZWwpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgdW51c2UoeyBzdGFjaywgbmFtZSwgY3JlYXRlIH0pIHtcbiAgICAgICAgaWYgKHN0YWNrICYmIHRoaXMuX21pZGRsZXdhcmVzW3N0YWNrXSkge1xuICAgICAgICAgICAgdGhpcy5fbWlkZGxld2FyZXNbc3RhY2tdID0gdGhpcy5fbWlkZGxld2FyZXNbc3RhY2tdLmZpbHRlcihtdyA9PiBjcmVhdGUgPyBtdy5jcmVhdGUgIT09IGNyZWF0ZSA6XG4gICAgICAgICAgICAgICAgbmFtZSA/IG13Lm5hbWUgIT09IG5hbWUgOlxuICAgICAgICAgICAgICAgICAgICBmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRoaXM7XG4gICAgfVxuICAgIG9wZW4oKSB7XG4gICAgICAgIHJldHVybiBkZXhpZU9wZW4odGhpcyk7XG4gICAgfVxuICAgIF9jbG9zZSgpIHtcbiAgICAgICAgY29uc3Qgc3RhdGUgPSB0aGlzLl9zdGF0ZTtcbiAgICAgICAgY29uc3QgaWR4ID0gY29ubmVjdGlvbnMuaW5kZXhPZih0aGlzKTtcbiAgICAgICAgaWYgKGlkeCA+PSAwKVxuICAgICAgICAgICAgY29ubmVjdGlvbnMuc3BsaWNlKGlkeCwgMSk7XG4gICAgICAgIGlmICh0aGlzLmlkYmRiKSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHRoaXMuaWRiZGIuY2xvc2UoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGNhdGNoIChlKSB7IH1cbiAgICAgICAgICAgIHRoaXMuX25vdmlwLmlkYmRiID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgICBzdGF0ZS5kYlJlYWR5UHJvbWlzZSA9IG5ldyBEZXhpZVByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICBzdGF0ZS5kYlJlYWR5UmVzb2x2ZSA9IHJlc29sdmU7XG4gICAgICAgIH0pO1xuICAgICAgICBzdGF0ZS5vcGVuQ2FuY2VsbGVyID0gbmV3IERleGllUHJvbWlzZSgoXywgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBzdGF0ZS5jYW5jZWxPcGVuID0gcmVqZWN0O1xuICAgICAgICB9KTtcbiAgICB9XG4gICAgY2xvc2UoKSB7XG4gICAgICAgIHRoaXMuX2Nsb3NlKCk7XG4gICAgICAgIGNvbnN0IHN0YXRlID0gdGhpcy5fc3RhdGU7XG4gICAgICAgIHRoaXMuX29wdGlvbnMuYXV0b09wZW4gPSBmYWxzZTtcbiAgICAgICAgc3RhdGUuZGJPcGVuRXJyb3IgPSBuZXcgZXhjZXB0aW9ucy5EYXRhYmFzZUNsb3NlZCgpO1xuICAgICAgICBpZiAoc3RhdGUuaXNCZWluZ09wZW5lZClcbiAgICAgICAgICAgIHN0YXRlLmNhbmNlbE9wZW4oc3RhdGUuZGJPcGVuRXJyb3IpO1xuICAgIH1cbiAgICBkZWxldGUoKSB7XG4gICAgICAgIGNvbnN0IGhhc0FyZ3VtZW50cyA9IGFyZ3VtZW50cy5sZW5ndGggPiAwO1xuICAgICAgICBjb25zdCBzdGF0ZSA9IHRoaXMuX3N0YXRlO1xuICAgICAgICByZXR1cm4gbmV3IERleGllUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCBkb0RlbGV0ZSA9ICgpID0+IHtcbiAgICAgICAgICAgICAgICB0aGlzLmNsb3NlKCk7XG4gICAgICAgICAgICAgICAgdmFyIHJlcSA9IHRoaXMuX2RlcHMuaW5kZXhlZERCLmRlbGV0ZURhdGFiYXNlKHRoaXMubmFtZSk7XG4gICAgICAgICAgICAgICAgcmVxLm9uc3VjY2VzcyA9IHdyYXAoKCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBfb25EYXRhYmFzZURlbGV0ZWQodGhpcy5fZGVwcywgdGhpcy5uYW1lKTtcbiAgICAgICAgICAgICAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgICAgIHJlcS5vbmVycm9yID0gZXZlbnRSZWplY3RIYW5kbGVyKHJlamVjdCk7XG4gICAgICAgICAgICAgICAgcmVxLm9uYmxvY2tlZCA9IHRoaXMuX2ZpcmVPbkJsb2NrZWQ7XG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgaWYgKGhhc0FyZ3VtZW50cylcbiAgICAgICAgICAgICAgICB0aHJvdyBuZXcgZXhjZXB0aW9ucy5JbnZhbGlkQXJndW1lbnQoXCJBcmd1bWVudHMgbm90IGFsbG93ZWQgaW4gZGIuZGVsZXRlKClcIik7XG4gICAgICAgICAgICBpZiAoc3RhdGUuaXNCZWluZ09wZW5lZCkge1xuICAgICAgICAgICAgICAgIHN0YXRlLmRiUmVhZHlQcm9taXNlLnRoZW4oZG9EZWxldGUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgZG9EZWxldGUoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGJhY2tlbmREQigpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuaWRiZGI7XG4gICAgfVxuICAgIGlzT3BlbigpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuaWRiZGIgIT09IG51bGw7XG4gICAgfVxuICAgIGhhc0JlZW5DbG9zZWQoKSB7XG4gICAgICAgIGNvbnN0IGRiT3BlbkVycm9yID0gdGhpcy5fc3RhdGUuZGJPcGVuRXJyb3I7XG4gICAgICAgIHJldHVybiBkYk9wZW5FcnJvciAmJiAoZGJPcGVuRXJyb3IubmFtZSA9PT0gJ0RhdGFiYXNlQ2xvc2VkJyk7XG4gICAgfVxuICAgIGhhc0ZhaWxlZCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3N0YXRlLmRiT3BlbkVycm9yICE9PSBudWxsO1xuICAgIH1cbiAgICBkeW5hbWljYWxseU9wZW5lZCgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3N0YXRlLmF1dG9TY2hlbWE7XG4gICAgfVxuICAgIGdldCB0YWJsZXMoKSB7XG4gICAgICAgIHJldHVybiBrZXlzKHRoaXMuX2FsbFRhYmxlcykubWFwKG5hbWUgPT4gdGhpcy5fYWxsVGFibGVzW25hbWVdKTtcbiAgICB9XG4gICAgdHJhbnNhY3Rpb24oKSB7XG4gICAgICAgIGNvbnN0IGFyZ3MgPSBleHRyYWN0VHJhbnNhY3Rpb25BcmdzLmFwcGx5KHRoaXMsIGFyZ3VtZW50cyk7XG4gICAgICAgIHJldHVybiB0aGlzLl90cmFuc2FjdGlvbi5hcHBseSh0aGlzLCBhcmdzKTtcbiAgICB9XG4gICAgX3RyYW5zYWN0aW9uKG1vZGUsIHRhYmxlcywgc2NvcGVGdW5jKSB7XG4gICAgICAgIGxldCBwYXJlbnRUcmFuc2FjdGlvbiA9IFBTRC50cmFucztcbiAgICAgICAgaWYgKCFwYXJlbnRUcmFuc2FjdGlvbiB8fCBwYXJlbnRUcmFuc2FjdGlvbi5kYiAhPT0gdGhpcyB8fCBtb2RlLmluZGV4T2YoJyEnKSAhPT0gLTEpXG4gICAgICAgICAgICBwYXJlbnRUcmFuc2FjdGlvbiA9IG51bGw7XG4gICAgICAgIGNvbnN0IG9ubHlJZkNvbXBhdGlibGUgPSBtb2RlLmluZGV4T2YoJz8nKSAhPT0gLTE7XG4gICAgICAgIG1vZGUgPSBtb2RlLnJlcGxhY2UoJyEnLCAnJykucmVwbGFjZSgnPycsICcnKTtcbiAgICAgICAgbGV0IGlkYk1vZGUsIHN0b3JlTmFtZXM7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzdG9yZU5hbWVzID0gdGFibGVzLm1hcCh0YWJsZSA9PiB7XG4gICAgICAgICAgICAgICAgdmFyIHN0b3JlTmFtZSA9IHRhYmxlIGluc3RhbmNlb2YgdGhpcy5UYWJsZSA/IHRhYmxlLm5hbWUgOiB0YWJsZTtcbiAgICAgICAgICAgICAgICBpZiAodHlwZW9mIHN0b3JlTmFtZSAhPT0gJ3N0cmluZycpXG4gICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoXCJJbnZhbGlkIHRhYmxlIGFyZ3VtZW50IHRvIERleGllLnRyYW5zYWN0aW9uKCkuIE9ubHkgVGFibGUgb3IgU3RyaW5nIGFyZSBhbGxvd2VkXCIpO1xuICAgICAgICAgICAgICAgIHJldHVybiBzdG9yZU5hbWU7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGlmIChtb2RlID09IFwiclwiIHx8IG1vZGUgPT09IFJFQURPTkxZKVxuICAgICAgICAgICAgICAgIGlkYk1vZGUgPSBSRUFET05MWTtcbiAgICAgICAgICAgIGVsc2UgaWYgKG1vZGUgPT0gXCJyd1wiIHx8IG1vZGUgPT0gUkVBRFdSSVRFKVxuICAgICAgICAgICAgICAgIGlkYk1vZGUgPSBSRUFEV1JJVEU7XG4gICAgICAgICAgICBlbHNlXG4gICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuSW52YWxpZEFyZ3VtZW50KFwiSW52YWxpZCB0cmFuc2FjdGlvbiBtb2RlOiBcIiArIG1vZGUpO1xuICAgICAgICAgICAgaWYgKHBhcmVudFRyYW5zYWN0aW9uKSB7XG4gICAgICAgICAgICAgICAgaWYgKHBhcmVudFRyYW5zYWN0aW9uLm1vZGUgPT09IFJFQURPTkxZICYmIGlkYk1vZGUgPT09IFJFQURXUklURSkge1xuICAgICAgICAgICAgICAgICAgICBpZiAob25seUlmQ29tcGF0aWJsZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgcGFyZW50VHJhbnNhY3Rpb24gPSBudWxsO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLlN1YlRyYW5zYWN0aW9uKFwiQ2Fubm90IGVudGVyIGEgc3ViLXRyYW5zYWN0aW9uIHdpdGggUkVBRFdSSVRFIG1vZGUgd2hlbiBwYXJlbnQgdHJhbnNhY3Rpb24gaXMgUkVBRE9OTFlcIik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbikge1xuICAgICAgICAgICAgICAgICAgICBzdG9yZU5hbWVzLmZvckVhY2goc3RvcmVOYW1lID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChwYXJlbnRUcmFuc2FjdGlvbiAmJiBwYXJlbnRUcmFuc2FjdGlvbi5zdG9yZU5hbWVzLmluZGV4T2Yoc3RvcmVOYW1lKSA9PT0gLTEpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBpZiAob25seUlmQ29tcGF0aWJsZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwYXJlbnRUcmFuc2FjdGlvbiA9IG51bGw7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVsc2VcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhyb3cgbmV3IGV4Y2VwdGlvbnMuU3ViVHJhbnNhY3Rpb24oXCJUYWJsZSBcIiArIHN0b3JlTmFtZSArXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBcIiBub3QgaW5jbHVkZWQgaW4gcGFyZW50IHRyYW5zYWN0aW9uLlwiKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGlmIChvbmx5SWZDb21wYXRpYmxlICYmIHBhcmVudFRyYW5zYWN0aW9uICYmICFwYXJlbnRUcmFuc2FjdGlvbi5hY3RpdmUpIHtcbiAgICAgICAgICAgICAgICAgICAgcGFyZW50VHJhbnNhY3Rpb24gPSBudWxsO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmV0dXJuIHBhcmVudFRyYW5zYWN0aW9uID9cbiAgICAgICAgICAgICAgICBwYXJlbnRUcmFuc2FjdGlvbi5fcHJvbWlzZShudWxsLCAoXywgcmVqZWN0KSA9PiB7IHJlamVjdChlKTsgfSkgOlxuICAgICAgICAgICAgICAgIHJlamVjdGlvbihlKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBlbnRlclRyYW5zYWN0aW9uID0gZW50ZXJUcmFuc2FjdGlvblNjb3BlLmJpbmQobnVsbCwgdGhpcywgaWRiTW9kZSwgc3RvcmVOYW1lcywgcGFyZW50VHJhbnNhY3Rpb24sIHNjb3BlRnVuYyk7XG4gICAgICAgIHJldHVybiAocGFyZW50VHJhbnNhY3Rpb24gP1xuICAgICAgICAgICAgcGFyZW50VHJhbnNhY3Rpb24uX3Byb21pc2UoaWRiTW9kZSwgZW50ZXJUcmFuc2FjdGlvbiwgXCJsb2NrXCIpIDpcbiAgICAgICAgICAgIFBTRC50cmFucyA/XG4gICAgICAgICAgICAgICAgdXNlUFNEKFBTRC50cmFuc2xlc3MsICgpID0+IHRoaXMuX3doZW5SZWFkeShlbnRlclRyYW5zYWN0aW9uKSkgOlxuICAgICAgICAgICAgICAgIHRoaXMuX3doZW5SZWFkeShlbnRlclRyYW5zYWN0aW9uKSk7XG4gICAgfVxuICAgIHRhYmxlKHRhYmxlTmFtZSkge1xuICAgICAgICBpZiAoIWhhc093bih0aGlzLl9hbGxUYWJsZXMsIHRhYmxlTmFtZSkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBleGNlcHRpb25zLkludmFsaWRUYWJsZShgVGFibGUgJHt0YWJsZU5hbWV9IGRvZXMgbm90IGV4aXN0YCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHRoaXMuX2FsbFRhYmxlc1t0YWJsZU5hbWVdO1xuICAgIH1cbn1cblxuY29uc3Qgc3ltYm9sT2JzZXJ2YWJsZSA9IHR5cGVvZiBTeW1ib2wgIT09IFwidW5kZWZpbmVkXCIgJiYgXCJvYnNlcnZhYmxlXCIgaW4gU3ltYm9sXG4gICAgPyBTeW1ib2wub2JzZXJ2YWJsZVxuICAgIDogXCJAQG9ic2VydmFibGVcIjtcbmNsYXNzIE9ic2VydmFibGUge1xuICAgIGNvbnN0cnVjdG9yKHN1YnNjcmliZSkge1xuICAgICAgICB0aGlzLl9zdWJzY3JpYmUgPSBzdWJzY3JpYmU7XG4gICAgfVxuICAgIHN1YnNjcmliZSh4LCBlcnJvciwgY29tcGxldGUpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3N1YnNjcmliZSgheCB8fCB0eXBlb2YgeCA9PT0gXCJmdW5jdGlvblwiID8geyBuZXh0OiB4LCBlcnJvciwgY29tcGxldGUgfSA6IHgpO1xuICAgIH1cbiAgICBbc3ltYm9sT2JzZXJ2YWJsZV0oKSB7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbn1cblxuZnVuY3Rpb24gZXh0ZW5kT2JzZXJ2YWJpbGl0eVNldCh0YXJnZXQsIG5ld1NldCkge1xuICAgIGtleXMobmV3U2V0KS5mb3JFYWNoKHBhcnQgPT4ge1xuICAgICAgICBjb25zdCByYW5nZVNldCA9IHRhcmdldFtwYXJ0XSB8fCAodGFyZ2V0W3BhcnRdID0gbmV3IFJhbmdlU2V0KCkpO1xuICAgICAgICBtZXJnZVJhbmdlcyhyYW5nZVNldCwgbmV3U2V0W3BhcnRdKTtcbiAgICB9KTtcbiAgICByZXR1cm4gdGFyZ2V0O1xufVxuXG5mdW5jdGlvbiBsaXZlUXVlcnkocXVlcmllcikge1xuICAgIGxldCBoYXNWYWx1ZSA9IGZhbHNlO1xuICAgIGxldCBjdXJyZW50VmFsdWUgPSB1bmRlZmluZWQ7XG4gICAgY29uc3Qgb2JzZXJ2YWJsZSA9IG5ldyBPYnNlcnZhYmxlKChvYnNlcnZlcikgPT4ge1xuICAgICAgICBjb25zdCBzY29wZUZ1bmNJc0FzeW5jID0gaXNBc3luY0Z1bmN0aW9uKHF1ZXJpZXIpO1xuICAgICAgICBmdW5jdGlvbiBleGVjdXRlKHN1YnNjcikge1xuICAgICAgICAgICAgaWYgKHNjb3BlRnVuY0lzQXN5bmMpIHtcbiAgICAgICAgICAgICAgICBpbmNyZW1lbnRFeHBlY3RlZEF3YWl0cygpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29uc3QgZXhlYyA9ICgpID0+IG5ld1Njb3BlKHF1ZXJpZXIsIHsgc3Vic2NyLCB0cmFuczogbnVsbCB9KTtcbiAgICAgICAgICAgIGNvbnN0IHJ2ID0gUFNELnRyYW5zXG4gICAgICAgICAgICAgICAgP1xuICAgICAgICAgICAgICAgICAgICB1c2VQU0QoUFNELnRyYW5zbGVzcywgZXhlYylcbiAgICAgICAgICAgICAgICA6IGV4ZWMoKTtcbiAgICAgICAgICAgIGlmIChzY29wZUZ1bmNJc0FzeW5jKSB7XG4gICAgICAgICAgICAgICAgcnYudGhlbihkZWNyZW1lbnRFeHBlY3RlZEF3YWl0cywgZGVjcmVtZW50RXhwZWN0ZWRBd2FpdHMpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHJ2O1xuICAgICAgICB9XG4gICAgICAgIGxldCBjbG9zZWQgPSBmYWxzZTtcbiAgICAgICAgbGV0IGFjY3VtTXV0cyA9IHt9O1xuICAgICAgICBsZXQgY3VycmVudE9icyA9IHt9O1xuICAgICAgICBjb25zdCBzdWJzY3JpcHRpb24gPSB7XG4gICAgICAgICAgICBnZXQgY2xvc2VkKCkge1xuICAgICAgICAgICAgICAgIHJldHVybiBjbG9zZWQ7XG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgdW5zdWJzY3JpYmU6ICgpID0+IHtcbiAgICAgICAgICAgICAgICBjbG9zZWQgPSB0cnVlO1xuICAgICAgICAgICAgICAgIGdsb2JhbEV2ZW50cy5zdG9yYWdlbXV0YXRlZC51bnN1YnNjcmliZShtdXRhdGlvbkxpc3RlbmVyKTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgIH07XG4gICAgICAgIG9ic2VydmVyLnN0YXJ0ICYmIG9ic2VydmVyLnN0YXJ0KHN1YnNjcmlwdGlvbik7XG4gICAgICAgIGxldCBxdWVyeWluZyA9IGZhbHNlLCBzdGFydGVkTGlzdGVuaW5nID0gZmFsc2U7XG4gICAgICAgIGZ1bmN0aW9uIHNob3VsZE5vdGlmeSgpIHtcbiAgICAgICAgICAgIHJldHVybiBrZXlzKGN1cnJlbnRPYnMpLnNvbWUoKGtleSkgPT4gYWNjdW1NdXRzW2tleV0gJiYgcmFuZ2VzT3ZlcmxhcChhY2N1bU11dHNba2V5XSwgY3VycmVudE9ic1trZXldKSk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbXV0YXRpb25MaXN0ZW5lciA9IChwYXJ0cykgPT4ge1xuICAgICAgICAgICAgZXh0ZW5kT2JzZXJ2YWJpbGl0eVNldChhY2N1bU11dHMsIHBhcnRzKTtcbiAgICAgICAgICAgIGlmIChzaG91bGROb3RpZnkoKSkge1xuICAgICAgICAgICAgICAgIGRvUXVlcnkoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICAgICAgY29uc3QgZG9RdWVyeSA9ICgpID0+IHtcbiAgICAgICAgICAgIGlmIChxdWVyeWluZyB8fCBjbG9zZWQpXG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgYWNjdW1NdXRzID0ge307XG4gICAgICAgICAgICBjb25zdCBzdWJzY3IgPSB7fTtcbiAgICAgICAgICAgIGNvbnN0IHJldCA9IGV4ZWN1dGUoc3Vic2NyKTtcbiAgICAgICAgICAgIGlmICghc3RhcnRlZExpc3RlbmluZykge1xuICAgICAgICAgICAgICAgIGdsb2JhbEV2ZW50cyhERVhJRV9TVE9SQUdFX01VVEFURURfRVZFTlRfTkFNRSwgbXV0YXRpb25MaXN0ZW5lcik7XG4gICAgICAgICAgICAgICAgc3RhcnRlZExpc3RlbmluZyA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBxdWVyeWluZyA9IHRydWU7XG4gICAgICAgICAgICBQcm9taXNlLnJlc29sdmUocmV0KS50aGVuKChyZXN1bHQpID0+IHtcbiAgICAgICAgICAgICAgICBoYXNWYWx1ZSA9IHRydWU7XG4gICAgICAgICAgICAgICAgY3VycmVudFZhbHVlID0gcmVzdWx0O1xuICAgICAgICAgICAgICAgIHF1ZXJ5aW5nID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgaWYgKGNsb3NlZClcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIGlmIChzaG91bGROb3RpZnkoKSkge1xuICAgICAgICAgICAgICAgICAgICBkb1F1ZXJ5KCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICBhY2N1bU11dHMgPSB7fTtcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudE9icyA9IHN1YnNjcjtcbiAgICAgICAgICAgICAgICAgICAgb2JzZXJ2ZXIubmV4dCAmJiBvYnNlcnZlci5uZXh0KHJlc3VsdCk7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSwgKGVycikgPT4ge1xuICAgICAgICAgICAgICAgIHF1ZXJ5aW5nID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgaGFzVmFsdWUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgICBvYnNlcnZlci5lcnJvciAmJiBvYnNlcnZlci5lcnJvcihlcnIpO1xuICAgICAgICAgICAgICAgIHN1YnNjcmlwdGlvbi51bnN1YnNjcmliZSgpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH07XG4gICAgICAgIGRvUXVlcnkoKTtcbiAgICAgICAgcmV0dXJuIHN1YnNjcmlwdGlvbjtcbiAgICB9KTtcbiAgICBvYnNlcnZhYmxlLmhhc1ZhbHVlID0gKCkgPT4gaGFzVmFsdWU7XG4gICAgb2JzZXJ2YWJsZS5nZXRWYWx1ZSA9ICgpID0+IGN1cnJlbnRWYWx1ZTtcbiAgICByZXR1cm4gb2JzZXJ2YWJsZTtcbn1cblxubGV0IGRvbURlcHM7XG50cnkge1xuICAgIGRvbURlcHMgPSB7XG4gICAgICAgIGluZGV4ZWREQjogX2dsb2JhbC5pbmRleGVkREIgfHwgX2dsb2JhbC5tb3pJbmRleGVkREIgfHwgX2dsb2JhbC53ZWJraXRJbmRleGVkREIgfHwgX2dsb2JhbC5tc0luZGV4ZWREQixcbiAgICAgICAgSURCS2V5UmFuZ2U6IF9nbG9iYWwuSURCS2V5UmFuZ2UgfHwgX2dsb2JhbC53ZWJraXRJREJLZXlSYW5nZVxuICAgIH07XG59XG5jYXRjaCAoZSkge1xuICAgIGRvbURlcHMgPSB7IGluZGV4ZWREQjogbnVsbCwgSURCS2V5UmFuZ2U6IG51bGwgfTtcbn1cblxuY29uc3QgRGV4aWUgPSBEZXhpZSQxO1xucHJvcHMoRGV4aWUsIHtcbiAgICAuLi5mdWxsTmFtZUV4Y2VwdGlvbnMsXG4gICAgZGVsZXRlKGRhdGFiYXNlTmFtZSkge1xuICAgICAgICBjb25zdCBkYiA9IG5ldyBEZXhpZShkYXRhYmFzZU5hbWUsIHsgYWRkb25zOiBbXSB9KTtcbiAgICAgICAgcmV0dXJuIGRiLmRlbGV0ZSgpO1xuICAgIH0sXG4gICAgZXhpc3RzKG5hbWUpIHtcbiAgICAgICAgcmV0dXJuIG5ldyBEZXhpZShuYW1lLCB7IGFkZG9uczogW10gfSkub3BlbigpLnRoZW4oZGIgPT4ge1xuICAgICAgICAgICAgZGIuY2xvc2UoKTtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9KS5jYXRjaCgnTm9TdWNoRGF0YWJhc2VFcnJvcicsICgpID0+IGZhbHNlKTtcbiAgICB9LFxuICAgIGdldERhdGFiYXNlTmFtZXMoY2IpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJldHVybiBnZXREYXRhYmFzZU5hbWVzKERleGllLmRlcGVuZGVuY2llcykudGhlbihjYik7XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKF9hKSB7XG4gICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKG5ldyBleGNlcHRpb25zLk1pc3NpbmdBUEkoKSk7XG4gICAgICAgIH1cbiAgICB9LFxuICAgIGRlZmluZUNsYXNzKCkge1xuICAgICAgICBmdW5jdGlvbiBDbGFzcyhjb250ZW50KSB7XG4gICAgICAgICAgICBleHRlbmQodGhpcywgY29udGVudCk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIENsYXNzO1xuICAgIH0sXG4gICAgaWdub3JlVHJhbnNhY3Rpb24oc2NvcGVGdW5jKSB7XG4gICAgICAgIHJldHVybiBQU0QudHJhbnMgP1xuICAgICAgICAgICAgdXNlUFNEKFBTRC50cmFuc2xlc3MsIHNjb3BlRnVuYykgOlxuICAgICAgICAgICAgc2NvcGVGdW5jKCk7XG4gICAgfSxcbiAgICB2aXAsXG4gICAgYXN5bmM6IGZ1bmN0aW9uIChnZW5lcmF0b3JGbikge1xuICAgICAgICByZXR1cm4gZnVuY3Rpb24gKCkge1xuICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICB2YXIgcnYgPSBhd2FpdEl0ZXJhdG9yKGdlbmVyYXRvckZuLmFwcGx5KHRoaXMsIGFyZ3VtZW50cykpO1xuICAgICAgICAgICAgICAgIGlmICghcnYgfHwgdHlwZW9mIHJ2LnRoZW4gIT09ICdmdW5jdGlvbicpXG4gICAgICAgICAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZShydik7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHJ2O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gcmVqZWN0aW9uKGUpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9O1xuICAgIH0sXG4gICAgc3Bhd246IGZ1bmN0aW9uIChnZW5lcmF0b3JGbiwgYXJncywgdGhpeikge1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgdmFyIHJ2ID0gYXdhaXRJdGVyYXRvcihnZW5lcmF0b3JGbi5hcHBseSh0aGl6LCBhcmdzIHx8IFtdKSk7XG4gICAgICAgICAgICBpZiAoIXJ2IHx8IHR5cGVvZiBydi50aGVuICE9PSAnZnVuY3Rpb24nKVxuICAgICAgICAgICAgICAgIHJldHVybiBEZXhpZVByb21pc2UucmVzb2x2ZShydik7XG4gICAgICAgICAgICByZXR1cm4gcnY7XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKGUpIHtcbiAgICAgICAgICAgIHJldHVybiByZWplY3Rpb24oZSk7XG4gICAgICAgIH1cbiAgICB9LFxuICAgIGN1cnJlbnRUcmFuc2FjdGlvbjoge1xuICAgICAgICBnZXQ6ICgpID0+IFBTRC50cmFucyB8fCBudWxsXG4gICAgfSxcbiAgICB3YWl0Rm9yOiBmdW5jdGlvbiAocHJvbWlzZU9yRnVuY3Rpb24sIG9wdGlvbmFsVGltZW91dCkge1xuICAgICAgICBjb25zdCBwcm9taXNlID0gRGV4aWVQcm9taXNlLnJlc29sdmUodHlwZW9mIHByb21pc2VPckZ1bmN0aW9uID09PSAnZnVuY3Rpb24nID9cbiAgICAgICAgICAgIERleGllLmlnbm9yZVRyYW5zYWN0aW9uKHByb21pc2VPckZ1bmN0aW9uKSA6XG4gICAgICAgICAgICBwcm9taXNlT3JGdW5jdGlvbilcbiAgICAgICAgICAgIC50aW1lb3V0KG9wdGlvbmFsVGltZW91dCB8fCA2MDAwMCk7XG4gICAgICAgIHJldHVybiBQU0QudHJhbnMgP1xuICAgICAgICAgICAgUFNELnRyYW5zLndhaXRGb3IocHJvbWlzZSkgOlxuICAgICAgICAgICAgcHJvbWlzZTtcbiAgICB9LFxuICAgIFByb21pc2U6IERleGllUHJvbWlzZSxcbiAgICBkZWJ1Zzoge1xuICAgICAgICBnZXQ6ICgpID0+IGRlYnVnLFxuICAgICAgICBzZXQ6IHZhbHVlID0+IHtcbiAgICAgICAgICAgIHNldERlYnVnKHZhbHVlLCB2YWx1ZSA9PT0gJ2RleGllJyA/ICgpID0+IHRydWUgOiBkZXhpZVN0YWNrRnJhbWVGaWx0ZXIpO1xuICAgICAgICB9XG4gICAgfSxcbiAgICBkZXJpdmU6IGRlcml2ZSxcbiAgICBleHRlbmQ6IGV4dGVuZCxcbiAgICBwcm9wczogcHJvcHMsXG4gICAgb3ZlcnJpZGU6IG92ZXJyaWRlLFxuICAgIEV2ZW50czogRXZlbnRzLFxuICAgIG9uOiBnbG9iYWxFdmVudHMsXG4gICAgbGl2ZVF1ZXJ5LFxuICAgIGV4dGVuZE9ic2VydmFiaWxpdHlTZXQsXG4gICAgZ2V0QnlLZXlQYXRoOiBnZXRCeUtleVBhdGgsXG4gICAgc2V0QnlLZXlQYXRoOiBzZXRCeUtleVBhdGgsXG4gICAgZGVsQnlLZXlQYXRoOiBkZWxCeUtleVBhdGgsXG4gICAgc2hhbGxvd0Nsb25lOiBzaGFsbG93Q2xvbmUsXG4gICAgZGVlcENsb25lOiBkZWVwQ2xvbmUsXG4gICAgZ2V0T2JqZWN0RGlmZjogZ2V0T2JqZWN0RGlmZixcbiAgICBjbXAsXG4gICAgYXNhcDogYXNhcCQxLFxuICAgIG1pbktleTogbWluS2V5LFxuICAgIGFkZG9uczogW10sXG4gICAgY29ubmVjdGlvbnM6IGNvbm5lY3Rpb25zLFxuICAgIGVycm5hbWVzOiBlcnJuYW1lcyxcbiAgICBkZXBlbmRlbmNpZXM6IGRvbURlcHMsXG4gICAgc2VtVmVyOiBERVhJRV9WRVJTSU9OLFxuICAgIHZlcnNpb246IERFWElFX1ZFUlNJT04uc3BsaXQoJy4nKVxuICAgICAgICAubWFwKG4gPT4gcGFyc2VJbnQobikpXG4gICAgICAgIC5yZWR1Y2UoKHAsIGMsIGkpID0+IHAgKyAoYyAvIE1hdGgucG93KDEwLCBpICogMikpKSxcbn0pO1xuRGV4aWUubWF4S2V5ID0gZ2V0TWF4S2V5KERleGllLmRlcGVuZGVuY2llcy5JREJLZXlSYW5nZSk7XG5cbmlmICh0eXBlb2YgZGlzcGF0Y2hFdmVudCAhPT0gJ3VuZGVmaW5lZCcgJiYgdHlwZW9mIGFkZEV2ZW50TGlzdGVuZXIgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZ2xvYmFsRXZlbnRzKERFWElFX1NUT1JBR0VfTVVUQVRFRF9FVkVOVF9OQU1FLCB1cGRhdGVkUGFydHMgPT4ge1xuICAgICAgICBpZiAoIXByb3BhZ2F0aW5nTG9jYWxseSkge1xuICAgICAgICAgICAgbGV0IGV2ZW50O1xuICAgICAgICAgICAgaWYgKGlzSUVPckVkZ2UpIHtcbiAgICAgICAgICAgICAgICBldmVudCA9IGRvY3VtZW50LmNyZWF0ZUV2ZW50KCdDdXN0b21FdmVudCcpO1xuICAgICAgICAgICAgICAgIGV2ZW50LmluaXRDdXN0b21FdmVudChTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUsIHRydWUsIHRydWUsIHVwZGF0ZWRQYXJ0cyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBldmVudCA9IG5ldyBDdXN0b21FdmVudChTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUsIHtcbiAgICAgICAgICAgICAgICAgICAgZGV0YWlsOiB1cGRhdGVkUGFydHNcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHByb3BhZ2F0aW5nTG9jYWxseSA9IHRydWU7XG4gICAgICAgICAgICBkaXNwYXRjaEV2ZW50KGV2ZW50KTtcbiAgICAgICAgICAgIHByb3BhZ2F0aW5nTG9jYWxseSA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgfSk7XG4gICAgYWRkRXZlbnRMaXN0ZW5lcihTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUsICh7IGRldGFpbCB9KSA9PiB7XG4gICAgICAgIGlmICghcHJvcGFnYXRpbmdMb2NhbGx5KSB7XG4gICAgICAgICAgICBwcm9wYWdhdGVMb2NhbGx5KGRldGFpbCk7XG4gICAgICAgIH1cbiAgICB9KTtcbn1cbmZ1bmN0aW9uIHByb3BhZ2F0ZUxvY2FsbHkodXBkYXRlUGFydHMpIHtcbiAgICBsZXQgd2FzTWUgPSBwcm9wYWdhdGluZ0xvY2FsbHk7XG4gICAgdHJ5IHtcbiAgICAgICAgcHJvcGFnYXRpbmdMb2NhbGx5ID0gdHJ1ZTtcbiAgICAgICAgZ2xvYmFsRXZlbnRzLnN0b3JhZ2VtdXRhdGVkLmZpcmUodXBkYXRlUGFydHMpO1xuICAgIH1cbiAgICBmaW5hbGx5IHtcbiAgICAgICAgcHJvcGFnYXRpbmdMb2NhbGx5ID0gd2FzTWU7XG4gICAgfVxufVxubGV0IHByb3BhZ2F0aW5nTG9jYWxseSA9IGZhbHNlO1xuXG5pZiAodHlwZW9mIEJyb2FkY2FzdENoYW5uZWwgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgY29uc3QgYmMgPSBuZXcgQnJvYWRjYXN0Q2hhbm5lbChTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUpO1xuICAgIGlmICh0eXBlb2YgYmMudW5yZWYgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgYmMudW5yZWYoKTtcbiAgICB9XG4gICAgZ2xvYmFsRXZlbnRzKERFWElFX1NUT1JBR0VfTVVUQVRFRF9FVkVOVF9OQU1FLCAoY2hhbmdlZFBhcnRzKSA9PiB7XG4gICAgICAgIGlmICghcHJvcGFnYXRpbmdMb2NhbGx5KSB7XG4gICAgICAgICAgICBiYy5wb3N0TWVzc2FnZShjaGFuZ2VkUGFydHMpO1xuICAgICAgICB9XG4gICAgfSk7XG4gICAgYmMub25tZXNzYWdlID0gKGV2KSA9PiB7XG4gICAgICAgIGlmIChldi5kYXRhKVxuICAgICAgICAgICAgcHJvcGFnYXRlTG9jYWxseShldi5kYXRhKTtcbiAgICB9O1xufVxuZWxzZSBpZiAodHlwZW9mIHNlbGYgIT09ICd1bmRlZmluZWQnICYmIHR5cGVvZiBuYXZpZ2F0b3IgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZ2xvYmFsRXZlbnRzKERFWElFX1NUT1JBR0VfTVVUQVRFRF9FVkVOVF9OQU1FLCAoY2hhbmdlZFBhcnRzKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBpZiAoIXByb3BhZ2F0aW5nTG9jYWxseSkge1xuICAgICAgICAgICAgICAgIGlmICh0eXBlb2YgbG9jYWxTdG9yYWdlICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgICAgICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUsIEpTT04uc3RyaW5naWZ5KHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHRyaWc6IE1hdGgucmFuZG9tKCksXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2VkUGFydHMsXG4gICAgICAgICAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgaWYgKHR5cGVvZiBzZWxmWydjbGllbnRzJ10gPT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAgICAgICAgIFsuLi5zZWxmWydjbGllbnRzJ10ubWF0Y2hBbGwoeyBpbmNsdWRlVW5jb250cm9sbGVkOiB0cnVlIH0pXS5mb3JFYWNoKChjbGllbnQpID0+IGNsaWVudC5wb3N0TWVzc2FnZSh7XG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiBTVE9SQUdFX01VVEFURURfRE9NX0VWRU5UX05BTUUsXG4gICAgICAgICAgICAgICAgICAgICAgICBjaGFuZ2VkUGFydHMsXG4gICAgICAgICAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgY2F0Y2ggKF9hKSB7IH1cbiAgICB9KTtcbiAgICBpZiAodHlwZW9mIGFkZEV2ZW50TGlzdGVuZXIgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIGFkZEV2ZW50TGlzdGVuZXIoJ3N0b3JhZ2UnLCAoZXYpID0+IHtcbiAgICAgICAgICAgIGlmIChldi5rZXkgPT09IFNUT1JBR0VfTVVUQVRFRF9ET01fRVZFTlRfTkFNRSkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGRhdGEgPSBKU09OLnBhcnNlKGV2Lm5ld1ZhbHVlKTtcbiAgICAgICAgICAgICAgICBpZiAoZGF0YSlcbiAgICAgICAgICAgICAgICAgICAgcHJvcGFnYXRlTG9jYWxseShkYXRhLmNoYW5nZWRQYXJ0cyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cbiAgICBjb25zdCBzd0NvbnRhaW5lciA9IHNlbGYuZG9jdW1lbnQgJiYgbmF2aWdhdG9yLnNlcnZpY2VXb3JrZXI7XG4gICAgaWYgKHN3Q29udGFpbmVyKSB7XG4gICAgICAgIHN3Q29udGFpbmVyLmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCBwcm9wYWdhdGVNZXNzYWdlTG9jYWxseSk7XG4gICAgfVxufVxuZnVuY3Rpb24gcHJvcGFnYXRlTWVzc2FnZUxvY2FsbHkoeyBkYXRhIH0pIHtcbiAgICBpZiAoZGF0YSAmJiBkYXRhLnR5cGUgPT09IFNUT1JBR0VfTVVUQVRFRF9ET01fRVZFTlRfTkFNRSkge1xuICAgICAgICBwcm9wYWdhdGVMb2NhbGx5KGRhdGEuY2hhbmdlZFBhcnRzKTtcbiAgICB9XG59XG5cbkRleGllUHJvbWlzZS5yZWplY3Rpb25NYXBwZXIgPSBtYXBFcnJvcjtcbnNldERlYnVnKGRlYnVnLCBkZXhpZVN0YWNrRnJhbWVGaWx0ZXIpO1xuXG5leHBvcnQgeyBEZXhpZSQxIGFzIERleGllLCBSYW5nZVNldCwgRGV4aWUkMSBhcyBkZWZhdWx0LCBsaXZlUXVlcnksIG1lcmdlUmFuZ2VzLCByYW5nZXNPdmVybGFwIH07XG4vLyMgc291cmNlTWFwcGluZ1VSTD1kZXhpZS5tanMubWFwXG4iLCJsZXQgZT17ZGF0YTpcIlwifSx0PXQ9Plwib2JqZWN0XCI9PXR5cGVvZiB3aW5kb3c/KCh0P3QucXVlcnlTZWxlY3RvcihcIiNfZ29vYmVyXCIpOndpbmRvdy5fZ29vYmVyKXx8T2JqZWN0LmFzc2lnbigodHx8ZG9jdW1lbnQuaGVhZCkuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInN0eWxlXCIpKSx7aW5uZXJIVE1MOlwiIFwiLGlkOlwiX2dvb2JlclwifSkpLmZpcnN0Q2hpbGQ6dHx8ZSxyPWU9PntsZXQgcj10KGUpLGw9ci5kYXRhO3JldHVybiByLmRhdGE9XCJcIixsfSxsPS8oPzooW1xcdTAwODAtXFx1RkZGRlxcdy0lQF0rKSAqOj8gKihbXns7XSs/KTt8KFteO317XSo/KSAqeyl8KH1cXHMqKS9nLGE9L1xcL1xcKlteXSo/XFwqXFwvfCAgKy9nLG49L1xcbisvZyxvPShlLHQpPT57bGV0IHI9XCJcIixsPVwiXCIsYT1cIlwiO2ZvcihsZXQgbiBpbiBlKXtsZXQgYz1lW25dO1wiQFwiPT1uWzBdP1wiaVwiPT1uWzFdP3I9bitcIiBcIitjK1wiO1wiOmwrPVwiZlwiPT1uWzFdP28oYyxuKTpuK1wie1wiK28oYyxcImtcIj09blsxXT9cIlwiOnQpK1wifVwiOlwib2JqZWN0XCI9PXR5cGVvZiBjP2wrPW8oYyx0P3QucmVwbGFjZSgvKFteLF0pKy9nLGU9Pm4ucmVwbGFjZSgvKFteLF0qOlxcUytcXChbXildKlxcKSl8KFteLF0pKy9nLHQ9Pi8mLy50ZXN0KHQpP3QucmVwbGFjZSgvJi9nLGUpOmU/ZStcIiBcIit0OnQpKTpuKTpudWxsIT1jJiYobj0vXi0tLy50ZXN0KG4pP246bi5yZXBsYWNlKC9bQS1aXS9nLFwiLSQmXCIpLnRvTG93ZXJDYXNlKCksYSs9by5wP28ucChuLGMpOm4rXCI6XCIrYytcIjtcIil9cmV0dXJuIHIrKHQmJmE/dCtcIntcIithK1wifVwiOmEpK2x9LGM9e30scz1lPT57aWYoXCJvYmplY3RcIj09dHlwZW9mIGUpe2xldCB0PVwiXCI7Zm9yKGxldCByIGluIGUpdCs9citzKGVbcl0pO3JldHVybiB0fXJldHVybiBlfSxpPShlLHQscixpLHApPT57bGV0IHU9cyhlKSxkPWNbdV18fChjW3VdPShlPT57bGV0IHQ9MCxyPTExO2Zvcig7dDxlLmxlbmd0aDspcj0xMDEqcitlLmNoYXJDb2RlQXQodCsrKT4+PjA7cmV0dXJuXCJnb1wiK3J9KSh1KSk7aWYoIWNbZF0pe2xldCB0PXUhPT1lP2U6KGU9PntsZXQgdCxyLG89W3t9XTtmb3IoO3Q9bC5leGVjKGUucmVwbGFjZShhLFwiXCIpKTspdFs0XT9vLnNoaWZ0KCk6dFszXT8ocj10WzNdLnJlcGxhY2UobixcIiBcIikudHJpbSgpLG8udW5zaGlmdChvWzBdW3JdPW9bMF1bcl18fHt9KSk6b1swXVt0WzFdXT10WzJdLnJlcGxhY2UobixcIiBcIikudHJpbSgpO3JldHVybiBvWzBdfSkoZSk7Y1tkXT1vKHA/e1tcIkBrZXlmcmFtZXMgXCIrZF06dH06dCxyP1wiXCI6XCIuXCIrZCl9bGV0IGY9ciYmYy5nP2MuZzpudWxsO3JldHVybiByJiYoYy5nPWNbZF0pLCgoZSx0LHIsbCk9PntsP3QuZGF0YT10LmRhdGEucmVwbGFjZShsLGUpOi0xPT09dC5kYXRhLmluZGV4T2YoZSkmJih0LmRhdGE9cj9lK3QuZGF0YTp0LmRhdGErZSl9KShjW2RdLHQsaSxmKSxkfSxwPShlLHQscik9PmUucmVkdWNlKChlLGwsYSk9PntsZXQgbj10W2FdO2lmKG4mJm4uY2FsbCl7bGV0IGU9bihyKSx0PWUmJmUucHJvcHMmJmUucHJvcHMuY2xhc3NOYW1lfHwvXmdvLy50ZXN0KGUpJiZlO249dD9cIi5cIit0OmUmJlwib2JqZWN0XCI9PXR5cGVvZiBlP2UucHJvcHM/XCJcIjpvKGUsXCJcIik6ITE9PT1lP1wiXCI6ZX1yZXR1cm4gZStsKyhudWxsPT1uP1wiXCI6bil9LFwiXCIpO2Z1bmN0aW9uIHUoZSl7bGV0IHI9dGhpc3x8e30sbD1lLmNhbGw/ZShyLnApOmU7cmV0dXJuIGkobC51bnNoaWZ0P2wucmF3P3AobCxbXS5zbGljZS5jYWxsKGFyZ3VtZW50cywxKSxyLnApOmwucmVkdWNlKChlLHQpPT5PYmplY3QuYXNzaWduKGUsdCYmdC5jYWxsP3Qoci5wKTp0KSx7fSk6bCx0KHIudGFyZ2V0KSxyLmcsci5vLHIuayl9bGV0IGQsZixnLGI9dS5iaW5kKHtnOjF9KSxoPXUuYmluZCh7azoxfSk7ZnVuY3Rpb24gbShlLHQscixsKXtvLnA9dCxkPWUsZj1yLGc9bH1mdW5jdGlvbiBqKGUsdCl7bGV0IHI9dGhpc3x8e307cmV0dXJuIGZ1bmN0aW9uKCl7bGV0IGw9YXJndW1lbnRzO2Z1bmN0aW9uIGEobixvKXtsZXQgYz1PYmplY3QuYXNzaWduKHt9LG4pLHM9Yy5jbGFzc05hbWV8fGEuY2xhc3NOYW1lO3IucD1PYmplY3QuYXNzaWduKHt0aGVtZTpmJiZmKCl9LGMpLHIubz0vICpnb1xcZCsvLnRlc3QocyksYy5jbGFzc05hbWU9dS5hcHBseShyLGwpKyhzP1wiIFwiK3M6XCJcIiksdCYmKGMucmVmPW8pO2xldCBpPWU7cmV0dXJuIGVbMF0mJihpPWMuYXN8fGUsZGVsZXRlIGMuYXMpLGcmJmlbMF0mJmcoYyksZChpLGMpfXJldHVybiB0P3QoYSk6YX19ZXhwb3J0e3UgYXMgY3NzLHIgYXMgZXh0cmFjdENzcyxiIGFzIGdsb2IsaCBhcyBrZXlmcmFtZXMsbSBhcyBzZXR1cCxqIGFzIHN0eWxlZH07XG4iLCJcInVzZSBjbGllbnRcIjtcbnZhciBXPWU9PnR5cGVvZiBlPT1cImZ1bmN0aW9uXCIsZj0oZSx0KT0+VyhlKT9lKHQpOmU7dmFyIEY9KCgpPT57bGV0IGU9MDtyZXR1cm4oKT0+KCsrZSkudG9TdHJpbmcoKX0pKCksQT0oKCk9PntsZXQgZTtyZXR1cm4oKT0+e2lmKGU9PT12b2lkIDAmJnR5cGVvZiB3aW5kb3c8XCJ1XCIpe2xldCB0PW1hdGNoTWVkaWEoXCIocHJlZmVycy1yZWR1Y2VkLW1vdGlvbjogcmVkdWNlKVwiKTtlPSF0fHx0Lm1hdGNoZXN9cmV0dXJuIGV9fSkoKTtpbXBvcnR7dXNlRWZmZWN0IGFzIEgsdXNlU3RhdGUgYXMgaix1c2VSZWYgYXMgUX1mcm9tXCJyZWFjdFwiO3ZhciBZPTIwO3ZhciBVPShlLHQpPT57c3dpdGNoKHQudHlwZSl7Y2FzZSAwOnJldHVybnsuLi5lLHRvYXN0czpbdC50b2FzdCwuLi5lLnRvYXN0c10uc2xpY2UoMCxZKX07Y2FzZSAxOnJldHVybnsuLi5lLHRvYXN0czplLnRvYXN0cy5tYXAobz0+by5pZD09PXQudG9hc3QuaWQ/ey4uLm8sLi4udC50b2FzdH06byl9O2Nhc2UgMjpsZXR7dG9hc3Q6cn09dDtyZXR1cm4gVShlLHt0eXBlOmUudG9hc3RzLmZpbmQobz0+by5pZD09PXIuaWQpPzE6MCx0b2FzdDpyfSk7Y2FzZSAzOmxldHt0b2FzdElkOnN9PXQ7cmV0dXJuey4uLmUsdG9hc3RzOmUudG9hc3RzLm1hcChvPT5vLmlkPT09c3x8cz09PXZvaWQgMD97Li4ubyxkaXNtaXNzZWQ6ITAsdmlzaWJsZTohMX06byl9O2Nhc2UgNDpyZXR1cm4gdC50b2FzdElkPT09dm9pZCAwP3suLi5lLHRvYXN0czpbXX06ey4uLmUsdG9hc3RzOmUudG9hc3RzLmZpbHRlcihvPT5vLmlkIT09dC50b2FzdElkKX07Y2FzZSA1OnJldHVybnsuLi5lLHBhdXNlZEF0OnQudGltZX07Y2FzZSA2OmxldCBhPXQudGltZS0oZS5wYXVzZWRBdHx8MCk7cmV0dXJuey4uLmUscGF1c2VkQXQ6dm9pZCAwLHRvYXN0czplLnRvYXN0cy5tYXAobz0+KHsuLi5vLHBhdXNlRHVyYXRpb246by5wYXVzZUR1cmF0aW9uK2F9KSl9fX0sUD1bXSx5PXt0b2FzdHM6W10scGF1c2VkQXQ6dm9pZCAwfSx1PWU9Pnt5PVUoeSxlKSxQLmZvckVhY2godD0+e3QoeSl9KX0scT17Ymxhbms6NGUzLGVycm9yOjRlMyxzdWNjZXNzOjJlMyxsb2FkaW5nOjEvMCxjdXN0b206NGUzfSxEPShlPXt9KT0+e2xldFt0LHJdPWooeSkscz1RKHkpO0goKCk9PihzLmN1cnJlbnQhPT15JiZyKHkpLFAucHVzaChyKSwoKT0+e2xldCBvPVAuaW5kZXhPZihyKTtvPi0xJiZQLnNwbGljZShvLDEpfSksW10pO2xldCBhPXQudG9hc3RzLm1hcChvPT57dmFyIG4saSxwO3JldHVybnsuLi5lLC4uLmVbby50eXBlXSwuLi5vLHJlbW92ZURlbGF5Om8ucmVtb3ZlRGVsYXl8fCgobj1lW28udHlwZV0pPT1udWxsP3ZvaWQgMDpuLnJlbW92ZURlbGF5KXx8KGU9PW51bGw/dm9pZCAwOmUucmVtb3ZlRGVsYXkpLGR1cmF0aW9uOm8uZHVyYXRpb258fCgoaT1lW28udHlwZV0pPT1udWxsP3ZvaWQgMDppLmR1cmF0aW9uKXx8KGU9PW51bGw/dm9pZCAwOmUuZHVyYXRpb24pfHxxW28udHlwZV0sc3R5bGU6ey4uLmUuc3R5bGUsLi4uKHA9ZVtvLnR5cGVdKT09bnVsbD92b2lkIDA6cC5zdHlsZSwuLi5vLnN0eWxlfX19KTtyZXR1cm57Li4udCx0b2FzdHM6YX19O3ZhciBKPShlLHQ9XCJibGFua1wiLHIpPT4oe2NyZWF0ZWRBdDpEYXRlLm5vdygpLHZpc2libGU6ITAsZGlzbWlzc2VkOiExLHR5cGU6dCxhcmlhUHJvcHM6e3JvbGU6XCJzdGF0dXNcIixcImFyaWEtbGl2ZVwiOlwicG9saXRlXCJ9LG1lc3NhZ2U6ZSxwYXVzZUR1cmF0aW9uOjAsLi4ucixpZDoocj09bnVsbD92b2lkIDA6ci5pZCl8fEYoKX0pLHg9ZT0+KHQscik9PntsZXQgcz1KKHQsZSxyKTtyZXR1cm4gdSh7dHlwZToyLHRvYXN0OnN9KSxzLmlkfSxjPShlLHQpPT54KFwiYmxhbmtcIikoZSx0KTtjLmVycm9yPXgoXCJlcnJvclwiKTtjLnN1Y2Nlc3M9eChcInN1Y2Nlc3NcIik7Yy5sb2FkaW5nPXgoXCJsb2FkaW5nXCIpO2MuY3VzdG9tPXgoXCJjdXN0b21cIik7Yy5kaXNtaXNzPWU9Pnt1KHt0eXBlOjMsdG9hc3RJZDplfSl9O2MucmVtb3ZlPWU9PnUoe3R5cGU6NCx0b2FzdElkOmV9KTtjLnByb21pc2U9KGUsdCxyKT0+e2xldCBzPWMubG9hZGluZyh0LmxvYWRpbmcsey4uLnIsLi4ucj09bnVsbD92b2lkIDA6ci5sb2FkaW5nfSk7cmV0dXJuIHR5cGVvZiBlPT1cImZ1bmN0aW9uXCImJihlPWUoKSksZS50aGVuKGE9PntsZXQgbz10LnN1Y2Nlc3M/Zih0LnN1Y2Nlc3MsYSk6dm9pZCAwO3JldHVybiBvP2Muc3VjY2VzcyhvLHtpZDpzLC4uLnIsLi4ucj09bnVsbD92b2lkIDA6ci5zdWNjZXNzfSk6Yy5kaXNtaXNzKHMpLGF9KS5jYXRjaChhPT57bGV0IG89dC5lcnJvcj9mKHQuZXJyb3IsYSk6dm9pZCAwO28/Yy5lcnJvcihvLHtpZDpzLC4uLnIsLi4ucj09bnVsbD92b2lkIDA6ci5lcnJvcn0pOmMuZGlzbWlzcyhzKX0pLGV9O2ltcG9ydHt1c2VFZmZlY3QgYXMgJCx1c2VDYWxsYmFjayBhcyBMfWZyb21cInJlYWN0XCI7dmFyIEs9KGUsdCk9Pnt1KHt0eXBlOjEsdG9hc3Q6e2lkOmUsaGVpZ2h0OnR9fSl9LFg9KCk9Pnt1KHt0eXBlOjUsdGltZTpEYXRlLm5vdygpfSl9LGI9bmV3IE1hcCxaPTFlMyxlZT0oZSx0PVopPT57aWYoYi5oYXMoZSkpcmV0dXJuO2xldCByPXNldFRpbWVvdXQoKCk9PntiLmRlbGV0ZShlKSx1KHt0eXBlOjQsdG9hc3RJZDplfSl9LHQpO2Iuc2V0KGUscil9LE89ZT0+e2xldHt0b2FzdHM6dCxwYXVzZWRBdDpyfT1EKGUpOyQoKCk9PntpZihyKXJldHVybjtsZXQgbz1EYXRlLm5vdygpLG49dC5tYXAoaT0+e2lmKGkuZHVyYXRpb249PT0xLzApcmV0dXJuO2xldCBwPShpLmR1cmF0aW9ufHwwKStpLnBhdXNlRHVyYXRpb24tKG8taS5jcmVhdGVkQXQpO2lmKHA8MCl7aS52aXNpYmxlJiZjLmRpc21pc3MoaS5pZCk7cmV0dXJufXJldHVybiBzZXRUaW1lb3V0KCgpPT5jLmRpc21pc3MoaS5pZCkscCl9KTtyZXR1cm4oKT0+e24uZm9yRWFjaChpPT5pJiZjbGVhclRpbWVvdXQoaSkpfX0sW3Qscl0pO2xldCBzPUwoKCk9PntyJiZ1KHt0eXBlOjYsdGltZTpEYXRlLm5vdygpfSl9LFtyXSksYT1MKChvLG4pPT57bGV0e3JldmVyc2VPcmRlcjppPSExLGd1dHRlcjpwPTgsZGVmYXVsdFBvc2l0aW9uOmR9PW58fHt9LGg9dC5maWx0ZXIobT0+KG0ucG9zaXRpb258fGQpPT09KG8ucG9zaXRpb258fGQpJiZtLmhlaWdodCksdj1oLmZpbmRJbmRleChtPT5tLmlkPT09by5pZCksUz1oLmZpbHRlcigobSxFKT0+RTx2JiZtLnZpc2libGUpLmxlbmd0aDtyZXR1cm4gaC5maWx0ZXIobT0+bS52aXNpYmxlKS5zbGljZSguLi5pP1tTKzFdOlswLFNdKS5yZWR1Y2UoKG0sRSk9Pm0rKEUuaGVpZ2h0fHwwKStwLDApfSxbdF0pO3JldHVybiAkKCgpPT57dC5mb3JFYWNoKG89PntpZihvLmRpc21pc3NlZCllZShvLmlkLG8ucmVtb3ZlRGVsYXkpO2Vsc2V7bGV0IG49Yi5nZXQoby5pZCk7biYmKGNsZWFyVGltZW91dChuKSxiLmRlbGV0ZShvLmlkKSl9fSl9LFt0XSkse3RvYXN0czp0LGhhbmRsZXJzOnt1cGRhdGVIZWlnaHQ6SyxzdGFydFBhdXNlOlgsZW5kUGF1c2U6cyxjYWxjdWxhdGVPZmZzZXQ6YX19fTtpbXBvcnQqYXMgbCBmcm9tXCJyZWFjdFwiO2ltcG9ydHtzdHlsZWQgYXMgQixrZXlmcmFtZXMgYXMgen1mcm9tXCJnb29iZXJcIjtpbXBvcnQqYXMgZyBmcm9tXCJyZWFjdFwiO2ltcG9ydHtzdHlsZWQgYXMgdyxrZXlmcmFtZXMgYXMgbWV9ZnJvbVwiZ29vYmVyXCI7aW1wb3J0e3N0eWxlZCBhcyB0ZSxrZXlmcmFtZXMgYXMgSX1mcm9tXCJnb29iZXJcIjt2YXIgb2U9SWBcbmZyb20ge1xuICB0cmFuc2Zvcm06IHNjYWxlKDApIHJvdGF0ZSg0NWRlZyk7XG5cdG9wYWNpdHk6IDA7XG59XG50byB7XG4gdHJhbnNmb3JtOiBzY2FsZSgxKSByb3RhdGUoNDVkZWcpO1xuICBvcGFjaXR5OiAxO1xufWAscmU9SWBcbmZyb20ge1xuICB0cmFuc2Zvcm06IHNjYWxlKDApO1xuICBvcGFjaXR5OiAwO1xufVxudG8ge1xuICB0cmFuc2Zvcm06IHNjYWxlKDEpO1xuICBvcGFjaXR5OiAxO1xufWAsc2U9SWBcbmZyb20ge1xuICB0cmFuc2Zvcm06IHNjYWxlKDApIHJvdGF0ZSg5MGRlZyk7XG5cdG9wYWNpdHk6IDA7XG59XG50byB7XG4gIHRyYW5zZm9ybTogc2NhbGUoMSkgcm90YXRlKDkwZGVnKTtcblx0b3BhY2l0eTogMTtcbn1gLGs9dGUoXCJkaXZcIilgXG4gIHdpZHRoOiAyMHB4O1xuICBvcGFjaXR5OiAwO1xuICBoZWlnaHQ6IDIwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJhY2tncm91bmQ6ICR7ZT0+ZS5wcmltYXJ5fHxcIiNmZjRiNGJcIn07XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xuXG4gIGFuaW1hdGlvbjogJHtvZX0gMC4zcyBjdWJpYy1iZXppZXIoMC4xNzUsIDAuODg1LCAwLjMyLCAxLjI3NSlcbiAgICBmb3J3YXJkcztcbiAgYW5pbWF0aW9uLWRlbGF5OiAxMDBtcztcblxuICAmOmFmdGVyLFxuICAmOmJlZm9yZSB7XG4gICAgY29udGVudDogJyc7XG4gICAgYW5pbWF0aW9uOiAke3JlfSAwLjE1cyBlYXNlLW91dCBmb3J3YXJkcztcbiAgICBhbmltYXRpb24tZGVsYXk6IDE1MG1zO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBib3JkZXItcmFkaXVzOiAzcHg7XG4gICAgb3BhY2l0eTogMDtcbiAgICBiYWNrZ3JvdW5kOiAke2U9PmUuc2Vjb25kYXJ5fHxcIiNmZmZcIn07XG4gICAgYm90dG9tOiA5cHg7XG4gICAgbGVmdDogNHB4O1xuICAgIGhlaWdodDogMnB4O1xuICAgIHdpZHRoOiAxMnB4O1xuICB9XG5cbiAgJjpiZWZvcmUge1xuICAgIGFuaW1hdGlvbjogJHtzZX0gMC4xNXMgZWFzZS1vdXQgZm9yd2FyZHM7XG4gICAgYW5pbWF0aW9uLWRlbGF5OiAxODBtcztcbiAgICB0cmFuc2Zvcm06IHJvdGF0ZSg5MGRlZyk7XG4gIH1cbmA7aW1wb3J0e3N0eWxlZCBhcyBhZSxrZXlmcmFtZXMgYXMgaWV9ZnJvbVwiZ29vYmVyXCI7dmFyIG5lPWllYFxuICBmcm9tIHtcbiAgICB0cmFuc2Zvcm06IHJvdGF0ZSgwZGVnKTtcbiAgfVxuICB0byB7XG4gICAgdHJhbnNmb3JtOiByb3RhdGUoMzYwZGVnKTtcbiAgfVxuYCxWPWFlKFwiZGl2XCIpYFxuICB3aWR0aDogMTJweDtcbiAgaGVpZ2h0OiAxMnB4O1xuICBib3gtc2l6aW5nOiBib3JkZXItYm94O1xuICBib3JkZXI6IDJweCBzb2xpZDtcbiAgYm9yZGVyLXJhZGl1czogMTAwJTtcbiAgYm9yZGVyLWNvbG9yOiAke2U9PmUuc2Vjb25kYXJ5fHxcIiNlMGUwZTBcIn07XG4gIGJvcmRlci1yaWdodC1jb2xvcjogJHtlPT5lLnByaW1hcnl8fFwiIzYxNjE2MVwifTtcbiAgYW5pbWF0aW9uOiAke25lfSAxcyBsaW5lYXIgaW5maW5pdGU7XG5gO2ltcG9ydHtzdHlsZWQgYXMgY2Usa2V5ZnJhbWVzIGFzIE59ZnJvbVwiZ29vYmVyXCI7dmFyIHBlPU5gXG5mcm9tIHtcbiAgdHJhbnNmb3JtOiBzY2FsZSgwKSByb3RhdGUoNDVkZWcpO1xuXHRvcGFjaXR5OiAwO1xufVxudG8ge1xuICB0cmFuc2Zvcm06IHNjYWxlKDEpIHJvdGF0ZSg0NWRlZyk7XG5cdG9wYWNpdHk6IDE7XG59YCxkZT1OYFxuMCUge1xuXHRoZWlnaHQ6IDA7XG5cdHdpZHRoOiAwO1xuXHRvcGFjaXR5OiAwO1xufVxuNDAlIHtcbiAgaGVpZ2h0OiAwO1xuXHR3aWR0aDogNnB4O1xuXHRvcGFjaXR5OiAxO1xufVxuMTAwJSB7XG4gIG9wYWNpdHk6IDE7XG4gIGhlaWdodDogMTBweDtcbn1gLF89Y2UoXCJkaXZcIilgXG4gIHdpZHRoOiAyMHB4O1xuICBvcGFjaXR5OiAwO1xuICBoZWlnaHQ6IDIwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIGJhY2tncm91bmQ6ICR7ZT0+ZS5wcmltYXJ5fHxcIiM2MWQzNDVcIn07XG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgdHJhbnNmb3JtOiByb3RhdGUoNDVkZWcpO1xuXG4gIGFuaW1hdGlvbjogJHtwZX0gMC4zcyBjdWJpYy1iZXppZXIoMC4xNzUsIDAuODg1LCAwLjMyLCAxLjI3NSlcbiAgICBmb3J3YXJkcztcbiAgYW5pbWF0aW9uLWRlbGF5OiAxMDBtcztcbiAgJjphZnRlciB7XG4gICAgY29udGVudDogJyc7XG4gICAgYm94LXNpemluZzogYm9yZGVyLWJveDtcbiAgICBhbmltYXRpb246ICR7ZGV9IDAuMnMgZWFzZS1vdXQgZm9yd2FyZHM7XG4gICAgb3BhY2l0eTogMDtcbiAgICBhbmltYXRpb24tZGVsYXk6IDIwMG1zO1xuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcbiAgICBib3JkZXItcmlnaHQ6IDJweCBzb2xpZDtcbiAgICBib3JkZXItYm90dG9tOiAycHggc29saWQ7XG4gICAgYm9yZGVyLWNvbG9yOiAke2U9PmUuc2Vjb25kYXJ5fHxcIiNmZmZcIn07XG4gICAgYm90dG9tOiA2cHg7XG4gICAgbGVmdDogNnB4O1xuICAgIGhlaWdodDogMTBweDtcbiAgICB3aWR0aDogNnB4O1xuICB9XG5gO3ZhciB1ZT13KFwiZGl2XCIpYFxuICBwb3NpdGlvbjogYWJzb2x1dGU7XG5gLGxlPXcoXCJkaXZcIilgXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1pbi13aWR0aDogMjBweDtcbiAgbWluLWhlaWdodDogMjBweDtcbmAsZmU9bWVgXG5mcm9tIHtcbiAgdHJhbnNmb3JtOiBzY2FsZSgwLjYpO1xuICBvcGFjaXR5OiAwLjQ7XG59XG50byB7XG4gIHRyYW5zZm9ybTogc2NhbGUoMSk7XG4gIG9wYWNpdHk6IDE7XG59YCxUZT13KFwiZGl2XCIpYFxuICBwb3NpdGlvbjogcmVsYXRpdmU7XG4gIHRyYW5zZm9ybTogc2NhbGUoMC42KTtcbiAgb3BhY2l0eTogMC40O1xuICBtaW4td2lkdGg6IDIwcHg7XG4gIGFuaW1hdGlvbjogJHtmZX0gMC4zcyAwLjEycyBjdWJpYy1iZXppZXIoMC4xNzUsIDAuODg1LCAwLjMyLCAxLjI3NSlcbiAgICBmb3J3YXJkcztcbmAsTT0oe3RvYXN0OmV9KT0+e2xldHtpY29uOnQsdHlwZTpyLGljb25UaGVtZTpzfT1lO3JldHVybiB0IT09dm9pZCAwP3R5cGVvZiB0PT1cInN0cmluZ1wiP2cuY3JlYXRlRWxlbWVudChUZSxudWxsLHQpOnQ6cj09PVwiYmxhbmtcIj9udWxsOmcuY3JlYXRlRWxlbWVudChsZSxudWxsLGcuY3JlYXRlRWxlbWVudChWLHsuLi5zfSksciE9PVwibG9hZGluZ1wiJiZnLmNyZWF0ZUVsZW1lbnQodWUsbnVsbCxyPT09XCJlcnJvclwiP2cuY3JlYXRlRWxlbWVudChrLHsuLi5zfSk6Zy5jcmVhdGVFbGVtZW50KF8sey4uLnN9KSkpfTt2YXIgeWU9ZT0+YFxuMCUge3RyYW5zZm9ybTogdHJhbnNsYXRlM2QoMCwke2UqLTIwMH0lLDApIHNjYWxlKC42KTsgb3BhY2l0eTouNTt9XG4xMDAlIHt0cmFuc2Zvcm06IHRyYW5zbGF0ZTNkKDAsMCwwKSBzY2FsZSgxKTsgb3BhY2l0eToxO31cbmAsZ2U9ZT0+YFxuMCUge3RyYW5zZm9ybTogdHJhbnNsYXRlM2QoMCwwLC0xcHgpIHNjYWxlKDEpOyBvcGFjaXR5OjE7fVxuMTAwJSB7dHJhbnNmb3JtOiB0cmFuc2xhdGUzZCgwLCR7ZSotMTUwfSUsLTFweCkgc2NhbGUoLjYpOyBvcGFjaXR5OjA7fVxuYCxoZT1cIjAle29wYWNpdHk6MDt9IDEwMCV7b3BhY2l0eToxO31cIix4ZT1cIjAle29wYWNpdHk6MTt9IDEwMCV7b3BhY2l0eTowO31cIixiZT1CKFwiZGl2XCIpYFxuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBiYWNrZ3JvdW5kOiAjZmZmO1xuICBjb2xvcjogIzM2MzYzNjtcbiAgbGluZS1oZWlnaHQ6IDEuMztcbiAgd2lsbC1jaGFuZ2U6IHRyYW5zZm9ybTtcbiAgYm94LXNoYWRvdzogMCAzcHggMTBweCByZ2JhKDAsIDAsIDAsIDAuMSksIDAgM3B4IDNweCByZ2JhKDAsIDAsIDAsIDAuMDUpO1xuICBtYXgtd2lkdGg6IDM1MHB4O1xuICBwb2ludGVyLWV2ZW50czogYXV0bztcbiAgcGFkZGluZzogOHB4IDEwcHg7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbmAsU2U9QihcImRpdlwiKWBcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIG1hcmdpbjogNHB4IDEwcHg7XG4gIGNvbG9yOiBpbmhlcml0O1xuICBmbGV4OiAxIDEgYXV0bztcbiAgd2hpdGUtc3BhY2U6IHByZS1saW5lO1xuYCxBZT0oZSx0KT0+e2xldCBzPWUuaW5jbHVkZXMoXCJ0b3BcIik/MTotMSxbYSxvXT1BKCk/W2hlLHhlXTpbeWUocyksZ2UocyldO3JldHVybnthbmltYXRpb246dD9gJHt6KGEpfSAwLjM1cyBjdWJpYy1iZXppZXIoLjIxLDEuMDIsLjczLDEpIGZvcndhcmRzYDpgJHt6KG8pfSAwLjRzIGZvcndhcmRzIGN1YmljLWJlemllciguMDYsLjcxLC41NSwxKWB9fSxDPWwubWVtbygoe3RvYXN0OmUscG9zaXRpb246dCxzdHlsZTpyLGNoaWxkcmVuOnN9KT0+e2xldCBhPWUuaGVpZ2h0P0FlKGUucG9zaXRpb258fHR8fFwidG9wLWNlbnRlclwiLGUudmlzaWJsZSk6e29wYWNpdHk6MH0sbz1sLmNyZWF0ZUVsZW1lbnQoTSx7dG9hc3Q6ZX0pLG49bC5jcmVhdGVFbGVtZW50KFNlLHsuLi5lLmFyaWFQcm9wc30sZihlLm1lc3NhZ2UsZSkpO3JldHVybiBsLmNyZWF0ZUVsZW1lbnQoYmUse2NsYXNzTmFtZTplLmNsYXNzTmFtZSxzdHlsZTp7Li4uYSwuLi5yLC4uLmUuc3R5bGV9fSx0eXBlb2Ygcz09XCJmdW5jdGlvblwiP3Moe2ljb246byxtZXNzYWdlOm59KTpsLmNyZWF0ZUVsZW1lbnQobC5GcmFnbWVudCxudWxsLG8sbikpfSk7aW1wb3J0e2NzcyBhcyBQZSxzZXR1cCBhcyBSZX1mcm9tXCJnb29iZXJcIjtpbXBvcnQqYXMgVCBmcm9tXCJyZWFjdFwiO1JlKFQuY3JlYXRlRWxlbWVudCk7dmFyIHZlPSh7aWQ6ZSxjbGFzc05hbWU6dCxzdHlsZTpyLG9uSGVpZ2h0VXBkYXRlOnMsY2hpbGRyZW46YX0pPT57bGV0IG89VC51c2VDYWxsYmFjayhuPT57aWYobil7bGV0IGk9KCk9PntsZXQgcD1uLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLmhlaWdodDtzKGUscCl9O2koKSxuZXcgTXV0YXRpb25PYnNlcnZlcihpKS5vYnNlcnZlKG4se3N1YnRyZWU6ITAsY2hpbGRMaXN0OiEwLGNoYXJhY3RlckRhdGE6ITB9KX19LFtlLHNdKTtyZXR1cm4gVC5jcmVhdGVFbGVtZW50KFwiZGl2XCIse3JlZjpvLGNsYXNzTmFtZTp0LHN0eWxlOnJ9LGEpfSxFZT0oZSx0KT0+e2xldCByPWUuaW5jbHVkZXMoXCJ0b3BcIikscz1yP3t0b3A6MH06e2JvdHRvbTowfSxhPWUuaW5jbHVkZXMoXCJjZW50ZXJcIik/e2p1c3RpZnlDb250ZW50OlwiY2VudGVyXCJ9OmUuaW5jbHVkZXMoXCJyaWdodFwiKT97anVzdGlmeUNvbnRlbnQ6XCJmbGV4LWVuZFwifTp7fTtyZXR1cm57bGVmdDowLHJpZ2h0OjAsZGlzcGxheTpcImZsZXhcIixwb3NpdGlvbjpcImFic29sdXRlXCIsdHJhbnNpdGlvbjpBKCk/dm9pZCAwOlwiYWxsIDIzMG1zIGN1YmljLWJlemllciguMjEsMS4wMiwuNzMsMSlcIix0cmFuc2Zvcm06YHRyYW5zbGF0ZVkoJHt0KihyPzE6LTEpfXB4KWAsLi4ucywuLi5hfX0sRGU9UGVgXG4gIHotaW5kZXg6IDk5OTk7XG4gID4gKiB7XG4gICAgcG9pbnRlci1ldmVudHM6IGF1dG87XG4gIH1cbmAsUj0xNixPZT0oe3JldmVyc2VPcmRlcjplLHBvc2l0aW9uOnQ9XCJ0b3AtY2VudGVyXCIsdG9hc3RPcHRpb25zOnIsZ3V0dGVyOnMsY2hpbGRyZW46YSxjb250YWluZXJTdHlsZTpvLGNvbnRhaW5lckNsYXNzTmFtZTpufSk9PntsZXR7dG9hc3RzOmksaGFuZGxlcnM6cH09TyhyKTtyZXR1cm4gVC5jcmVhdGVFbGVtZW50KFwiZGl2XCIse2lkOlwiX3JodF90b2FzdGVyXCIsc3R5bGU6e3Bvc2l0aW9uOlwiZml4ZWRcIix6SW5kZXg6OTk5OSx0b3A6UixsZWZ0OlIscmlnaHQ6Uixib3R0b206Uixwb2ludGVyRXZlbnRzOlwibm9uZVwiLC4uLm99LGNsYXNzTmFtZTpuLG9uTW91c2VFbnRlcjpwLnN0YXJ0UGF1c2Usb25Nb3VzZUxlYXZlOnAuZW5kUGF1c2V9LGkubWFwKGQ9PntsZXQgaD1kLnBvc2l0aW9ufHx0LHY9cC5jYWxjdWxhdGVPZmZzZXQoZCx7cmV2ZXJzZU9yZGVyOmUsZ3V0dGVyOnMsZGVmYXVsdFBvc2l0aW9uOnR9KSxTPUVlKGgsdik7cmV0dXJuIFQuY3JlYXRlRWxlbWVudCh2ZSx7aWQ6ZC5pZCxrZXk6ZC5pZCxvbkhlaWdodFVwZGF0ZTpwLnVwZGF0ZUhlaWdodCxjbGFzc05hbWU6ZC52aXNpYmxlP0RlOlwiXCIsc3R5bGU6U30sZC50eXBlPT09XCJjdXN0b21cIj9mKGQubWVzc2FnZSxkKTphP2EoZCk6VC5jcmVhdGVFbGVtZW50KEMse3RvYXN0OmQscG9zaXRpb246aH0pKX0pKX07dmFyIFZ0PWM7ZXhwb3J0e18gYXMgQ2hlY2ttYXJrSWNvbixrIGFzIEVycm9ySWNvbixWIGFzIExvYWRlckljb24sQyBhcyBUb2FzdEJhcixNIGFzIFRvYXN0SWNvbixPZSBhcyBUb2FzdGVyLFZ0IGFzIGRlZmF1bHQsZiBhcyByZXNvbHZlVmFsdWUsYyBhcyB0b2FzdCxPIGFzIHVzZVRvYXN0ZXIsRCBhcyB1c2VUb2FzdGVyU3RvcmV9O1xuLy8jIHNvdXJjZU1hcHBpbmdVUkw9aW5kZXgubWpzLm1hcCIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuX193ZWJwYWNrX3JlcXVpcmVfXy5uID0gKG1vZHVsZSkgPT4ge1xuXHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cblx0XHQoKSA9PiAobW9kdWxlWydkZWZhdWx0J10pIDpcblx0XHQoKSA9PiAobW9kdWxlKTtcblx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgeyBhOiBnZXR0ZXIgfSk7XG5cdHJldHVybiBnZXR0ZXI7XG59OyIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgeyBhZGRGaWx0ZXIgfSBmcm9tICdAd29yZHByZXNzL2hvb2tzJztcbmltcG9ydCB7IGdldEFsbENvdXBvbldDIH0gZnJvbSAnQGFjdGlvbnMvY291cG9uJztcblxuYWRkRmlsdGVyKCd3a3djcG9zX3Nob3dfcHJpbnRfaW52b2ljZV9za2lwX3BvcHVwX2FmdGVyX3BheScsICd3b28tYXV0by1wcmludC1pbnZvaWNlJywgKGlzX3ByaW50LCBvcmRlcl9kYXRhKSA9PiB7XG5cbiAgICBjb25zdCB7IGRpc3BhdGNoIH0gPSB3aW5kb3cucG9zU3RvcmU7XG5cbiAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgZGlzcGF0Y2goZ2V0QWxsQ291cG9uV0MoKSk7XG4gICAgfSwgNTAwKTtcblxuICAgIHJldHVybiBmYWxzZTtcbn0pO1xuIl0sIm5hbWVzIjpbInRyYW5zbGF0aW9uIiwid2t3Y3Bvc192YXJpYWJsZSIsImRhdGFiYXNlIiwiUE9TUG9zdFJlcXVlc3QiLCJnZXRUb2FzdER1cmF0aW9uIiwiYXBwbHlGaWx0ZXJzIiwiZG9BY3Rpb24iLCJfXyIsInRvYXN0Iiwic2V0TG9hZGVyIiwiQUREX01FVEFfREFUQV9JTl9QT1NfQ0FSVCIsIkFERF9NRVRBX0RBVEFfSU5fUE9TX1JFX0NBUlQiLCJQRVJGT1JNX0FDVElPTl9JTl9QT1NfUkVfQ0FSVCIsIlBFUkZPUk1fQUNUSU9OX0lOX1BPU19DQVJUIiwiRklMVEVSX1JFTU9WRV9DQVJUX1BST0RVQ1QiLCJBRERfQURESVRJT05BTF9LRVlfSU5fREIiLCJBRERfQURESVRJT05BTF9LRVlfSU5fUFJPRFVDVF9EQVRBIiwiUE9TX0hPTERfQ0FSVFMiLCJXS1dDUE9TX01BTkFHRV9QUk9EVUNUX01FVEFfSU5fQ0FSVCIsIlBPU19DQVJUIiwiV0tXQ1BPU19QRVJGT1JNX0lTX0NBUlRfUFVUIiwiVVBEQVRFX0RJU0NPVU5UX0lOX0NBUlRfVE9UQUwiLCJQRVJGT1JNX0FDVElPTl9PTl9TRVRfQ0FSVF9QUk9EVUNUUyIsIldLV0NQT1NfTU9ESUZZX0NBUlRfREFUQV9CRUZPUkVfUFVUX09OX0NBUlQiLCJXS1dDUE9TX01PRElGWV9DQVJUX0RBVEFfQkVGT1JFX1BVVF9PTl9SRV9DQVJUIiwiTU9ESUZZX0dFVF9DT1VQT05fQU1PVU5UX0RBVEEiLCJNT0RJRllfR0VUX0NPVVBPTl9UQVhfQU1PVU5UX0RBVEEiLCJ0YXhfcmVkdWNlIiwiaW50ZXJzZWN0IiwiYTEiLCJhMiIsImZpbHRlciIsInZhbHVlIiwibWFwIiwieCIsInBhcnNlSW50IiwiaW5jbHVkZXMiLCJ2YWxpZGF0ZVByb2R1Y3RTdG9jayIsImNhcnRfbGlzdCIsImRpc3BhdGNoIiwicG9zdERhdGEiLCJjYXJ0X2RhdGEiLCJKU09OIiwic3RyaW5naWZ5IiwiUHJvbWlzZSIsInJlc29sdmUiLCJyZWplY3QiLCJjaGVja2luZ19zdG9jayIsIldLX0NIRUNLX1NUT0NLX0VORFBPSU5UIiwidGhlbiIsImpzb24iLCJub3RfdmFsaWRfcHJvZHVjdHMiLCJ1bmRlZmluZWQiLCJkZWxldGVOb3RWYWxpZFByb2R1Y3RzRnJvbUNhcnQiLCJmaW5hbF9vYmplY3QiLCJjdXJyZW50X2NhcnRfaWQiLCJnZXRTdGF0ZSIsIlVwZGF0ZV9DYXJ0IiwidXBkYXRlZCIsImxvYWRDYXJ0UHJvZHVjdHMiLCJkYmNhcnQiLCJmaW5hbF90b3RhbCIsImdldF9jYXJ0X3RvdGFsIiwiY2FydCIsImxpc3QiLCJpc0ZldGNoaW5nIiwidG90YWwiLCJnZXRfZW1wdHlfY2FydF90b3RhbCIsInNldENhcnRQcm9kdWN0cyIsInNldEhvbGRDYXJ0cyIsImhvbGRfY2FydHMiLCJ0eXBlIiwiZ2V0SG9sZENhcnRDb3VudCIsInRhYmxlIiwiY291bnQiLCJyZXMiLCJjaGFubmVsIiwiQnJvYWRjYXN0Q2hhbm5lbCIsInBvc3RNZXNzYWdlIiwicG9zU3RhdGUiLCJ3aW5kb3ciLCJwb3NTdG9yZSIsImdlbmVyYXRlVW5pcXVlVWlpZCIsInV1aWQiLCJyZXBsYWNlIiwiTWF0aCIsImZsb29yIiwicmFuZG9tIiwidG9TdHJpbmciLCJ1dWlkQXJyYXkiLCJzcGxpdCIsIm51bWJlck9mSHlwaGVucyIsImkiLCJpbnNlcnRQb3MiLCJsZW5ndGgiLCJzcGxpY2UiLCJqb2luIiwiY2xlYXJJbmRleERCIiwiY3VycmVudF9zdGF0ZSIsInBvc19jYXJ0Iiwid2hlcmUiLCJlcXVhbHMiLCJkZWxldGUiLCJwb3NfY291cG9uIiwicG9zX2Rpc2NvdW50IiwiZ2V0QWxsQ2FydFByb2R1Y3RzIiwidXNlciIsImFwaWZfc2NyaXB0IiwibG9nZ2VkX2luIiwidG9BcnJheSIsInJlc3BvbnNlIiwiY2FydF9pZCIsInZhbCIsImFkZFRvQ2FydCIsImN1cnJlbnRfY2FydCIsInByb2R1Y3RfaWQiLCJieV9iYXJjb2RlIiwiYXR0cmlidXRlX3ZhbHVlcyIsImFyZ3VtZW50cyIsIm1vZGlmaWVkV2VpZ2h0IiwicXVhbnRpdHkiLCJtZXRhIiwiX3R5cGVvZiIsInZpcnR1YWxfcHJvZHVjdCIsImltYWdlIiwiYXNzZXRzIiwicHJpY2UiLCJwcm9kdWN0X3ByaWNlIiwic3BlY2lhbCIsInN0b2NrIiwidGF4X2NsYXNzIiwidGF4IiwicHJvZHVjdF90YXgiLCJ0YXhfbGFiZWwiLCJ0YXhfZGlzcGxheV9jYXJ0IiwidGl0bGUiLCJwcm9kdWN0X25hbWUiLCJ2YXJpYXRpb25zIiwiZGF0YSIsInNlbmRfZGF0YSIsInByb2R1Y3RfZGF0YSIsImlzX3ZpcnR1YWwiLCJzdGF0ZSIsInJlc3VsdCIsIkFkZFByb2R1Y3RUb0luZGV4RGIiLCJjZGF0YSIsImluZGV4T2YiLCJjb21wYXJlIiwiYW5kIiwiZGJwcm9kdWN0cyIsInByb2R1Y3QiLCJwcm9kdWN0V2VpZ2h0Iiwid2VpZ2h0IiwialF1ZXJ5IiwiY29uZmlybSIsImNvbnRlbnQiLCJ3ZWlnaHRfdW5pdCIsIm9uQ29udGVudFJlYWR5IiwiYnV0dG9ucyIsImFwcGx5IiwidGV4dCIsImFkZF90ZXh0IiwiYnRuQ2xhc3MiLCJhY3Rpb24iLCJlIiwiZG9jdW1lbnQiLCJxdWVyeVNlbGVjdG9yIiwiaW5pTW9kaWZpZWRXZWlnaHQiLCJpc05hTiIsInBhcnNlRmxvYXQiLCJ0b0ZpeGVkIiwiaW5uZXJIVE1MIiwiY2FuY2VsIiwiZXJyb3IiLCJub19zdG9ja19hdmFpbGFibGUiLCJpZCIsImR1cmF0aW9uIiwicHJvX29wdGlvbnMiLCJwcm9kdWN0X2luZGV4IiwicHJvX3Zhcl9pZCIsInByb2R1Y3RfdmFyaWF0aW9uIiwidmFyaWF0aW9uIiwia2V5IiwidmFyX3NrdSIsImNvbmNhdCIsInZhcl9pZCIsInZhcmlhYmxlUHJvZHVjdFdlaWdodCIsIm1vZGZpZWRXZWlnaHQiLCJwcm9kdWN0X25vdF9mb3VuZCIsInByb19kYXRhIiwicHJvZHVjdHMiLCJpc3ZpcnR1YWwiLCJ1Zl9wcmljZSIsInNsdWciLCJzcGVjaWFsX3ByaWNlIiwiY2FydF9vcHRpb25zIiwicHJvZHVjdF90YXhfbGFiZWwiLCJza2lwIiwic3ltYm9sX3Bvc2l0aW9uIiwicHJvZHVjdF9pbWFnZSIsInJlbW92ZV9pZCIsImJvdWdodFdlaWdodCIsImRpc2NvdW50X3BlcmNlbnRhZ2UiLCJ2YXJfcHJpY2UiLCJ2YXJfc2FsZSIsInZhcl9hdHRyIiwiT2JqZWN0IiwidmFsdWVzIiwiZm9yRWFjaCIsImluZGV4Iiwic2xpY2UiLCJ2YXJfaW1nIiwidmFyX3NsdWciLCJBcnJheSIsImZyb20iLCJfcHJvZHVjdCRvcHRpb25zIiwiX2NhcnRfb3B0aW9ucyIsIm9wdGlvbnMiLCJzZWxlY3RlZFZhcmlhdGlvbiIsInVmX3RvdGFsIiwidWYiLCJwcm9kdWN0X3F1YW50aXR5IiwidWZfcHJvZHVjdF90b3RhbCIsInByb2R1Y3RfdG90YWwiLCJvcmdUYXgiLCJvcmlnaW5hbFByb2R1Y3RUYXgiLCJwcm9kdWN0RGF0YSIsInNrdSIsIm5hbWUiLCJyZW1vdmUiLCJjYXJ0SXRlbUlkIiwib3JpZ2luYWxUYXgiLCJjYXRlZ29yaWVzIiwid2lkdGgiLCJoZWlnaHQiLCJ2aXJ0dWFsIiwiZGltZW5zaW9uX3VuaXQiLCJhcnJheV9wdXNoZXIiLCJpc19jYXJ0X3B1dCIsInB1dCIsImNhdGNoIiwiY29uc29sZSIsIm1lc3NhZ2UiLCJFcnJvciIsIlJlbW92ZUNhcnQiLCJuZXdfY2FydF9pZCIsIkdldEFsbENhcnREQiIsIlJlbW92ZUNhcnRQcm9kdWN0IiwicmVtb3ZlciIsIml0ZW0iLCJkaXNjb3VudCIsIm9iaiIsIm1vZGlmeSIsIk1vZGlmeUhvbGRDYXJ0IiwiY2FydF9vYmoiLCJhZGQiLCJNb2RpZnlDYXJ0IiwicXR5IiwibW9kaWZpZWRQcmljZSIsIm1vZGlmaWVkUXVhbnRpdHkiLCJub3RlIiwiTW9kaWZ5UHJvZHVjdFRvSW5kZXhEYiIsImN1cnJlbnRfY2FydF9sZW5ndGgiLCJrZXlzIiwid2VpZ2h0X2Rpc2NvdW50X3BlcmNlbnRhZ2UiLCJzaW5nbGVfdGF4IiwibCIsIm9wdGlvbl9zdG9jayIsImVhY2giLCJmb3IiLCJjYXJ0X3RvdGFsIiwiY2FydF9zdWJ0b3RhbCIsInRvdGFsX2Rpc2NvdW50IiwidGF4X3RvdGFsIiwic3RhdGVfY2FydCIsImNhcnRfcHJvZHVjdHMiLCJzdGF0ZV9kaXNjb3VudCIsInN0YXRlX3RheCIsInN0YXRlX2NvdXBvbiIsImNvdXBvbiIsInN0YXRlX3Byb2R1Y3RzIiwidWZfY2FydF90b3RhbCIsInVmX2NhcnRfdWZfdG90YWwiLCJ0YXhfYW10IiwiZGlzY291bnRfdGF4IiwiY291cG9uX3RheCIsImNvdXBvbl9hbW91bnQiLCJmaW5hbF9hbW91bnQiLCJjYXJ0X3VmX3RvdGFsIiwidWZUb3RhbCIsIlR0YXgiLCJyZWR1Y2UiLCJrIiwiYSIsImIiLCJnZXRfY291cG9uX2FtdCIsImdldF9yZWR1Y2VfdGF4X2FtdCIsInRlc3RCb29sIiwiY2FydF9maW5hbF90b3RhbCIsInRlc3RCb29sMSIsImNhbGN1bGF0ZV90YXgiLCJ0YXhlcyIsInBvc19wcm9kdWN0cyIsInJldHVybl90YXgiLCJjYXRlZ29yeV9hcnJheSIsImFtdCIsImFtb3VudCIsIm9uZV90aW1lIiwicHJvZHVjdF9jYXRlZ29yaWVzIiwiZWxlbWVudCIsImNhdF9pZCIsInJhdGUiLCJjb3VwX3RheCIsImRpc2MiLCJnY2FydF90b3RhbCIsInVmX3RvdGFsX2Rpc2NvdW50IiwiaXNFbXB0eU9iamVjdCIsInRlbU9iaiIsImNvdXBvbnMiLCJmYWtlX2NhcnQiLCJ2YWxpZENhcnQiLCJwcm9kdWN0X2lkcyIsInRheF9hbW91bnQiLCJ0b3RhbEl0ZW1zIiwidG90YWxJdGVtIiwiclRheCIsImNvdXBvbkFtb3VudCIsInRheERhdGEiLCJhdCIsIlBPU19DT1VQT04iLCJzZXRDb3Vwb24iLCJnZXRBbGxDb3Vwb25XQyIsIkxvYWRDb3Vwb25zSW5kZXhEQiIsImNvRGF0YSIsIkFwcGx5Q291cG9uIiwiY2hlY2tDb3Vwb25BbHJlYWR5QXBwbGllZCIsImNvZGUiLCJwdXNoIiwiY291cCIsInN1Y2Nlc3MiLCJjb3Vwb25fYXBwbGllZF90ZXh0IiwiY291cG9uX2FscmVhZHlfYXBwbGllZCIsImxldERiRGF0YSIsIlJlbW92ZUNvdXBvbiIsImNvdXBvbmNvZGUiLCJsYXRlc3RfY291cG9uIiwiQXBwbHlDdXN0b21lckNvdXBvbiIsIlBPU19MT0FERVIiLCJzdGF0dXMiLCJmdWxsc2NyZWVuIiwibG9hZGVyIiwiR0xPQkFMX1ZBUklBQkxFUyIsIndrd2Nwb3NfdmFyaWFibGVzIiwiRGV4aWUiLCJEQVRBQkFTRV9NT0RJRllfVEFCTEVTX0ZJTFRFUiIsInRhYmxlcyIsImluZGV4X3RhYmxlcyIsInZlcnNpb24iLCJzdG9yZXMiLCJwb3NfdGVtcCIsImdldCIsImFsZXJ0IiwiTU9ESUZZX1RPQVNUX1NIT1dfRFVSQVRJT04iLCJHZW5lcmF0ZUhhc2giLCJzZXNzaW9uX2lkIiwiQVBJREFUQSIsIkdldFNlc3Npb25JZCIsImxvY2FsU3RvcmFnZSIsImdldEl0ZW0iLCJQT1NHZXRSZXF1ZXN0IiwidXJsIiwiaGFzaCIsImZldGNoIiwibWV0aG9kIiwiaGVhZGVycyIsIkhlYWRlcnMiLCJBY2NlcHQiLCJhdXRoa2V5IiwiX3NldFNlc3Npb24iLCJwb3N0IiwibG9nZ2VkX2luX3VzZXJfaWQiLCJ1c2VyX2lkIiwiYm9keSIsIlBPU1Bvc3RSZXF1ZXN0V2l0aEZpbGVVcGxvYWRlciIsImZvcm1EYXRhIiwiYXBwZW5kIiwiY29udGVudFR5cGUiLCJwcm9jZXNzRGF0YSIsIlBPU0dldFNlc3Npb25JRFJlcXVlc3QiLCJ3a3djcG9zX3RvYXN0X2R1cmF0aW9uIiwic2V0SXRlbSIsImdldFRva2VuIiwiX3JlZiIsIl9hc3luY1RvR2VuZXJhdG9yIiwiQVBJIiwicmVnZW5lcmF0b3JSdW50aW1lIiwibWFyayIsIl9jYWxsZWUiLCJ0b2tlbiIsIndyYXAiLCJfY2FsbGVlJCIsIl9jb250ZXh0IiwicHJldiIsIm5leHQiLCJXS19HRVRfSldUX1RPS0VOX0VORFBPSU5UIiwiYWJydXB0Iiwic3RvcCIsImdldFRva2VuRGF0YSIsIl9wYXlsb2FkIiwidG9rZW5EYXRhIiwicGF5bG9hZCIsInBhcnNlIiwiYXRvYiIsImZldGNoUmVxdWVzdCIsIl9yZWYyIiwiX2NhbGxlZTIiLCJyZXF1ZXN0RGF0YSIsIl9jYWxsZWUyJCIsIl9jb250ZXh0MiIsIl9vYmplY3RTcHJlYWQiLCJVUkxTZWFyY2hQYXJhbXMiLCJvayIsInNlbnQiLCJ0MCIsInZhcmlhYmxlX2FycmF5IiwicG9zX3RyIiwidHJhbnNsYXRpb25zIiwiY3VycmVuY3lfY29kZSIsInVzZXJfbG9naW4iLCJwYWdlIiwiYWRkRmlsdGVyIiwiaXNfcHJpbnQiLCJvcmRlcl9kYXRhIiwic2V0VGltZW91dCJdLCJzb3VyY2VSb290IjoiIn0=