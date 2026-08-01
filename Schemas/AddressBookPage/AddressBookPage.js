define("AddressBookPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "AddressBook",
		attributes: { },
		messages: {
			"CheckUpdateAddressBookEmailsButtonVisibility": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"UpdateAddressBookEmails": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"CheckCreateAddressBookEmailsButtonVisibility": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"GetSendPulseId": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"CallReloadEntity": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"CallUpdateAddressBook": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"CallCreateAddressBook": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},

			"CallUpdateAddressBookName": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
        },
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "AddressBookFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "AddressBook"
				}
			},
			"AddressBookEmailDetail": {
				"schemaName": "AddressBookEmailDetail",
				"entitySchemaName": "AddressBookEmail",
				"filter": {
					"detailColumn": "AddressBook",
					"masterColumn": "Id"
				}
			},
			"EmailNewsletterDetail": {
				"schemaName": "EmailNewsletterDetail",
				"entitySchemaName": "EmailNewsletter",
				"filter": {
					"detailColumn": "AddressBook",
					"masterColumn": "Id"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			getActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "updateAddressBookButtonClick" },
					"Tag": "updateAddressBookButtonClick",
					"Caption": { "bindTo": "Resources.Strings.UpdateAddressBookButtonCaption" },
					"visible": { "bindTo": "isUpdateAddressBookButtonVisible" }
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "createAddressBookButtonClick" },
					"Tag": "createAddressBookButtonClick",
					"Caption": { "bindTo": "Resources.Strings.CreateAddressBookButtonCaption" },
					"visible": { "bindTo": "isCreateAddressBookButtonVisible" }
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "updateAddressBookNameButtonClick" },
					"Tag": "updateAddressBookNameButtonClick",
					"Caption": { "bindTo": "Resources.Strings.UpdateAddressBookNameButtonCaption" },
					"visible": { "bindTo": "isUpdateAddressBookNameButtonVisible" }
				}));

				return actionMenuItems;
			},

			subscribeSandboxEvents: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("CallUpdateAddressBook", function () {
					return this.updateAddressBookButtonClick();
				}, this, ["CallUpdateAddressBook"]);

				this.sandbox.subscribe("CallCreateAddressBook", function () {
					return this.createAddressBookButtonClick();
				}, this, ["CallCreateAddressBook"]);

				this.sandbox.subscribe("CallUpdateAddressBookName", function () {
					return this.updateAddressBookNameButtonClick();
				}, this, ["CallUpdateAddressBookName"]);

				this.sandbox.subscribe("CheckUpdateAddressBookEmailsButtonVisibility", function () {
					return this.isUpdateAddressBookEmailsButtonVisible();
				}, this, ["CheckUpdateAddressBookEmailsButtonVisibility"]);

				this.sandbox.subscribe("UpdateAddressBookEmails", function (arg) {
					this.updateAddressBookEmailsButtonClick();
				}, this, ["UpdateAddressBookEmails"]);

				this.sandbox.subscribe("CheckCreateAddressBookEmailsButtonVisibility", function () {
					return this.isCreateAddressBookEmailsButtonVisible();
				}, this, ["CheckCreateAddressBookEmailsButtonVisibility"]);

				this.sandbox.subscribe("GetSendPulseId", function () {
					return this.get("SendPulseId");
				}, this, ["GetSendPulseId"]);

				this.sandbox.subscribe("CallReloadEntity", function () {
					return this.reloadEntity();
				}, this, ["CallReloadEntity"]);
			},

			updateAddressBookButtonClick: function () {
				if (this.isUpdateAddressBookButtonVisible()) {
					config = {
						serviceName: "SendPulseService",
						methodName: "GetAddressBook",
						data: {
							bookId: this.get("SendPulseId")
						},
						callback: function (response) {
							this.reloadEntity();
						},
						scope: this
					}

					ServiceHelper.callService(config);
				}
				else {
					Terrasoft.showMessage("Conditions are not met");
                }
			},

			updateAddressBookEmailsButtonClick: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "GetAddressBookEmails",
					data: {
						bookId: this.get("SendPulseId")
					},
					callback: function () {
						this.reloadEntity();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			createAddressBookButtonClick: function () {
				if (this.isCreateAddressBookButtonVisible()) {
					config = {
						serviceName: "SendPulseService",
						methodName: "CreateNewAddressBook",
						data: {
							addressBookId: this.get("Id"),
							addressBookName: this.get("Name")
						},
						callback: function (response) {
							this.reloadEntity();
						},
						scope: this
					}

					ServiceHelper.callService(config);
				}
				else {
					Terrasoft.showMessage("Conditions are not met or book is already created");
				}
			},

			updateAddressBookNameButtonClick: function () {
				if (this.isUpdateAddressBookNameButtonVisible()) {
					config = {
						serviceName: "SendPulseService",
						methodName: "UpdateAddressBook",
						data: {
							bookId: this.get("SendPulseId"),
							addressBookName: this.get("Name")
						},
						callback: function (response) {
							this.reloadEntity();
						},
						scope: this
					}

					ServiceHelper.callService(config);
				} else {
					Terrasoft.showMessage("Conditions are not met");
				}
			},

			isUpdateAddressBookButtonVisible: function () {
				return this.get("SendPulseId") != undefined &&
					this.get("SendPulseId") != 0 &&
					!this.isAddMode();
			},

			isCreateAddressBookButtonVisible: function () {
				return (this.get("SendPulseId") == undefined ||
					this.get("SendPulseId") == 0) &&
					!this.isAddMode();
			},

			isUpdateAddressBookEmailsButtonVisible: function () {
				return this.isUpdateAddressBookButtonVisible();
			},

			isCreateAddressBookEmailsButtonVisible: function () {
				return this.isUpdateAddressBookButtonVisible();
			},

			isUpdateAddressBookNameButtonVisible: function () {
				return this.isUpdateAddressBookButtonVisible();
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "Name",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Name",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "SendPulseId",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "SendPulseId",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "ActiveEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ActiveEmailsQuantity",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "ActivePhonesQuantity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "ActivePhonesQuantity",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "InactiveEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "InactiveEmailsQuantity",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "InctivePhonesQuantity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "InctivePhonesQuantity",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "EmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "EmailsQuantity",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "NewPhonesQuantity",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "NewPhonesQuantity",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "StatusCodeExplain",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "Header"
					},
					"bindTo": "StatusCodeExplain",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "StatusCode",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "StatusCode",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "CreationDate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 4,
						"layoutName": "Header"
					},
					"bindTo": "CreationDate",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "EmailsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.EmailsTabLabelTabCaption"
					},
					"items": [],
					"order": 0
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AddressBookEmailDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "EmailsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "EmailNewsletterDetail",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "EmailsTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
					},
					"items": [],
					"order": 1
				},
				"parentName": "Tabs",
				"propertyName": "tabs",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Files",
				"values": {
					"itemType": 2
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "NotesControlGroup",
				"values": {
					"itemType": 15,
					"caption": {
						"bindTo": "Resources.Strings.NotesGroupCaption"
					},
					"items": []
				},
				"parentName": "NotesAndFilesTab",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"bindTo": "Notes",
					"dataValueType": 1,
					"contentType": 4,
					"layout": {
						"column": 0,
						"row": 0,
						"colSpan": 24
					},
					"labelConfig": {
						"visible": false
					},
					"controlConfig": {
						"imageLoaded": {
							"bindTo": "insertImagesToNotes"
						},
						"images": {
							"bindTo": "NotesImagesCollection"
						}
					}
				},
				"parentName": "NotesControlGroup",
				"propertyName": "items",
				"index": 0
			}
		]/**SCHEMA_DIFF*/
	};
});
