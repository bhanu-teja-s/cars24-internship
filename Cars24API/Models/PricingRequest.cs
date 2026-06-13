namespace Cars24API.Models;

public class PricingRequest
{
    public decimal BasePrice { get; set; }
    public string VehicleType { get; set; } = string.Empty;
    public string Location { get; set; } = string.Empty;
}