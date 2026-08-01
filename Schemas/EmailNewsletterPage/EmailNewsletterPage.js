define("EmailNewsletterPage", ["ServiceHelper"], function (ServiceHelper) {
	return {
		entitySchemaName: "EmailNewsletter",
		attributes: {},
		messages: {
			"CallCreateEmailNewsletter": {
				mode: Terrasoft.MessageMode.PTP,
				direction: Terrasoft.MessageDirectionType.SUBSCRIBE
			}
        },
		modules: /**SCHEMA_MODULES*/{
			"Indicator9139fb14-0ff4-49a8-8cb8-aeaeb5a61a11": {
				"moduleId": "Indicator9139fb14-0ff4-49a8-8cb8-aeaeb5a61a11",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator9139fb14-0ff4-49a8-8cb8-aeaeb5a61a11",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicatorfeca6e42-6d3b-43bf-982e-1a21c597a15b": {
				"moduleId": "Indicatorfeca6e42-6d3b-43bf-982e-1a21c597a15b",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicatorfeca6e42-6d3b-43bf-982e-1a21c597a15b",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator174dd8a3-c4b5-4129-bd4f-af7de9a0aac6": {
				"moduleId": "Indicator174dd8a3-c4b5-4129-bd4f-af7de9a0aac6",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator174dd8a3-c4b5-4129-bd4f-af7de9a0aac6",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator026fdac9-28d6-4514-99bb-e594834808e8": {
				"moduleId": "Indicator026fdac9-28d6-4514-99bb-e594834808e8",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator026fdac9-28d6-4514-99bb-e594834808e8",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator49ca3f7a-4551-4a8d-af82-6a6f9e8f285c": {
				"moduleId": "Indicator49ca3f7a-4551-4a8d-af82-6a6f9e8f285c",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator49ca3f7a-4551-4a8d-af82-6a6f9e8f285c",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator4a72fcae-7a33-4482-a165-9cb881816d7b": {
				"moduleId": "Indicator4a72fcae-7a33-4482-a165-9cb881816d7b",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator4a72fcae-7a33-4482-a165-9cb881816d7b",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator1320ac60-d985-4558-b4e9-686a4b73b760": {
				"moduleId": "Indicator1320ac60-d985-4558-b4e9-686a4b73b760",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator1320ac60-d985-4558-b4e9-686a4b73b760",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			},
			"Indicator7324c72a-6a41-40a9-a2e9-72af94bcdbc0": {
				"moduleId": "Indicator7324c72a-6a41-40a9-a2e9-72af94bcdbc0",
				"moduleName": "CardWidgetModule",
				"config": {
					"parameters": {
						"viewModelConfig": {
							"widgetKey": "Indicator7324c72a-6a41-40a9-a2e9-72af94bcdbc0",
							"recordId": "16619309-ff25-4799-862f-44a6d66449f9",
							"primaryColumnValue": {
								"getValueMethod": "getPrimaryColumnValue"
							}
						}
					}
				}
			}
		}/**SCHEMA_MODULES*/,
		details: /**SCHEMA_DETAILS*/{
			"Files": {
				"schemaName": "FileDetailV2",
				"entitySchemaName": "EmailNewsletterFile",
				"filter": {
					"masterColumn": "Id",
					"detailColumn": "EmailNewsletter"
				}
			},
			"AddressBookEmailDetail4adcf813": {
				"schemaName": "AddressBookEmailDetail",
				"entitySchemaName": "AddressBookEmail",
				"filter": {
					"detailColumn": "AddressBook",
					"masterColumn": "AddressBook"
				}
			}
		}/**SCHEMA_DETAILS*/,
		businessRules: /**SCHEMA_BUSINESS_RULES*/{
			"AddressBook": {
				"d28bd9dd-2e2e-4888-b537-28621455975b": {
					"uId": "d28bd9dd-2e2e-4888-b537-28621455975b",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 2,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "AddressBook"
							}
						}
					]
				}
			},
			"SenderEmail": {
				"13845a7e-91bd-4fe9-a5fd-018b2d274ae2": {
					"uId": "13845a7e-91bd-4fe9-a5fd-018b2d274ae2",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 2,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "SenderEmail"
							}
						}
					]
				}
			},
			"SenderName": {
				"a6ac3a13-7a51-4803-8e2f-ac38032263ad": {
					"uId": "a6ac3a13-7a51-4803-8e2f-ac38032263ad",
					"enabled": true,
					"removed": true,
					"ruleType": 0,
					"property": 2,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "SenderName"
							}
						}
					]
				}
			},
			"Subject": {
				"a7d8e0eb-c244-4e65-97ec-63bdb1ed2d12": {
					"uId": "a7d8e0eb-c244-4e65-97ec-63bdb1ed2d12",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 2,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "Subject"
							}
						}
					]
				}
			},
			"LetterTemplate": {
				"f695b7be-964e-4f6f-bf0a-704959fee719": {
					"uId": "f695b7be-964e-4f6f-bf0a-704959fee719",
					"enabled": true,
					"removed": false,
					"ruleType": 0,
					"property": 2,
					"logical": 0,
					"conditions": [
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "LetterTemplate"
							}
						},
						{
							"comparisonType": 1,
							"leftExpression": {
								"type": 1,
								"attribute": "SendPulseId"
							}
						}
					]
				}
			}
		}/**SCHEMA_BUSINESS_RULES*/,
		methods: {
			getActions: function () {
				var actionMenuItems = this.callParent(arguments);

				actionMenuItems.addItem(this.getButtonMenuItem({
					"Click": { "bindTo": "createEmailNewsletterButtonClick" },
					"Tag": "createEmailNewsletterButtonClick",
					"Caption": { "bindTo": "Resources.Strings.CreateEmailNewsletterButtonCaption" },
					"Visible": { "bindTo": "isCreateEmailNewsletterButtonVisible" }
				}));

				return actionMenuItems;
			},

			createEmailNewsletterButtonClick: function () {
				if (this.isCreateEmailNewsletterButtonVisible()) {
					var addressBooksESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
						rootSchemaName: "AddressBook"
					});

					addressBooksESQ.addColumn("SendPulseId");

					addressBooksESQ.getEntity(this.get("AddressBook"), function (addressBooksESQResult) {
						if (addressBooksESQResult.success &&
							addressBooksESQResult.entity.values.SendPulseId != 0) {
							var letterTemplateESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
								rootSchemaName: "LetterTemplate"
							});

							letterTemplateESQ.addColumn("RealSendPulseId");

							letterTemplateESQ.getEntity(this.get("LetterTemplate"), function (letterTemplateESQResult) {
								if (letterTemplateESQResult.success &&
									letterTemplateESQResult.entity.values.RealSendPulseId != 0) {

									var senderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
										rootSchemaName: "SendPulseSender"
									});

									senderESQ.addColumn("SenderName");
									senderESQ.addColumn("Contact");

									senderESQ.getEntity(this.get("Sender"), function (senderESQResult) {
										if (senderESQResult.success &&
											senderESQResult.entity.values.SenderName?.length != 0 &&
											senderESQResult.entity.values.Contact?.value) {
											var contactESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
												rootSchemaName: "Contact"
											});

											contactESQ.addColumn("Email");

											contactESQ.getEntity(senderESQResult.entity.values.Contact.value, function (contactESQResult) {
												if (contactESQResult.success &&
													contactESQResult.entity.values.Email.length != 0) {
													var sendDate = this.get("SendDate") < new Date() ? new Date() : this.get("SendDate");

													config = {
														serviceName: "SendPulseService",
														methodName: "CreateEmailNewsletter",
														data: {
															emailNewsletterId: this.get("Id"),
															emailNewsletterName: this.get("Name"),
															senderName: senderESQResult.entity.values.SenderName,
															senderEmail: contactESQResult.entity.values.Email,
															subject: this.get("Subject"),
															sendDate: sendDate ? sendDate.toJSON() : new Date().toJSON(),
															templateId: letterTemplateESQResult.entity.values.RealSendPulseId,
															addressBookId: addressBooksESQResult.entity.values.SendPulseId
														},
														callback: function (response) {
															if (response.CreateEmailNewsletterResult.IsSuccess) {
																Terrasoft.showMessage(response.CreateEmailNewsletterResult.Response);
																this.reloadEntity();
															}
															else
																Terrasoft.showErrorMessage(response.CreateEmailNewsletterResult.Response);
														},
														scope: this
													}

													ServiceHelper.callService(config);
												}
											}, this);
										}
									}, this);
								}
							}, this);
						}
					}, this);
				}
				else {
					Terrasoft.showMessage("Newsletter is already published or conditions are not met");
                }
			},

			subscribeSandboxEvents: function () {
				this.callParent(arguments);

				this.sandbox.subscribe("CallCreateEmailNewsletter", function () {
					return this.createEmailNewsletterButtonClick();
				}, this, ["CallCreateEmailNewsletter"]);
			},

			isCreateEmailNewsletterButtonVisible: function () {
				return (this.get("SendPulseId") == 0 &&
					this.get("Sender") &&
					this.get("Subject") &&
					this.get("Name") &&
					this.get("AddressBook") &&
					this.get("LetterTemplate") &&
					!this.isAddMode());
            }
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
						"row": 1,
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
				"name": "AddressBook",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "AddressBook",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Sender",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 3,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "Sender"
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "EmailNewsletterStatus",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 4,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "EmailNewsletterStatus",
					"enabled": false,
					"contentType": 5
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "SendDate",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 5,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "SendDate",
					"enabled": true
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "SendPulseId",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 6,
						"layoutName": "ProfileContainer"
					},
					"bindTo": "SendPulseId",
					"enabled": false
				},
				"parentName": "ProfileContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "Subject",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "Header"
					},
					"bindTo": "Subject",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "LetterTemplate",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "LetterTemplate",
					"enabled": true,
					"contentType": 5
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "OverdraftCurrency",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "Header"
					},
					"bindTo": "OverdraftCurrency",
					"enabled": false
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "Goals",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 0,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "Goals",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "Notes",
				"values": {
					"layout": {
						"colSpan": 12,
						"rowSpan": 1,
						"column": 12,
						"row": 2,
						"layoutName": "Header"
					},
					"bindTo": "Notes",
					"enabled": true
				},
				"parentName": "Header",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "StatisticsTabLabel",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.StatisticsTabLabelTabCaption"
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
				"name": "StatisticsTabLabelGroup",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.StatisticsTabLabelGroupGroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "StatisticsTabLabel",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "StatisticsTabLabelGridLayout",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "StatisticsTabLabelGroup",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "AllEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 0,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "AllEmailsQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "TariffEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 0,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "TariffEmailsQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PaidEmailsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 0,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "PaidEmailsQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DeliveredTimesQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 0,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "DeliveredTimesQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "SentTimesQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 0,
						"row": 1,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "SentTimesQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "OpeningTimesQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 6,
						"row": 1,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "OpeningTimesQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "LinkRedirectsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 12,
						"row": 1,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "LinkRedirectsQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "ErrorsQuantity",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 1,
						"column": 18,
						"row": 1,
						"layoutName": "StatisticsTabLabelGridLayout"
					},
					"bindTo": "ErrorsQuantity",
					"enabled": false
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Indicator9139fb14-0ff4-49a8-8cb8-aeaeb5a61a11",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 0,
						"row": 3,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 8
			},
			{
				"operation": "insert",
				"name": "Indicatorfeca6e42-6d3b-43bf-982e-1a21c597a15b",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 6,
						"row": 3,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 9
			},
			{
				"operation": "insert",
				"name": "Indicator174dd8a3-c4b5-4129-bd4f-af7de9a0aac6",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 12,
						"row": 3,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 10
			},
			{
				"operation": "insert",
				"name": "Indicator026fdac9-28d6-4514-99bb-e594834808e8",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 18,
						"row": 3,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 11
			},
			{
				"operation": "insert",
				"name": "Indicator49ca3f7a-4551-4a8d-af82-6a6f9e8f285c",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 0,
						"row": 8,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 12
			},
			{
				"operation": "insert",
				"name": "Indicator4a72fcae-7a33-4482-a165-9cb881816d7b",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 6,
						"row": 8,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 13
			},
			{
				"operation": "insert",
				"name": "Indicator1320ac60-d985-4558-b4e9-686a4b73b760",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 12,
						"row": 8,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 14
			},
			{
				"operation": "insert",
				"name": "Indicator7324c72a-6a41-40a9-a2e9-72af94bcdbc0",
				"values": {
					"layout": {
						"colSpan": 6,
						"rowSpan": 4,
						"column": 18,
						"row": 8,
						"layoutName": "StatisticsTabLabelGridLayout",
						"useFixedColumnHeight": true
					},
					"itemType": 4,
					"classes": {
						"wrapClassName": [
							"card-widget-grid-layout-item"
						]
					}
				},
				"parentName": "StatisticsTabLabelGridLayout",
				"propertyName": "items",
				"index": 15
			},
			{
				"operation": "insert",
				"name": "AddressBookEmailDetail4adcf813",
				"values": {
					"itemType": 2,
					"markerValue": "added-detail"
				},
				"parentName": "StatisticsTabLabel",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "StatisticsTabLabelGroupc2958ea5",
				"values": {
					"caption": {
						"bindTo": "Resources.Strings.StatisticsTabLabelGroupc2958ea5GroupCaption"
					},
					"itemType": 15,
					"markerValue": "added-group",
					"items": []
				},
				"parentName": "StatisticsTabLabel",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "StatisticsTabLabelGridLayout8031835f",
				"values": {
					"itemType": 0,
					"items": []
				},
				"parentName": "StatisticsTabLabelGroupc2958ea5",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Attachments4f5618ac-9567-4c0c-9a53-b039a9083dbf",
				"values": {
					"layout": {
						"colSpan": 24,
						"rowSpan": 2,
						"column": 0,
						"row": 0,
						"layoutName": "StatisticsTabLabelGridLayout8031835f"
					},
					"bindTo": "Attachments",
					"enabled": true,
					"contentType": 0
				},
				"parentName": "StatisticsTabLabelGridLayout8031835f",
				"propertyName": "items",
				"index": 0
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
