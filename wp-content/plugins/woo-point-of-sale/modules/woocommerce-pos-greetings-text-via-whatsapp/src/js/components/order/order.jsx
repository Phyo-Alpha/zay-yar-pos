import React, { Component } from 'react';
import { POSPostRequest } from '@wkwcposjs/hash';
import './order.scss';

export default class WkpossrgwOrder extends Component {

    constructor(props) {

		super(props);
       	this.handleWhatsappSendClick = this.handleWhatsappSendClick.bind(this);
    }

    componentDidMount( ) {

		const { dispatch } = this.props;

	}

	handleWhatsappSendClick(e, order) {
		let requestUrl = wkpossrgwObj.api_base_url + wkpossrgwObj.api_routes.wkpossrgw_send_whatsapp_order_receipt;
		POSPostRequest(requestUrl, {order}).then((last_response) => {
			if (last_response != undefined) {
				if (last_response.status === true) {
					jQuery.confirm({
						title: wkpossrgwObj.translations.wkpossrgw_order_receipt_sent,
						titleClass:'text-success',
						icon: 'fa fa-check-circle-o',
						animation: 'scale',
						closeAnimation: 'scale',
						opacity: 0.5,
						content: last_response.message,
						buttons: {
							'confirm': {
								text: wkpossrgwObj.translations.wkpossrgw_exit,
								btnClass: 'primary',
								action: function () {

								},
							}
						}
					});
					this.setState({ whatsappMessage: '' });
					this.setState({ selectedCustomers: [] });
				} else {
					jQuery.confirm({
						title: wkpossrgwObj.translations.wkpossrgw_sending_faild,
						titleClass:'text-danger',
						icon: 'fa fa-times-circle-o',
						animation: 'scale',
						closeAnimation: 'scale',
						opacity: 0.5,
						content: last_response.message,
						buttons: {
							'confirm': {
								text: wkpossrgwObj.translations.wkpossrgw_exit,
								btnClass: 'primary',
								action: function () {

								},
							}
						}
					});
				}
            }
        });
    }

	render() {


		return <p className="wkpossrgw-order-button-wrapper">
			<button className="button wkpossrgw-whatsapp-order-invoice" type="button" disabled={apif_script.disable_api_greetings_config }  onClick={((e) => this.handleWhatsappSendClick(e, this.props.orderData))}><img width="25px" src={wkpossrgwObj.plugin_url+'assets/images/whatsapp.png'}></img>&nbsp;{wkpossrgwObj.translations.wkpossrgw_send_order_receipt}</button></p>;
    }
}

