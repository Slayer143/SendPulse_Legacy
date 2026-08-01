define("SendPulseSenderSection", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "SendPulseSender",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		messages: {
			"CallCreateSender": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},
			"CallDeleteSender": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
		},
		methods: {
			getSectionActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					Type: "Terrasoft.MenuSeparator",
					Caption: ""
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "getSenders" },
					Caption: { "bindTo": "Resources.Strings.GetSendersButtonCaption" },
				}));

				return actionMenuItems;
			},

			getSenders: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetSenders",
					callback: function (response) {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			deleteSenderButtonClick: function () {
				this.sandbox.publish("CallDeleteSender", null, ["CallDeleteSender"]);
            },

			createSenderButtonClick: function () {
				this.sandbox.publish("CallCreateSender", null, ["CallCreateSender"]);
			},
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
