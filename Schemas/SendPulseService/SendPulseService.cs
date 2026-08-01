using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel;
using System.ServiceModel.Activation;
using System.ServiceModel.Web;
using Terrasoft.Common;
using Terrasoft.Configuration.SendPulse.Constants;
using Terrasoft.Configuration.SendPulse.Core;
using Terrasoft.Configuration.SendPulse.Models;
using Terrasoft.Configuration.SendPulse.Models.Answers;
using Terrasoft.Configuration.SendPulse.Models.FlowTasks;
using Terrasoft.Configuration.SendPulse.Models.Queries;
using Terrasoft.Core;
using Terrasoft.Core.Entities;
using Terrasoft.Web.Common;
using static Terrasoft.Configuration.SendPulse.Models.TriggerEmailCampaignJsonModel;

namespace Terrasoft.Configuration.SendPulse
{
    [ServiceContract]
    [AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
    public class SendPulseService : BaseService
    {
        private const string _emailAfType = "email";

        private SystemUserConnection _systemUserConnection;
        private SystemUserConnection SystemUserConnection
        {
            get
            {
                return _systemUserConnection ?? (_systemUserConnection = (SystemUserConnection)AppConnection.SystemUserConnection);
            }
        }

        private string _sendPulseServiceSecretKey;
        private string SendPulseServiceSecretKey
        {
            get
            {
                { return _sendPulseServiceSecretKey ?? (_sendPulseServiceSecretKey = Terrasoft.Core.Configuration.SysSettings.GetValue(SystemUserConnection, "SendPulseAPISecret").ToString()); }
            }
        }

        private string _sendPulseAPIID;
        private string SendPulseAPIID
        {
            get { return _sendPulseAPIID ?? (_sendPulseAPIID = Terrasoft.Core.Configuration.SysSettings.GetValue(SystemUserConnection, "SendPulseAPIID").ToString()); }
        }

        private string _sendPulseAuthToken;
        private string SendPulseAuthToken
        {
            get
            {
                try
                {
                    return _sendPulseAuthToken ?? (_sendPulseAuthToken = Terrasoft.Core.Configuration.SysSettings.GetValue(SystemUserConnection, "SendPulseAuthToken").ToString());
                }
                catch (Exception)
                {
                    return _sendPulseAuthToken = string.Empty;
                }
            }
        }

        private DateTime _sendPulseAuthTokenExpireDate;
        private DateTime SendPulseAuthTokenExpireDate
        {
            get
            {
                _sendPulseAuthTokenExpireDate = Convert.ToDateTime(Terrasoft.Core.Configuration.SysSettings.GetValue(SystemUserConnection, "SendPulseAuthTokenExpireDate", DateTime.MinValue));
                return _sendPulseAuthTokenExpireDate;
            }
        }

        private SendPulseRouter _sendPulseRouter;

        public SendPulseService()
        {
            _sendPulseRouter = new SendPulseRouter(string.Empty, SendPulseAPIID, SendPulseServiceSecretKey, SendPulseAuthToken);

            if (SendPulseAuthTokenExpireDate == DateTime.MinValue
                || DateTime.Now >= SendPulseAuthTokenExpireDate
                || SendPulseAuthToken == string.Empty)
                GetSendPulseToken();
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
       ResponseFormat = WebMessageFormat.Json)]
        public void GetTriggerEmailCampaigns()
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.TriggerEmailCampaignsRequestURI);

