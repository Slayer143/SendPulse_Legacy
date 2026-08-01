 namespace Terrasoft.Configuration.SendPulse.Models
{
    public class EmailStatisticsJsonModel
    {
        public EmailStatistic statistic { get; set; }
		
        public bool blacklist { get; set; }

        public class EmailStatistic
		{
			public int sent { get; set; }
			
			public int open { get; set; }
			
			public int link { get; set; }
		}
    }
}