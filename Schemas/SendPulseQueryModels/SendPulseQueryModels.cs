using System;
using System.Collections.Generic;

namespace Terrasoft.Configuration.SendPulse.Models.Queries
{
    public class CreateNewAddressBookEmailsQuery
    {
        public string[] emails { get; set; }

        public CreateNewAddressBookEmailsQuery(string[] emailsListParam)
        {
            emails = emailsListParam;
        }
    }

    public class UpdateAddressBookQuery
    {
        public string name { get; set; }

        public UpdateAddressBookQuery(string nameParam)
        {
            name = nameParam;
        }
    }

    public class CreateNewAddressBookQuery
    {
        public string bookName { get; set; }

        public CreateNewAddressBookQuery(string bookNameParam)
        {
            bookName = bookNameParam;
        }
    }

    public class CreateEmailNewsletterQuery<A, B>
    {
        public string name { get; set; }
        public string sender_name { get; set; }
        public string sender_email { get; set; }
        public string subject { get; set; }
        public string send_date { get; set; }
        public A template_id { get; set; }
        public B list_id { get; set; }

        public CreateEmailNewsletterQuery(
            string nameParam,
            string senderNameParam,
            string senderEmailParam,
            string subjectParam,
            string sendDate,
            A templateId,
            B listId)
        {
            name = nameParam;
            sender_name = senderNameParam;
            sender_email = senderEmailParam;
            subject = subjectParam;
            send_date = Convert.ToDateTime(sendDate).ToString("yyyy-MM-dd HH:mm:ss");
            template_id = templateId;
            list_id = listId;
        }
    }

    public class CreateNewSenderQuery
    {
        public string name { get; set; }

        public string email { get; set; }

        public CreateNewSenderQuery(string name, string email)
        {
            this.name = name;
            this.email = email;
        }
    }

    public class DeleteSenderQuery
    {
        public string email { get; set; }

        public DeleteSenderQuery(string email)
        {
            this.email = email;
        }
    }
}