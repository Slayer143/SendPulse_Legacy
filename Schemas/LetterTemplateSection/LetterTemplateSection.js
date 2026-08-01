define("LetterTemplateSection", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "LetterTemplate",
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			getSectionActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					Type: "Terrasoft.MenuSeparator",
					Caption: ""
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "getAllLetterTemplates" },
					Caption: { "bindTo": "Resources.Strings.GetAllLetterTemplatesCaption" },
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "getMyLetterTemplates" },
					Caption: { "bindTo": "Resources.Strings.GetMyLetterTemplatesCaption" },
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "getSystemLetterTemplates" },
					Caption: { "bindTo": "Resources.Strings.GetSystemLetterTemplatesCaption" },
				}));

				return actionMenuItems;
			},

			getAllLetterTemplates: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetLetterTemplates",
					callback: function () {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			getMyLetterTemplates: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetLetterTemplatesByOwner",
					data: {
						owner: "me"
                    },
					callback: function () {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			getSystemLetterTemplates: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetLetterTemplatesByOwner",
					data: {
						owner: "sendpulse"
					},
					callback: function () {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/
	};
});
