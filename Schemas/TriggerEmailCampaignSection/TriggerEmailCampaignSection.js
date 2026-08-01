define("TriggerEmailCampaignSection", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "TriggerEmailCampaign",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			getSectionActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					Type: "Terrasoft.MenuSeparator",
					Caption: ""
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "getTriggerEmailCampaigns" },
					Caption: { "bindTo": "Resources.Strings.GetTriggerEmailCampaignsButtonCaption" },
				}));

				return actionMenuItems;
			},

			getTriggerEmailCampaigns: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetTriggerEmailCampaigns",
					callback: function (response) {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
            }
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
	};
});
