using System.Runtime.Serialization;

namespace Terrasoft.Configuration.SendPulse.Models.Answers
 {
    public class BooleanTextResponse
    {
        [DataMember(Name = "IsSuccess")]
        public bool IsSuccess { get; set; }

        [DataMember(Name = "Response")]
        public string Response { get; set; }

        public BooleanTextResponse(bool isSuccess, string response)
        {
            IsSuccess = isSuccess;
            Response = response;
        }

        public BooleanTextResponse() { }
    }

    public class BooleanAnswer
    {
        public bool result { get; set; }
    }

    public class IntAnswer
    {
        public int id { get; set; }
    }

    public class EmailNewsletterByAddressBookAnswer
    {
        public int task_id { get; set; }
        public string task_name { get; set; }
        public int task_status { get; set; }
    }

    public class CreateEmailNewsletterAnswer
    {
        public int id { get; set; }
        public int status { get; set; }
        public int count { get; set; }
        public int tariff_email_qty { get; set; }
        public double overdraft_price { get; set; }
        public string overdraft_currency { get; set; }
    }
}