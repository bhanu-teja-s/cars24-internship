using Cars24API.Models;

namespace Cars24API.Services;

public class MaintenanceService
{
    public MaintenanceEstimate Calculate(MaintenanceRequest request)
    {
        int age = DateTime.Now.Year - request.Year;

        int cost = 2000;

        if (age > 5)
            cost += 1500;

        if (age > 8)
            cost += 2500;

        if (request.KilometersDriven > 50000)
            cost += 1000;

        if (request.KilometersDriven > 80000)
            cost += 2000;

        switch (request.Brand.ToLower())
        {
            case "bmw":
                cost += 4000;
                break;

            case "audi":
                cost += 5000;
                break;

            case "mercedes":
                cost += 6000;
                break;

            case "toyota":
                cost += 500;
                break;
        }

        string rating;

        if (age > 6 && request.KilometersDriven > 80000)
            rating = "High Maintenance Expected";
        else if (age > 3 && request.KilometersDriven > 40000)
            rating = "Moderate Maintenance Expected";
        else
            rating = "Low Maintenance Expected";

        var predictions = new List<string>();

        if (request.KilometersDriven % 10000 > 6000)
            predictions.Add("Next major service due in 4,000 km");

        if (request.KilometersDriven > 30000)
            predictions.Add("Brake pads likely to need replacement soon");

        if (request.KilometersDriven > 50000)
            predictions.Add("Tire replacement expected in the near future");

        return new MaintenanceEstimate
        {
            MonthlyCost = cost,
            Rating = rating,
            Predictions = predictions
        };
    }
}