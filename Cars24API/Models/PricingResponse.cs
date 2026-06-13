namespace Cars24API.Models;

public class PricingResponse
{
    public decimal BasePrice { get; set; }
    public decimal RecommendedPrice { get; set; }
    public decimal Multiplier { get; set; }
    public string Reason { get; set; } = string.Empty;
}