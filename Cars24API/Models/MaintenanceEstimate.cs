namespace Cars24API.Models;

public class MaintenanceEstimate
{
    public int MonthlyCost { get; set; }
    public string Rating { get; set; } = "";
    public List<string> Predictions { get; set; } = new();
}