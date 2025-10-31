import React, { Component } from 'react';
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import './customer.scss';
import { POSPostRequest } from '@wkwcposjs/hash';
import { WhatsAppIcon } from "./../../action/icons.js";
const { __ } = window.wp.i18n;

export default class WkpossrgwCustomer extends Component {

    constructor(props) {

		super(props);
		this.state = {
			customerData: this.props.customerData,
			selectedCustomer: [],
			whatsappTemplates: [],
			whatsappMessage:'',
		}
       	this.handleTemplateSelect = this.handleTemplateSelect.bind(this);
		this.handleTextareaInput = this.handleTextareaInput.bind(this);
		this.handleMessageSend = this.handleMessageSend.bind(this);
	}
	componentDidUpdate(prevProps) {
		if (prevProps.customerData.id !== this.props.customerData.id) {
			this.setState({ customerData: this.props.customerData });
		}
  }

    componentDidMount( ) {

		const { dispatch } = this.props;

		let requestUrl = wkpossrgwObj.api_base_url + wkpossrgwObj.api_routes.wkpossrgw_get_whatsapp_templates;
		POSPostRequest(requestUrl, {}).then((last_response) => {
			if (last_response != undefined) {
                 this.setState({ whatsappTemplates: last_response });
            }
         });

	}
	handleTemplateSelect(e) {
		let id = e.target.value;
		if (id !== '') {
			this.state.whatsappTemplates.map((template, k) => {
				if (parseInt(template.id) === parseInt(id)) {
					return this.setState({ whatsappMessage: template.template_content });
				}
			});

		}
	}
	handleTextareaInput(e) {
		 this.setState({whatsappMessage: e.target.value});
	}

	handleMessageSend(e) {
		let requestUrl = wkpossrgwObj.api_base_url + wkpossrgwObj.api_routes.wkpossrgw_send_message;
		let data = {
			customer: this.state.customerData,
			message:this.state.whatsappMessage

		}
		POSPostRequest(requestUrl, {data}).then((last_response) => {
			if (last_response != undefined) {
				if (last_response.status === true) {
					jQuery.confirm({
						title: wkpossrgwObj.translations.wkpossrgw_message_sent,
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
		return (
			<div className="wkpossrgw-whatsapp-model-wrapper">
				<Popup trigger={<button title={__('Send WhatsApp Message', 'wk-pos-srgw')} className="button wkpossrgw-whatsapp-message" type="button" disabled={apif_script.disable_api_greetings_config}><WhatsAppIcon size="36" /></button>}  modal >
					{close => (
					<div className="modal">
						<button className="close" onClick={close}>&times;</button>
						<div className="header">{wkpossrgwObj.translations.wkpossrgw_whatsapp_message}</div>
						<div className="content">
							<div className="wkpossrgw-whatsapp-form">
								<div className="form-group">
									<div className="form-input-label">
										{wkpossrgwObj.translations.wkpossrgw_wmform_client_name}
									</div>
									<div className="form-input">
										<input type="text" className="form-control" name="whatsapp_user_name" value={this.state.customerData.username} disabled></input>
										</div>
								</div>
								<div className="form-group">
									<div className="form-input-label">
										{wkpossrgwObj.translations.wkpossrgw_wmform_client_phone}
									</div>
									<div className="form-input">
										<input type="text" className="form-control" name="whatsapp_user_phone" value={this.state.customerData.billing.phone} disabled></input>
									</div>
								</div>
								<div className="form-group">
								<div className="form-input-label">
									{wkpossrgwObj.translations.wkpossrgw_wmform_select_template}
								</div>
								<div className="form-input">
									<select name="whatsapp_template" className="form-control" onChange={((e) => this.handleTemplateSelect(e))}>
										<option value="">{wkpossrgwObj.translations.wkpossrgw_wmform_choose_template}</option>
										{this.state.whatsappTemplates.map((template, k) => {
											return <option value={template.id}>{template.template_heading}</option>
										})}
									</select>
								</div>
							</div>
							<div className="form-group">
								<div className="form-input-label">
									{wkpossrgwObj.translations.wkpossrgw_wmform_client_wmessage}
								</div>
								<div className="form-input">
									<textarea className="form-control " name="whatsapp_message" rows="5" value={this.state.whatsappMessage} onChange={((e) => this.handleTextareaInput(e))}></textarea>
								</div>
							</div>
							</div>
						</div>
						<div className="actions">
						<button type="button" className="button wkpossrgw-whatsapp-message" onClick={((e) => this.handleMessageSend(e))}>	{wkpossrgwObj.translations.wkpossrgw_wmform_send_message}</button>
						</div>
					</div>
					)}
  				</Popup>
			</div>
		);
    }
}

