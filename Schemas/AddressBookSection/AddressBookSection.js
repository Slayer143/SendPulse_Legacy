define("AddressBookSection", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "AddressBook",
		messages: {
			"CallUpdateAddressBook": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},

			"CallCreateAddressBook": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			},

			"CallUpdateAddressBookName": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.PUBLISH
			}
        },
		details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
		methods: {
			getSectionActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					Type: "Terrasoft.MenuSeparator",
					Caption: ""
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					Click: { "bindTo": "getAddressBooks" },
					Caption: { "bindTo": "Resources.Strings.GetAddressBooksCaption" },
				}));

				return actionMenuItems;
			},

			getAddressBooks: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetAddressBooks",
					callback: function () {
						this.reloadGridData();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			updateAddressBookButtonClick: function () {
				this.sandbox.publish("CallUpdateAddressBook", null, ["CallUpdateAddressBook"]);
			},

			createAddressBookButtonClick: function () {
				this.sandbox.publish("CallCreateAddressBook", null, ["CallCreateAddressBook"]);
			},

			updateAddressBookNameButtonClick: function () {
				this.sandbox.publish("CallUpdateAddressBookName", null, ["CallUpdateAddressBookName"]);
			},

			isUpdateAddressBookNameButtonVisible: function () {
				return true;
			},

			isCreateAddressBookButtonVisible: function () {
				return true;
			},

			isUpdateAddressBookNameButtonVisible: function () {
				return true;
			}
		},
		diff: /**SCHEMA_DIFF*/[]/**SCHEMA_DIFF*/,
	};
});
