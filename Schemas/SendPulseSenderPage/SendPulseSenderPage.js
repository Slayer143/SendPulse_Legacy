define("SendPulseSenderPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "SendPulseSender",
		attributes: {
			"Contact": {
				lookupListConfig: {
					filter: function () {
						var filters = new Terrasoft.createFilterGroup();
						filters.logicalOperation = Terrasoft.core.enums.LogicalOperatorType.AND;
						
						filters.add("EmailFilter", Terrasoft.createColumnFilterWithParameter(
							Terrasoft.ComparisonType.NOT_EQUAL, "Email", ""));
						
						return filters;
					}
				}
			},
			"Email": {
				"dataValueType": Terrasoft.DataValueType.TEXT
            }
		},
		messages: {
			"CallCreateSender": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			},
			"CallDeleteSender": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
		},
		modules: /**SCHEMA_MODULES*/{}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "SendPulseSenderFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "SendPulseSender"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			getActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "createSenderButtonClick" },
					"Tag": "createSenderButtonClick",
					"Caption": { "bindTo": "Resources.Strings.CreateSenderButtonCaption" }
				}));

				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "deleteSenderButtonClick" },
					"Tag": "deleteSenderButtonClick",
					"Caption": { "bindTo": "Resources.Strings.DeleteSenderButtonCaption" }
				}));

				return actionMenuItems;
			},

			onEntityInitialized: function () {
				this.callParent(arguments);

				var contactESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
					rootSchemaName: "Contact"
				});

				contactESQ.addColumn("Email");

				contactESQ.getEntity(this.get("Contact").value, function (contactESQResult) {
					if (contactESQResult.success && contactESQResult?.entity?.values?.Email) {
						this.set("Email", contactESQResult.entity.values.Email);
					}
				}, this);
            },

			createSenderButtonClick: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "CreateSender",
					data: {
						name: this.get("SenderName"),
						email: this.get("Email")
					},
					callback: function (response) {
						this.reloaEntity();
					},
					scope: this
				}

				ServiceHelper.callService(config);
			},

			deleteSenderButtonClick: function () {
				config = {
					serviceName: "SendPulseService",
					methodName: "DeleteSender",
					data: {
						email: this.get("Email")
					},
					callback: function (response) {
						this.reloaEntity();
					},
					scope: this
				}

				ServiceHelper.callService(config);
            },

			subscribeSandboxEvents: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("CallCreateSender", function () {
					return this.createSenderButtonClick();
				}, this, ["CallCreateSender"]);

				this.sandbox.subscribe("CallDeleteSender", function () {
					return this.deleteSenderButtonClick();
				}, this, ["CallDeleteSender"]);
			},
		},
		dataModels: /**SCHEMA_DATA_MODELS*/{}/**SCHEMA_DATA_MODELS*/,
		diff: /**SCHEMA_DIFF*/[
			{
				"operation": "insert",
				"name": "SenderName",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "SenderName"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Contact",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Contact"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Status",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "NotesAndFilesTab",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.NotesAndFilesTabCaption"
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
