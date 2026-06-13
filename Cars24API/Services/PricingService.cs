using Cars24API.Models;

namespace Cars24API.Services;

public class PricingService
{
    public PricingResponse Calculate(PricingRequest request)
    {
        decimal multiplier = 1.0m;
        string reason = "Standard Market Price";

        int month = DateTime.Now.Month;

        bool isMonsoon =
            month >= 6 &&
            month <= 9;

        var hillyRegions = new List<string>
        {
            "Shimla",
            "Manali",
            "Darjeeling",
            "Ooty"
        };

        var metroCities = new List<string>
        {
            "Hyderabad",
            "Mumbai",
            "Delhi",
            "Bangalore",
            "Chennai"
        };

        if (request.VehicleType == "SUV" && isMonsoon)
        {
            multiplier += 0.08m;
            reason = "Monsoon demand for SUVs";
        }

        if (
            request.VehicleType == "SUV" &&
            hillyRegions.Contains(request.Location)
        )
        {
            multiplier += 0.10m;
            reason = "High demand for SUVs in hilly regions";
        }

        if (
            request.VehicleType == "Hatchback" &&
            metroCities.Contains(request.Location)
        )
        {
            multiplier -= 0.07m;
            reason = "Lower hatchback demand in metro cities";
        }

        return new PricingResponse
        {
            BasePrice = request.BasePrice,
            RecommendedPrice =
                Math.Round(request.BasePrice * multiplier),
            Multiplier = multiplier,
            Reason = reason
        };
    }
}