            JsonConvert.DeserializeObject<TriggerEmailCampaignJsonModel>(_sendPulseRouter.GetRequestResult("GET"))
                .data.ForEach(emailCampaign =>
                {
                    ProcessTriggerEmailCampaign(emailCampaign);
                });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
       ResponseFormat = WebMessageFormat.Json)]
        public void GetTriggerEmailCampaignStatistics(int emailCampaignId, Guid emailCampaignSystemId)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.TriggerEmailCampaignStatisticsRequestURI, emailCampaignId));

            JsonConvert.DeserializeObject<List<TriggerEmailCampaignStatisticsJsonModel<EmailTask>>>(_sendPulseRouter.GetRequestResult("GET"))
                .ForEach(emailCampaignStatistics =>
                {
                    ProcessTriggerEmailCampaignStatistics(emailCampaignStatistics, emailCampaignSystemId);
                });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetAddressBooks()
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.AddressBooksRequestURI);

            JsonConvert.DeserializeObject<List<AddressBookJsonModel>>(_sendPulseRouter.GetRequestResult("GET"))
                .ForEach(addressBook =>
            {
                ProcessAddressBook(addressBook);
                GetAddressBookEmails(addressBook.id);
                GetEmailNewslettersByAddressBook(addressBook.id);
            });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
       ResponseFormat = WebMessageFormat.Json)]
        public void GetSenders()
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.SendersRequestURI);

            JsonConvert.DeserializeObject<List<SenderJsonModel>>(_sendPulseRouter.GetRequestResult("GET"))
                .ForEach(sender =>
                {
                    ProcessSender(sender);
                });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
       ResponseFormat = WebMessageFormat.Json)]
        public void CreateSender(string name, string email)
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.CreateSenderRequestURI);

            var createResult = JsonConvert.DeserializeObject<BooleanAnswer>(_sendPulseRouter.GetRequestResult(
                "POST",
                JsonConvert.SerializeObject(new CreateNewSenderQuery(name, email))));
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
      ResponseFormat = WebMessageFormat.Json)]
        public void DeleteSender(string email)
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.DeleteSenderRequestURI);

            var createResult = JsonConvert.DeserializeObject<BooleanAnswer>(_sendPulseRouter.GetRequestResult(
                "DELETE",
                JsonConvert.SerializeObject(new DeleteSenderQuery(email))));
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetAddressBook(int bookId)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.AddressBookRequestURI, bookId));

            var addressBook = JsonConvert.DeserializeObject<List<AddressBookJsonModel>>(_sendPulseRouter.GetRequestResult("GET")).First();
            ProcessAddressBook(addressBook);
            GetAddressBookEmails(bookId);
            GetEmailNewslettersByAddressBook(bookId);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetAddressBookEmails(int bookId)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.AddressBookEmailsRequestURI, bookId));

            JsonConvert.DeserializeObject<List<AddressBookEmailJsonModel>>(_sendPulseRouter.GetRequestResult("GET"))
                .ForEach(email =>
            {
                ProcessAddressBookEmail(bookId, email);
            });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetEmailStatistics(string email)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.EmailStatisticsRequestURI, email));

            var emailStatistics = JsonConvert.DeserializeObject<EmailStatisticsJsonModel>(_sendPulseRouter.GetRequestResult("GET"));
            ProcessEmailStatistics(emailStatistics, email);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetLetterTemplates()
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.LetterTemplatesRequestURI);

            var requestResult = _sendPulseRouter.GetRequestResult("GET");

            ProcessLetterTemplateRequestResult(requestResult);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetLetterTemplatesByOwner(string owner)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.LetterTemplatesWithParamsRequestURI, owner));

            var requestResult = _sendPulseRouter.GetRequestResult("GET");

            ProcessLetterTemplateRequestResult(requestResult);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetLetterTemplate(int letterTemplateId)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.LetterTemplateRequestURI, letterTemplateId));

            var requestResult = _sendPulseRouter.GetRequestResult("GET");

            ProcessLetterTemplateRequestResult(requestResult);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void CreateNewAddressBook(Guid addressBookId, string addressBookName)
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.CreateAddressBookRequestURI);

            var createResult = JsonConvert.DeserializeObject<IntAnswer>(_sendPulseRouter.GetRequestResult(
                "POST",
                JsonConvert.SerializeObject(new CreateNewAddressBookQuery(addressBookName)))).id;

            var addressBook = new AddressBook(SystemUserConnection);

            if (addressBook.FetchFromDB(addressBookId))
            {
                addressBook.SetColumnValue("SendPulseId", createResult);
                addressBook.Save();
            }

            GetAddressBook(createResult);
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public bool UpdateAddressBook(int bookId, string addressBookName)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.UpdateAddressBookRequestURI, bookId));

            var updateResult = JsonConvert.DeserializeObject<BooleanAnswer>(_sendPulseRouter.GetRequestResult(
                "PUT",
                JsonConvert.SerializeObject(new UpdateAddressBookQuery(addressBookName)))).result;

            GetAddressBook(bookId);

            return updateResult;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public bool CreateNewAddressBookEmails(int bookId, string[] emails)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.CreateAddressBookEmailsRequestURI, bookId));

            var result = JsonConvert.DeserializeObject<BooleanAnswer>(_sendPulseRouter.GetRequestResult(
                "POST",
                JsonConvert.SerializeObject(new CreateNewAddressBookEmailsQuery(emails)))).result;

            GetAddressBook(bookId);

            return result;
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetEmailNewsletters()
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.EmailNewslettersRequestURI);

            JsonConvert.DeserializeObject<List<EmailNewsletterJsonModel>>(_sendPulseRouter.GetRequestResult("GET"))
                .ForEach(emailNewsletter =>
                {
                    ProcessEmailNewsletter(emailNewsletter);
                });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public void GetEmailNewslettersByAddressBook(int bookId)
        {
            _sendPulseRouter.ChangeRoute(string.Format(SendPulseConstantsCs.URIs.EmailNewslettersByAddressBookRequestURI, bookId));

            JsonConvert.DeserializeObject<List<EmailNewsletterByAddressBookAnswer>>(_sendPulseRouter.GetRequestResult("GET"))
                .ForEach(emailNewsletter =>
                {
                    ProcessEmailNewsletter(emailNewsletter, bookId);
                });
        }

        [OperationContract]
        [WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
        ResponseFormat = WebMessageFormat.Json)]
        public BooleanTextResponse CreateEmailNewsletter(
            Guid emailNewsletterId,
            string emailNewsletterName,
            string senderName,
            string senderEmail,
            string subject,
            string sendDate,
            int templateId,
            int addressBookId)
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.CreateEmailNewsletterRequestURI);

            var newsletterCreationResult = _sendPulseRouter.GetRequestResult(
                "POST",
                JsonConvert.SerializeObject(new CreateEmailNewsletterQuery<int, int>(
                    emailNewsletterName,
                    senderName,
                    senderEmail,
                    subject,
                    sendDate,
                    templateId,
                    addressBookId)));

            try
            {
                var newsletterCreationResultParsed = JsonConvert
                    .DeserializeObject<CreateEmailNewsletterAnswer>(newsletterCreationResult);

                var errorObj = FormError(newsletterCreationResultParsed.status);

                if (!errorObj.IsSuccess)
                    return errorObj;

                ProcessEmailNewsletterCreationResult(emailNewsletterId, newsletterCreationResultParsed);
            }
            catch (Exception ex)
            {
                return new BooleanTextResponse(false, ex.Message);
            }

            return new BooleanTextResponse(
                true, 
                LocalizableStringHelper.GetValue(
                    SystemUserConnection,
                    "SendPulseService",
                    "SuccesResponse"));
        }

        private BooleanTextResponse FormError(int statusCode)
        {
            switch (statusCode)
            {
                case 8:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "DataErrorResponse"));

                case 10:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailErrorResponse"));

                case 11:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "RecipientsErrorResponse"));

                case 13:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailContentErrorResponse"));

                case 14:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailIdErrorResponse"));

                case 17:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailNotFoundErrorResponse"));

                case 19:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailAlreadyExistsErrorResponse"));

                case 20:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "MailServicesUsingErrorResponse"));

                case 21:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoEmailOnActivationErrorResponse"));

                case 97:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailTypeErrorResponse"));

                case 201:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoAddressBookNameErrorResponse"));

                case 203:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "AddressBookAlreadyExistsErrorResponse"));

                case 211:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmptyAddressBookErrorResponse"));

                case 213:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "AddressBookNotFoundErrorResponse"));

                case 303:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoEmailsInAddressBookErrorResponse"));

                case 400:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "SMTPUserErrorResponse"));

                case 502:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailNotFoundErrorResponse"));
                case 602:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "CampaignNotFoundErrorResponse"));
                case 701:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailOrAddressNotFoundErrorResponse"));
                case 703:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "AddressBookNotFoundErrorResponse"));

                case 704:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "SenderNotFOundErrorResponse"));

                case 707:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "PaymentErrorResponse"));

                case 711:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "CooldownErrorResponse"));

                case 720:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoMailSubjectErrorResponse"));

                case 721:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoMailContentErrorResponse"));

                case 722:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoAddressBookIdErrorResponse"));

                case 791:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "CompaniesLimitErrorResponse"));

                case 799:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "DateFormatErrorResponse"));

                case 800:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "UnsupportedActionErrorResponse"));

                case 802:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "CompanyNotFoundErrorResponse"));

                case 901:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoSenderNameErrorResponse"));

                case 902:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailAddressIsUsedErrorResponse"));

                case 903:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "UserEmailAddressIsNotProvidedErrorResponse"));

                case 904:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailAddressIsInBlacklistErrorResponse"));

                case 905:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "UserEmailLimitsErrorResponse"));

                case 906:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailWritingErrorResponse"));

                case 1101:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailAddressIsNotPovidedErrorResponse"));

                case 1003:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "EmailAddressDoesNotExistsErrorResponse"));

                case 1004:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "ActivationCodeTimeoutErrorResponse"));

                case 1005:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "AcceptanceErrorResponse"));

                case 1104:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "NoActivationCodeErrorResponse"));

                case 2020202020:
                    return new BooleanTextResponse(
                        false,
                        LocalizableStringHelper.GetValue(
                            SystemUserConnection,
                            "SendPulseService",
                            "RequestsTimeoutErrorResponse"));
            }

            return new BooleanTextResponse(true, string.Empty);
        }

        private void ProcessTriggerEmailCampaignStatistics(
            TriggerEmailCampaignStatisticsJsonModel<EmailTask> emailCampaignStatistics, 
            Guid emailCampaignId)
        {
            var systemEmailCampaign = SystemUserConnection.EntitySchemaManager.GetInstanceByName("TriggerEmailCampaign")
               .CreateEntity(SystemUserConnection);

            if (systemEmailCampaign.FetchFromDB(emailCampaignId))
            {
                systemEmailCampaign.SetDefColumnValues();

                var emailFLow = emailCampaignStatistics.flows.FirstOrDefault(flow => flow.af_type == _emailAfType);

                systemEmailCampaign.SetColumnValue("EmailSendMessageTitle", emailFLow.task.message_title);
                systemEmailCampaign.SetColumnValue("EmailConversionsCount", emailCampaignStatistics.conversions);
                systemEmailCampaign.SetColumnValue("EmailSendMessagesCount", emailCampaignStatistics.send_messages);
                systemEmailCampaign.SetColumnValue("EmailEndsCount", emailCampaignStatistics.end_count);
                systemEmailCampaign.SetColumnValue("EmailsInQueueCount", emailCampaignStatistics.in_queue);
                systemEmailCampaign.SetColumnValue("EmailStartsCount", emailCampaignStatistics.starts);

                systemEmailCampaign.Save();
            }
        }

        private void ProcessTriggerEmailCampaign(TriggerEmailCampaignResponseData emailCampaign)
        {
            var systemEmailCampaign = SystemUserConnection.EntitySchemaManager.GetInstanceByName("TriggerEmailCampaign")
                .CreateEntity(SystemUserConnection);

            if (!systemEmailCampaign.FetchFromDB("Id", emailCampaign.id))
            {
                systemEmailCampaign.SetDefColumnValues();

                systemEmailCampaign.SetColumnValue("Id", emailCampaign.id);
                systemEmailCampaign.SetColumnValue("Name", emailCampaign.name);
            }

            var triggerEmailCampaignStatusExistCheck = CheckDoesEntityExist("TriggerEmailCampaignStatus", "SendPulseId", emailCampaign.status);
            
            if ((bool)triggerEmailCampaignStatusExistCheck[0])
            {
                systemEmailCampaign.SetColumnValue(
                    "TriggerEmailCampaignStatusId", 
                    (triggerEmailCampaignStatusExistCheck[1] as Entity).PrimaryColumnValue);
            }

            systemEmailCampaign.SetColumnValue("AddressBookId", emailCampaign.main_data.address_book_id);
            systemEmailCampaign.SetColumnValue("AutomationName", emailCampaign.main_data.automation_name);
            systemEmailCampaign.SetColumnValue("ChangedOn", emailCampaign.changed);
            systemEmailCampaign.SetColumnValue("CreatedOn", emailCampaign.created);
            systemEmailCampaign.SetColumnValue("SenderEmail", emailCampaign.main_data.sender_email_address);
            systemEmailCampaign.SetColumnValue("SenderId", emailCampaign.main_data.sender_email_id);
            systemEmailCampaign.SetColumnValue("SenderName", emailCampaign.main_data.sender_email_name);
            systemEmailCampaign.SetColumnValue("SentTimeHour", emailCampaign.main_data.sent_time_hour);
            systemEmailCampaign.SetColumnValue("SentTimeMinute", emailCampaign.main_data.sent_time_min);
            systemEmailCampaign.SetColumnValue("TaskLanguage", emailCampaign.main_data.template_lang);
            systemEmailCampaign.SetColumnValue("UTMCampaign", emailCampaign.main_data.utm_campaign);
            systemEmailCampaign.SetColumnValue("UTMContent", emailCampaign.main_data.utm_content);
            systemEmailCampaign.SetColumnValue("UTMMedium", emailCampaign.main_data.utm_medium);
            systemEmailCampaign.SetColumnValue("UTMSource", emailCampaign.main_data.utm_source);
            systemEmailCampaign.SetColumnValue("UTMTerm", emailCampaign.main_data.utm_term);

            if (systemEmailCampaign.Save())
            {

            }
        }

        private void ProcessSender(SenderJsonModel senderJson)
        {
            var contact = GetFirstEntityFromCollection(
                "Contact",
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    { FilterComparisonType.Equal, new Dictionary<string, object>()
                        {
                            { "Email", senderJson.email }
                        }
                    }
                });

            var contactId = Guid.Empty;

            if (contact == null)
            {
                var systemContact = SystemUserConnection.EntitySchemaManager.GetInstanceByName("Contact")
                .CreateEntity(SystemUserConnection);

                systemContact.SetDefColumnValues();

                systemContact.SetColumnValue("Name", senderJson.name);
                systemContact.SetColumnValue("Email", senderJson.email);

                if (systemContact.Save())
                    contactId = systemContact.PrimaryColumnValue;

            }
            else
                contactId = contact.PrimaryColumnValue;

            var sender = GetFirstEntityFromCollection(
                "SendPulseSender",
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    { FilterComparisonType.Equal, new Dictionary<string, object>()
                        {
                            { "SenderName", senderJson.name },
                            { "Contact", contactId }
                        }
                    }
                });

            if (sender == null)
            {
                var systemSender = SystemUserConnection.EntitySchemaManager.GetInstanceByName("SendPulseSender")
                    .CreateEntity(SystemUserConnection);

                systemSender.SetDefColumnValues();

                systemSender.SetColumnValue("SenderName", senderJson.name);
                systemSender.SetColumnValue("Status", senderJson.status);
                systemSender.SetColumnValue("ContactId", contactId);

                systemSender.Save();
            }
        }

        private Entity GetFirstEntityFromCollection(
            string entitySchemaName,
            Dictionary<FilterComparisonType, Dictionary<string, object>> filterConfigs)
        {
            var entityESQ = new EntitySchemaQuery(SystemUserConnection.EntitySchemaManager, entitySchemaName);

            entityESQ.AddAllSchemaColumns();

            filterConfigs.ForEach(filterConfig =>
            {
                filterConfig.Value.ForEach(columnConfig =>
                {
                    entityESQ.Filters.Add(entityESQ.CreateFilterWithParameters(
                        filterConfig.Key,
                        columnConfig.Key,
                        columnConfig.Value));
                });
            });

            return entityESQ.GetEntityCollection(SystemUserConnection).FirstOrDefault();
        }

        private void ProcessEmailNewsletterCreationResult(
            Guid emailNewsletterId,
            CreateEmailNewsletterAnswer newsletterCreationResult)
        {
            var emailNewsletterInSystem = new EmailNewsletter(SystemUserConnection);

            if (emailNewsletterInSystem.FetchFromDB(emailNewsletterId))
            {
                var emailNewsletterStatusExistCheck = CheckDoesEntityExist("EmailNewsletterStatus", "SendPulseId", newsletterCreationResult.status);

                if ((bool)emailNewsletterStatusExistCheck[0])
                    emailNewsletterInSystem.SetColumnValue("EmailNewsletterStatusId", (emailNewsletterStatusExistCheck[1] as Entity).PrimaryColumnValue);

                emailNewsletterInSystem.SetColumnValue("SendPulseId", newsletterCreationResult.id);
                emailNewsletterInSystem.SetColumnValue("AllEmailsQuantity", newsletterCreationResult.count);
                emailNewsletterInSystem.SetColumnValue("TariffEmailsQuantity", newsletterCreationResult.tariff_email_qty);
                emailNewsletterInSystem.SetColumnValue("OverdraftPrice", newsletterCreationResult.overdraft_price);
                emailNewsletterInSystem.SetColumnValue("OverdraftCurrency", newsletterCreationResult.overdraft_currency);

                emailNewsletterInSystem.Save();
            }
        }

        private void ProcessEmailNewsletter(EmailNewsletterByAddressBookAnswer emailNewsletter, int bookId)
        {
            var emailNewsletterInSystem = new EmailNewsletter(SystemUserConnection);

            if (!emailNewsletterInSystem.FetchFromDB("SendPulseId", emailNewsletter.task_id))
            {
                emailNewsletterInSystem.SetDefColumnValues();
                emailNewsletterInSystem.SetColumnValue("SendPulseId", emailNewsletter.task_id);
            }

            var addressBookExistCheck = CheckDoesEntityExist("AddressBook", "SendPulseId", bookId);
            var emailNewsletterStatusExistCheck = CheckDoesEntityExist("EmailNewsletterStatus", "SendPulseId", emailNewsletter.task_status);

            if ((bool)addressBookExistCheck[0])
                emailNewsletterInSystem.SetColumnValue("AddressBookId", (addressBookExistCheck[1] as Entity).PrimaryColumnValue);

            if ((bool)emailNewsletterStatusExistCheck[0])
                emailNewsletterInSystem.SetColumnValue("EmailNewsletterStatusId", (emailNewsletterStatusExistCheck[1] as Entity).PrimaryColumnValue);

            emailNewsletterInSystem.SetColumnValue("Name", emailNewsletter.task_name);

            emailNewsletterInSystem.Save();
        }

        private void ProcessEmailNewsletter(EmailNewsletterJsonModel emailNewsletter)
        {
            var emailNewsletterInSystem = new EmailNewsletter(SystemUserConnection);

            if (!emailNewsletterInSystem.FetchFromDB("SendPulseId", emailNewsletter.id))
            {
                emailNewsletterInSystem.SetDefColumnValues();
                emailNewsletterInSystem.SetColumnValue("SendPulseId", emailNewsletter.id);
            }

            var addressBookExistCheck = CheckDoesEntityExist("AddressBook", "SendPulseId", emailNewsletter.message.list_id);
            var emailNewsletterStatusExistCheck = CheckDoesEntityExist("EmailNewsletterStatus", "SendPulseId", emailNewsletter.status);
            var contactExistCheck = GetFirstEntityFromCollection(
                "Contact",
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    { FilterComparisonType.Equal, new Dictionary<string, object>()
                        {
                            { "Email", emailNewsletter.message.sender_email }
                        }
                    }
                });

            if (contactExistCheck == null &&
                emailNewsletter.message.sender_name != string.Empty &&
                emailNewsletter.message.sender_email != string.Empty)
            {
                var systemContact = SystemUserConnection.EntitySchemaManager.GetInstanceByName("Contact")
                .CreateEntity(SystemUserConnection);

                systemContact.SetDefColumnValues();

                systemContact.SetColumnValue("Name", emailNewsletter.message.sender_name);
                systemContact.SetColumnValue("Email", emailNewsletter.message.sender_email);

                if (systemContact.Save())
                    contactExistCheck = systemContact;
            }
            else if (emailNewsletter.message.sender_name != string.Empty &&
                emailNewsletter.message.sender_email != string.Empty)
            {
                var sender = GetFirstEntityFromCollection(
                "SendPulseSender",
                new Dictionary<FilterComparisonType, Dictionary<string, object>>()
                {
                    { FilterComparisonType.Equal, new Dictionary<string, object>()
                        {
                            { "SenderName", emailNewsletter.message.sender_name },
                            { "Contact", contactExistCheck.PrimaryColumnValue }
                        }
                    }
                });

                if (sender == null)
                {
                    var systemSender = SystemUserConnection.EntitySchemaManager.GetInstanceByName("SendPulseSender")
                        .CreateEntity(SystemUserConnection);

                    systemSender.SetDefColumnValues();

                    systemSender.SetColumnValue("SenderName", emailNewsletter.message.sender_name);
                    systemSender.SetColumnValue("ContactId", contactExistCheck.PrimaryColumnValue);

                    systemSender.Save();

                    sender = systemSender;
                }

                emailNewsletterInSystem.SetColumnValue("SenderId", sender.PrimaryColumnValue);
            }

            if ((bool)addressBookExistCheck[0])
                emailNewsletterInSystem.SetColumnValue("AddressBookId", (addressBookExistCheck[1] as Entity).PrimaryColumnValue);

            if ((bool)emailNewsletterStatusExistCheck[0])
                emailNewsletterInSystem.SetColumnValue("EmailNewsletterStatusId", (emailNewsletterStatusExistCheck[1] as Entity).PrimaryColumnValue);

            emailNewsletterInSystem.SetColumnValue("Name", emailNewsletter.name);
            emailNewsletterInSystem.SetColumnValue("IsSMS", emailNewsletter.is_sms);
            emailNewsletterInSystem.SetColumnValue("IsViber", emailNewsletter.is_viber);
            emailNewsletterInSystem.SetColumnValue("SendDate", Convert.ToDateTime(emailNewsletter.send_date));
            emailNewsletterInSystem.SetColumnValue("AllEmailsQuantity", emailNewsletter.all_email_qty);
            emailNewsletterInSystem.SetColumnValue("TariffEmailsQuantity", emailNewsletter.tariff_email_qty);
            emailNewsletterInSystem.SetColumnValue("PaidEmailsQuantity", emailNewsletter.paid_email_qty);
            emailNewsletterInSystem.SetColumnValue("OverdraftPrice", emailNewsletter.overdraft_price);
            emailNewsletterInSystem.SetColumnValue("CompanyPrice", emailNewsletter.company_price);
            emailNewsletterInSystem.SetColumnValue("OverdraftCurrency", emailNewsletter.overdraft_currency);
            emailNewsletterInSystem.SetColumnValue("Subject", emailNewsletter.message.subject);
            emailNewsletterInSystem.SetColumnValue("Attachments", emailNewsletter.message.attachments);
            emailNewsletterInSystem.SetColumnValue("SentTimesQuantity", emailNewsletter.statistics.sent);
            emailNewsletterInSystem.SetColumnValue("DeliveredTimesQuantity", emailNewsletter.statistics.delivered);
            emailNewsletterInSystem.SetColumnValue("OpeningTimesQuantity", emailNewsletter.statistics.opening);
            emailNewsletterInSystem.SetColumnValue("LinkRedirectsQuantity", emailNewsletter.statistics.link_redirected);
            emailNewsletterInSystem.SetColumnValue("UnsubscribedQuantity", emailNewsletter.statistics.unsubscribe);
            emailNewsletterInSystem.SetColumnValue("ErrorsQuantity", emailNewsletter.statistics.error);

            emailNewsletterInSystem.Save();
        }

        private object[] CheckDoesEntityExist<T>(string entitySchemaName, string searchColumn, T searchValue)
        {
            var entity = SystemUserConnection
                .EntitySchemaManager
                .GetInstanceByName(entitySchemaName)
                .CreateEntity(SystemUserConnection);

            return new object[] { entity.FetchFromDB(searchColumn, searchValue), entity };
        }

        private void ProcessLetterTemplateRequestResult(string requestResult)
        {
            switch (0)
            {
                case 0 when requestResult.IndexOf("\"category_info\":[]") != -1 &&
                requestResult.IndexOf("\"tags\":[]") != -1:
                    JsonConvert
                        .DeserializeObject<List<LetterTemplateJsonModel<List<object>, List<object>>>>(
                        requestResult)
                        .ForEach(letterTemplate =>
                        {
                            ProcessLetterTemplate(letterTemplate);
                        });
                    break;

                case 0 when requestResult.IndexOf("\"category_info\":[]") != -1 &&
                requestResult.IndexOf("\"tags\":[]") == -1:
                    JsonConvert
                        .DeserializeObject<List<LetterTemplateJsonModel<CategoryInfoJsonModel, List<object>>>>(
                        requestResult)
                        .ForEach(letterTemplate =>
                        {
                            ProcessLetterTemplate(letterTemplate);
                        });
                    break;

                case 0 when requestResult.IndexOf("\"category_info\":[]") == -1 &&
                requestResult.IndexOf("\"tags\":[]") != -1:
                    JsonConvert
                        .DeserializeObject<List<LetterTemplateJsonModel<string[], LetterTemplateTagsJsonModel>>>(
                        requestResult)
                        .ForEach(letterTemplate =>
                        {
                            ProcessLetterTemplate(letterTemplate);
                        });
                    break;

                case 0 when requestResult.IndexOf("\"category_info\":[]") == -1 &&
                requestResult.IndexOf("\"tags\":[]") == -1:
                    JsonConvert
                        .DeserializeObject<List<LetterTemplateJsonModel<CategoryInfoJsonModel, LetterTemplateTagsJsonModel>>>(
                        requestResult)
                        .ForEach(letterTemplate =>
                        {
                            ProcessLetterTemplate(letterTemplate);
                        });
                    break;
            }
        }

        private void ProcessLetterTemplate<A, B>(LetterTemplateJsonModel<A, B> letterTemplate)
        {
            var letterTemplateInSystem = new LetterTemplate(SystemUserConnection);

            if (!letterTemplateInSystem.FetchFromDB("RealSendPulseId", letterTemplate.real_id))
            {
                letterTemplateInSystem.SetDefColumnValues();
                letterTemplateInSystem.SetColumnValue("RealSendPulseId", letterTemplate.real_id);
                letterTemplateInSystem.SetColumnValue("SendPulseId", letterTemplate.id);
            }

            letterTemplateInSystem.SetColumnValue("Name", letterTemplate.name);
            letterTemplateInSystem.SetColumnValue("Language", letterTemplate.lang);
            letterTemplateInSystem.SetColumnValue("NameSlug", letterTemplate.name_slug);
            letterTemplateInSystem.SetColumnValue("CreationDate", Convert.ToDateTime(letterTemplate.created));
            letterTemplateInSystem.SetColumnValue("FullDescription", letterTemplate.full_description);
            letterTemplateInSystem.SetColumnValue("GKIsStructure", letterTemplate.is_structure);
            letterTemplateInSystem.SetColumnValue("Owner", letterTemplate.owner);
            letterTemplateInSystem.SetColumnValue("Preview", letterTemplate.preview);

            if (typeof(A) == typeof(CategoryInfoJsonModel))
                letterTemplateInSystem.SetColumnValue(
                    "LetterTemplateCategoryId",
                    GetLetterTemplateCategory(letterTemplate.category_info as CategoryInfoJsonModel));

            letterTemplateInSystem.Save();
        }

        private Guid GetLetterTemplateCategory(CategoryInfoJsonModel categoryId)
        {
            var letterTemplateCategory = new LetterTemplateCategory(SystemUserConnection);

            if (!letterTemplateCategory.FetchFromDB("SendPulseId", categoryId.id))
            {
                letterTemplateCategory.SetDefColumnValues();

                letterTemplateCategory.SetColumnValue("Code", categoryId.code);
                letterTemplateCategory.SetColumnValue("FullDescription", categoryId.full_description);
                letterTemplateCategory.SetColumnValue("MetaDescription", categoryId.meta_description);

                letterTemplateCategory.Save();
            }

            return letterTemplateCategory.PrimaryColumnValue;
        }

        private void ProcessAddressBookEmail(int bookId, AddressBookEmailJsonModel email)
        {
            var addressBookInSystem = new AddressBook(SystemUserConnection);
            if (addressBookInSystem.FetchFromDB("SendPulseId", bookId))
            {
                var addressBookEmailInSystem = new AddressBookEmail(SystemUserConnection);
                if (!addressBookEmailInSystem.FetchFromDB("Email", email.email))
                {
                    addressBookEmailInSystem.SetDefColumnValues();
                    addressBookEmailInSystem.SetColumnValue("Email", email.email);
                }

                addressBookEmailInSystem.SetColumnValue("Phone", email.phone);
                addressBookEmailInSystem.SetColumnValue("CreationDate", Convert.ToDateTime(email.add_date));
                addressBookEmailInSystem.SetColumnValue("StatusCode", email.status);
                addressBookEmailInSystem.SetColumnValue("StatusCodeExplain", email.status_explain);
                addressBookEmailInSystem.SetColumnValue("AddressBookId", addressBookInSystem.PrimaryColumnValue);

                addressBookEmailInSystem.Save();
            }
        }

        private void ProcessEmailStatistics(EmailStatisticsJsonModel emailStatistics, string email)
        {
            var addressBookEmailESQ = new EntitySchemaQuery(SystemUserConnection.EntitySchemaManager, "AddressBookEmail");

            addressBookEmailESQ.AddAllSchemaColumns();

            addressBookEmailESQ.Filters.Add(addressBookEmailESQ.CreateFilterWithParameters(
                FilterComparisonType.Equal,
                "Email",
                email));

            addressBookEmailESQ.GetEntityCollection(SystemUserConnection)?.ForEach(addressBookEmail =>
            {
                addressBookEmail.SetColumnValue("SentNewslettersCount", emailStatistics.statistic.sent);
                addressBookEmail.SetColumnValue("OpenedNewslettersCount", emailStatistics.statistic.open);
                addressBookEmail.SetColumnValue("LinkClickedCount", emailStatistics.statistic.link);
                addressBookEmail.SetColumnValue("IsInBlacklist", emailStatistics.blacklist);

                addressBookEmail.Save();
            });
        }

        private void ProcessAddressBook(AddressBookJsonModel addressBook)
        {
            var addressBookInSystem = new AddressBook(SystemUserConnection);

            if (!addressBookInSystem.FetchFromDB("SendPulseId", addressBook.id))
            {
                addressBookInSystem.SetDefColumnValues();
                addressBookInSystem.SetColumnValue("SendPulseId", addressBook.id);
            }

            addressBookInSystem.SetColumnValue("Name", addressBook.name);
            addressBookInSystem.SetColumnValue("CreationDate", Convert.ToDateTime(addressBook.creationdate));
            addressBookInSystem.SetColumnValue("StatusCode", addressBook.status);
            addressBookInSystem.SetColumnValue("StatusCodeExplain", addressBook.status_explain);
            addressBookInSystem.SetColumnValue("EmailsQuantity", addressBook.all_email_qty);
            addressBookInSystem.SetColumnValue("InactiveEmailsQuantity", addressBook.inactive_email_qty);
            addressBookInSystem.SetColumnValue("ActiveEmailsQuantity", addressBook.active_email_qty);
            addressBookInSystem.SetColumnValue("NewPhonesQuantity", addressBook.new_phones_quantity);
            addressBookInSystem.SetColumnValue("InctivePhonesQuantity", addressBook.exc_phones_quantity);
            addressBookInSystem.SetColumnValue("ActivePhonesQuantity", addressBook.active_phones_quantity);

            addressBookInSystem.Save();
        }

        private void GetSendPulseToken()
        {
            _sendPulseRouter.ChangeRoute(SendPulseConstantsCs.URIs.AuthTokenRequestURI);
            Terrasoft.Core.Configuration.SysSettings.SetValue(
                _systemUserConnection,
                "SendPulseAuthToken",
                _sendPulseRouter.GetAuthRequestResult());

            Terrasoft.Core.Configuration.SysSettings.SetValue(
                _systemUserConnection,
                "SendPulseAuthTokenExpireDate",
                DateTime.Now.AddHours(1));
        }
    }
}