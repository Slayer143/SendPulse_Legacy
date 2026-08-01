using Newtonsoft.Json;
using System.Collections.Generic;

namespace Terrasoft.Configuration.SendPulse.Models
{
	[JsonObject(ItemNullValueHandling = NullValueHandling.Ignore)]
	public class TriggerEmailCampaignJsonModel
    {
		public List<TriggerEmailCampaignResponseData> data { get; set; }

		public class TriggerEmailCampaignResponseData
        {
			public int id { get; set; }

			public string name { get; set; }

			public int status { get; set; }

			public string created { get; set; }

			public string changed { get; set; }

			public MainTriggerEmailCampaignData main_data { get; set; }

			public class MainTriggerEmailCampaignData
			{
				public string automation_name { get; set; }

				public int address_book_id { get; set; }

				public int sender_email_id { get; set; }

				public string sender_email_address { get; set; }

				public string sender_email_name { get; set; }

				public string sent_time_hour { get; set; }

				public string sent_time_min { get; set; }

				public string utm_term { get; set; }

				public string utm_content { get; set; }

				public string utm_campaign { get; set; }

				public string utm_source { get; set; }

				public string utm_medium { get; set; }

				public string template_lang { get; set; }
			}
		}
    }
}