using Newtonsoft.Json;
using System.Collections.Generic;

namespace Terrasoft.Configuration.SendPulse.Models
{
	[JsonObject(ItemNullValueHandling = NullValueHandling.Ignore)]
	public class TriggerEmailCampaignStatisticsJsonModel<T>
    {
        public int starts { get; set; }

        public int in_queue { get; set; }

        public int end_count { get; set; }

        public int send_messages { get; set; }

        public int conversions { get; set; }

        public Autoresponder autoresponder { get; set; }

        public List<Flows> flows { get; set; }

        public class Flows
        {
            public int id { get; set; }

            public int main_id { get; set; }

            public string af_type { get; set; }

            public string created { get; set; }

            public string last_send { get; set; }

            public T task { get; set; }
        }

        public class Autoresponder
        {
            public int id { get; set; }

            public string name { get; set; }

            public int status { get; set; }

            public string created { get; set; }

            public string changed { get; set; }
        }
    }
}