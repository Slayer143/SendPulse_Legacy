define("EmailNewsletterSection", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "EmailNewsletter",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		messages: {
			"CallCreateEmailNewsletter": {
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
					Click: { "bindTo": "getAllEmailNewsletters" },
					Caption: { "bindTo": "Resources.Strings.GetAllEmailNewslettersCaption" },
				}));

				return actionMenuItems;
			},

			getAllEmailNewsletters: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetEmailNewsletters",
					callback: function (result) {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			createEmailNewsletterButtonClick: function () {
				this.sandbox.publish("CallCreateEmailNewsletter", null, ["CallCreateEmailNewsletter"]);
			},

			isCreateEmailNewsletterButtonVisible: function () {
				return true;
            }
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
