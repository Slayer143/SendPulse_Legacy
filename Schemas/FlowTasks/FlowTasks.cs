using Newtonsoft.Json;

namespace Terrasoft.Configuration.SendPulse.Models.FlowTasks
{
    [JsonObject(ItemNullValueHandling = NullValueHandling.Ignore)]
    public class EmailTask
    {
        public int id { get; set; }

        public int address_book_id { get; set; }

        public string message_title { get; set; }

        public string sender_mail_address { get; set; }

        public string sender_mail_name { get; set; }

        public string created { get; set; }
    }
}