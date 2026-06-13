namespace Cars24API.Models;

public class MaintenanceRequest
{
    public string Brand { get; set; } = "";
    public string Model { get; set; } = "";
    public int Year { get; set; }
    public int KilometersDriven { get; set; }
}