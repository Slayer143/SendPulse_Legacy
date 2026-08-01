define("AddressBookEmailDetail", ["ServiceHelper", "FDLCConstants"], function (ServiceHelper, FDLCConstants) {
    return {
        entitySchemaName: "AddressBookEmail",
        details: /**SCHEMA_DETAILS*/{}/**SCHEMA_DETAILS*/,
        attributes: {
            "IsCreateEmailsButtonVisible": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "value": false
            },
            "IsGetEmailsStatisticsButtonVisible": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "value": false
            },
            "IsAddTypedRecordButtonVisible": {
                "dataValueType": Terrasoft.DataValueType.BOOLEAN,
                "value": false
            },
        },
        messages: {
            "CheckUpdateAddressBookEmailsButtonVisibility": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            },

            "UpdateAddressBookEmails": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            },

            "CheckCreateAddressBookEmailsButtonVisibility": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            },

            "GetSendPulseId": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            },

            "CallReloadEntity": {
                mode: Terrasoft.MessageMode.PTP,
                direction: Terrasoft.MessageDirectionType.PUBLISH
            }
        },
        methods: {
            init: function () {
                this.callParent(arguments);

                this.setIsAddTypedRecordButtonVisible();

                this.initAddMenuItems();
            },

            setIsAddTypedRecordButtonVisible: function () {
                if (this.sandbox.id.indexOf("_EmailNewsletterPage_") != -1 ||
                    this.sandbox.id.indexOf("_EmailNewsletterSection_") != -1) {
                    this.set("IsAddTypedRecordButtonVisible", false);
                }
                else {
                    this.set("IsAddTypedRecordButtonVisible", true);
                }
            },

            initAddMenuItems: function () {
                var addMenuItems = Ext.create("Terrasoft.BaseViewModelCollection");

                addMenuItems.add("basicAddLogic", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.BasicAddLogicButtonCaption" },
                        "Click": { "bindTo": "addRecord" },
                        "Tag": "addRecord"
                    }
                }));

                addMenuItems.add("addFromContacts", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AddFromContactsButtonCaption" },
                        "Click": { "bindTo": "addFromContacts" },
                        "Tag": "addFromContacts"
                    }
                }));

                addMenuItems.add("addFromGroupOfContact", this.Ext.create("Terrasoft.BaseViewModel", {
                    values: {
                        "Caption": { "bindTo": "Resources.Strings.AddFromGroupOfContactButtonCaption" },
                        "Click": { "bindTo": "addFromGroupOfContact" },
                        "Tag": "addFromGroupOfContact"
                    }
                }));

                this.set("addMenuItems", addMenuItems);
            },

            addFromGroupOfContact: function () {
                var config = {
                    entitySchemaName: "ContactFolder",
                    multiSelect: true
                };

                this.openLookup(config, this.addGroupContactCallBack, this);
            },

            addGroupContactCallBack: function (args) {
                args.selectedRows.getItems().forEach(function (folder) {
                    this.findContactsInFolder(folder.value);
                }, this);
            },

            findContactsInFolder: function (folderId) {
                var contactFolderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                    rootSchemaName: "ContactFolder"
                });

                contactFolderESQ.addColumn("FolderType");
                contactFolderESQ.addColumn("SearchData");

                contactFolderESQ.getEntity(folderId, function (contactFolderESQResult) {
                    if (contactFolderESQResult.success) {
                        var bq = this.Ext.create("Terrasoft.BatchQuery");
                        var existingContactsEmails = this.getGridData().collection.items.map(x => x.$Email);

                        if (contactFolderESQResult?.entity?.values?.FolderType?.value != FDLCConstants.FolderType.Dynamic) {
                            var contactInFolderESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                rootSchemaName: "ContactInFolder"
                            });

                            contactInFolderESQ.addColumn("Contact");
                            contactInFolderESQ.addColumn("Contact.Email", "ContactEmail");

                            contactInFolderESQ.filters.add(
                                "folderIdFilter",
                                contactInFolderESQ.createColumnFilterWithParameter(
                                    this.Terrasoft.ComparisonType.EQUAL, "Folder", folderId));

                            contactInFolderESQ.getEntityCollection(function (contactInFolderESQResult) {
                                if (contactInFolderESQResult.success && contactInFolderESQResult?.collection?.collection?.items?.length > 0) {
                                    Terrasoft.each(contactInFolderESQResult?.collection?.collection?.items, function (item) {
                                        if (existingContactsEmails.indexOf(item?.values?.ContactEmail) == -1) {
                                            bq.add(this.getAddressBookEmailsInsertQuery(item.values.ContactEmail))
                                        }
                                    }, this);

                                    if (bq.queries.length) {
                                        this.showBodyMask.call(this);
                                        bq.execute(this.onAddressBookEmailsInsert, this);
                                    }
                                }
                            }, this);
                        }
                        else {
                            var contactESQ = this.Ext.create("Terrasoft.EntitySchemaQuery", {
                                rootSchemaName: "Contact"
                            });

                            contactESQ.addColumn("Email");

                            var filterGroup = new this.Terrasoft.createFilterGroup();
                            filterGroup.logicalOperation = Terrasoft.LogicalOperatorType.OR;

                            filterGroup.add("dynamicFolderDeserializedFilters", Terrasoft.deserialize(contactFolderESQResult?.entity?.values?.SearchData));

                            contactESQ.filters.add("dynamicFolderFilters", filterGroup);

                            contactESQ.getEntityCollection(function (contactESQResult) {
                                if (contactESQResult.success && contactESQResult?.collection?.collection?.items?.length > 0) {
                                    Terrasoft.each(contactESQResult?.collection?.collection?.items, function (item) {
                                        if (existingContactsEmails.indexOf(item?.values?.Email) == -1) {
                                            bq.add(this.getAddressBookEmailsInsertQuery(item.values.Email))
                                        }
                                    }, this);

                                    if (bq.queries.length) {
                                        this.showBodyMask.call(this);
                                        bq.execute(this.onAddressBookEmailsInsert, this);
                                    }
                                }
                            }, this);
                        }
                    }
                }, this);
            },

            getAddressBookEmailsInsertQuery: function (contactEmail) {
                var insert = Ext.create("Terrasoft.InsertQuery", {
                    rootSchemaName: this.entitySchemaName
                });

                insert.setParameterValue("AddressBook", this.get("MasterRecordId"), this.Terrasoft.DataValueType.GUID);
                insert.setParameterValue("Email", contactEmail, this.Terrasoft.DataValueType.TEXT);

                return insert;
            },

            onAddressBookEmailsInsert: function (response) {
                this.sandbox.publish("CallReloadEntity", null, ["CallReloadEntity"]);
            },

            addRecord: function () {
                this.callParent(arguments);
            },

            addFromContacts: function () {
                this.openContactsLookup();
            },

            openContactsLookup: function () {
                var config = {
                    entitySchemaName: "Contact",
                    multiSelect: true
                };

                if (this.getGridData()?.collection?.items?.length) {
                    var existsFilter = Terrasoft.createColumnInFilterWithParameters("Email",
                        this.getGridData().collection.items.map(item => item.values.Email));
                    existsFilter.comparisonType = Terrasoft.ComparisonType.NOT_EQUAL;
                    existsFilter.Name = "existsFilter";

                    config.filters = existsFilter;
                }

                this.openLookup(config, this.addCallBack, this);
            },

            addCallBack: function (args) {
                var bq = this.Ext.create("Terrasoft.BatchQuery");
                this.selectedRows = args.selectedRows.getItems();
                this.selectedItems = [];

                this.selectedRows.forEach(function (item) {
                    if (item.Email.length > 0)
                        bq.add(this.getAddressBookEmailsInsertQuery(item.Email));
                }, this);

                if (bq.queries.length) {
                    this.showBodyMask.call(this);
                    bq.execute(this.onAddressBookEmailsInsert, this);
                }
            },

            onGridDataLoaded: function () {
                this.callParent(arguments);

                this.set("IsCreateEmailsButtonVisible", this.isCreateAddressBookEmailsButtonVisible());
                this.set("IsGetEmailsStatisticsButtonVisible", this.isGetEmailsStatisticsButtonVisible());
            },

            updateAddressBookEmailsButtonClick: function () {
                this.sandbox.publish("UpdateAddressBookEmails", null, ["UpdateAddressBookEmails"])
            },

            createAddressBookEmailsButtonClick: function () {
                var sendPulseId = this.sandbox.publish("GetSendPulseId", null, ["GetSendPulseId"]);
                this.callCreateAddressBookEmailsServiceMethod(sendPulseId);
            },

            getEmailsStatisticsButtonClick: function () {
                var emails = this.getGridData().collection.items;

                Terrasoft.each(emails, function (email) {
                    if (email.values.CreationDate) {
                        config = {
                            serviceName: "SendPulseService",
                            methodName: "GetEmailStatistics",
                            data: {
                                email: email.values.Email
                            },
                            callback: function (response) { },
                            scope: this
                        }

                        ServiceHelper.callService(config);
                    }
                }, this);

                Terrasoft.showMessage("Data has been updated");
            },

            isUpdateAddressBookEmailsButtonVisible: function () {
                return this.sandbox.publish("CheckUpdateAddressBookEmailsButtonVisibility", null, ["CheckUpdateAddressBookEmailsButtonVisibility"]);
            },

            isCreateAddressBookEmailsButtonVisible: function () {
                return this.sandbox.publish("CheckCreateAddressBookEmailsButtonVisibility", null, ["CheckCreateAddressBookEmailsButtonVisibility"])
                    && this.getGridData()?.collection?.items?.length > 0;
            },

            isGetEmailsStatisticsButtonVisible: function () {
                return this.getGridData()?.collection?.items?.length > 0;
            },

            callCreateAddressBookEmailsServiceMethod: function (sendPulseId) {
                config = {
                    serviceName: "SendPulseService",
                    methodName: "CreateNewAddressBookEmails",
                    data: {
                        bookId: sendPulseId,
                        emails: this.getGridData().collection.items.map(item => item.values.Email)
                    },
                    callback: function (response) {
                        this.sandbox.publish("CallReloadEntity", null, ["CallReloadEntity"]);
                    },
                    scope: this
                }

                ServiceHelper.callService(config);
            },

            getAddRecordButtonVisible: function () {
                return false;
            },
        },
        diff: /**SCHEMA_DIFF*/[
            {
                "operation": "merge",
                "name": "AddTypedRecordButton",
                "parentName": "Detail",
                "propertyName": "tools",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "controlConfig": {
                        "menu": {
                            "items": { "bindTo": "addMenuItems" }
                        }
                    },
                    "visible": { "bindTo": "IsAddTypedRecordButtonVisible" },
                }
            },
            {
                "operation": "insert",
                "parentName": "Detail",
                "propertyName": "tools",
                "name": "UpdateAddressBookEmailsButton",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "caption": {
                        "bindTo": "Resources.Strings.UpdateAddressBookEmailsButtonCaption"
                    },
                    "visible": {
                        "bindTo": "isUpdateAddressBookEmailsButtonVisible"
                    },
                    "click": {
                        "bindTo": "updateAddressBookEmailsButtonClick"
                    }
                },
                "index": 3
            },
            {
                "operation": "insert",
                "parentName": "Detail",
                "propertyName": "tools",
                "name": "CreateAddressBookEmailsButton",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "caption": {
                        "bindTo": "Resources.Strings.CreateAddressBookEmailsButtonCaption"
                    },
                    "visible": {
                        "bindTo": "IsCreateEmailsButtonVisible"
                    },
                    "click": {
                        "bindTo": "createAddressBookEmailsButtonClick"
                    }
                },
                "index": 4
            },
            {
                "operation": "insert",
                "parentName": "Detail",
                "propertyName": "tools",
                "name": "GetEmailsStatisticsButton",
                "values": {
                    "itemType": Terrasoft.ViewItemType.BUTTON,
                    "caption": {
                        "bindTo": "Resources.Strings.GetEmailsStatisticsButtonCaption"
                    },
                    "visible": {
                        "bindTo": "IsGetEmailsStatisticsButtonVisible"
                    },
                    "click": {
                        "bindTo": "getEmailsStatisticsButtonClick"
                    }
                },
                "index": 4
            }
        ]/**SCHEMA_DIFF*/
    };
});
