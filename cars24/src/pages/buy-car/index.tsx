"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { getcarSummaries } from "@/lib/Carapi";
import { ChevronDown, Heart, Search, Sliders } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

// const cars = [
//   {
//     id: "fronx-2023",
//     title: "2023 Maruti FRONX DELTA PLUS 1.2L AGS",
//     km: "10,048",
//     fuel: "Petrol",
//     transmission: "Auto",
//     owner: "1st owner",
//     emi: "₹15,245/m",
//     price: "₹7.80 lakh",
//     location: "Metro Walk, Rohini, New Delhi",
//     image: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg",
//   },
//   {
//     id: "swift-2017",
//     title: "2017 Maruti Swift VXI (O)",
//     km: "60,056",
//     fuel: "Petrol",
//     transmission: "Manual",
//     owner: "1st owner",
//     emi: "₹7,214/m",
//     price: "₹3.69 lakh",
//     location: "Metro Walk, Rohini, New Delhi",
//     image: "https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg",
//   },
//   {
//     id: "creta-2021",
//     title: "2021 Hyundai Creta SX IVT",
//     km: "20,500",
//     fuel: "Petrol",
//     transmission: "Auto",
//     owner: "1st owner",
//     emi: "₹18,999/m",
//     price: "₹11.20 lakh",
//     location: "Sector 29, Gurugram",
//     image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg",
//   },
//   {
//     id: "baleno-2020",
//     title: "2020 Maruti Baleno ZETA",
//     km: "30,000",
//     fuel: "Petrol",
//     transmission: "Manual",
//     owner: "2nd owner",
//     emi: "₹10,600/m",
//     price: "₹6.45 lakh",
//     location: "Karol Bagh, New Delhi",
//     image: "https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg",
//   },
//   {
//     id: "eco-2018",
//     title: "2018 Maruti Eeco 5 STR WITH A/C+HTR",
//     km: "45,000",
//     fuel: "Petrol",
//     transmission: "Manual",
//     owner: "1st owner",
//     emi: "₹5,300/m",
//     price: "₹3.10 lakh",
//     location: "Lajpat Nagar, New Delhi",
//     image: "https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg",
//   },
//   {
//     id: "city-2019",
//     title: "2019 Honda City ZX CVT",
//     km: "25,000",
//     fuel: "Petrol",
//     transmission: "Auto",
//     owner: "1st owner",
//     emi: "₹16,500/m",
//     price: "₹9.95 lakh",
//     location: "South Ex, New Delhi",
//     image: "https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg",
//   },
//   {
//     id: "venue-2022",
//     title: "2022 Hyundai Venue SX Turbo",
//     km: "12,000",
//     fuel: "Petrol",
//     transmission: "Auto",
//     owner: "1st owner",
//     emi: "₹14,875/m",
//     price: "₹9.40 lakh",
//     location: "Noida Sector 63, Uttar Pradesh",
//     image: "https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg",
//   },
//   {
//     id: "altroz-2021",
//     title: "2021 Tata Altroz XT Petrol",
//     km: "18,000",
//     fuel: "Petrol",
//     transmission: "Manual",
//     owner: "1st owner",
//     emi: "₹9,350/m",
//     price: "₹6.75 lakh",
//     location: "Dwarka, New Delhi",
//     image: "https://images.pexels.com/photos/1280560/pexels-photo-1280560.jpeg",
//   },
// ];
interface Car {
  id: string;
  title: string;
  km: string;
  fuel: string;
  transmission: string;
  owner: string;
  emi: string;
  price: string;
  location: string;
  image: string;
}
function LoaderCard() {
  return (
    <div className="bg-white rounded-lg shadow-md animate-pulse overflow-hidden">
      <div className="h-48 bg-gray-200"></div>
      <div className="p-4 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-3 bg-gray-200 rounded w-full"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
      </div>
    </div>
  );
}
const index = () => {
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [cars, setCars] = useState<Car[] | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
const [fuelFilter, setFuelFilter] = useState("");
const [transmissionFilter, setTransmissionFilter] = useState("");
const [yearFilter, setYearFilter] = useState("");
const [maxMileage, setMaxMileage] = useState(100000);
const [selectedCity, setSelectedCity] = useState("");
const [userLocation, setUserLocation] = useState("");

const serviceCenters: Record<string, string[]> = {
  Hyderabad: [
    "Cars24 Hyderabad Hub",
    "Gachibowli Inspection Center",
    "Hitech City Pickup Point",
  ],

  Mumbai: [
    "Cars24 Mumbai Hub",
    "Andheri Service Center",
    "Navi Mumbai Pickup Point",
  ],

  Chennai: [
    "Cars24 Chennai Hub",
    "OMR Service Center",
    "Velachery Pickup Point",
  ],

  Bangalore: [
    "Cars24 Bangalore Hub",
    "Whitefield Service Center",
    "Electronic City Pickup Point",
  ],

  Delhi: [
    "Cars24 Delhi Hub",
    "Rohini Inspection Center",
    "Karol Bagh Pickup Point",
  ],
};

  useEffect(() => {
    const fetchCars = async () => {
      const car = await getcarSummaries();
      setCars(car);
    };
    fetchCars();
    navigator.geolocation.getCurrentPosition(
  (position) => {
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    console.log("Latitude:", latitude);
    console.log("Longitude:", longitude);

    if (
  latitude > 17 &&
  latitude < 18 &&
  longitude > 78 &&
  longitude < 79
) {
  setSelectedCity("Hyderabad");
}
  },
  (error) => {
    console.log(error);
  }
);
  }, []);
  const filteredCars = cars?.filter((car) => {
  const matchesSearch =
    car.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

  const matchesFuel =
    !fuelFilter ||
    car.fuel === fuelFilter;

  const matchesTransmission =
    !transmissionFilter ||
    car.transmission === transmissionFilter;

  const matchesYear =
    !yearFilter ||
    car.title.includes(yearFilter);

  const matchesBrand =
  selectedBrands.length === 0 ||
  selectedBrands.some((brand) =>
    car.title.includes(brand)
  );

const matchesMileage =
  parseInt(car.km.replace(/,/g, "")) <= maxMileage;

const matchesCity =
  !selectedCity ||
  car.location.includes(selectedCity);

return (
  matchesSearch &&
  matchesFuel &&
  matchesTransmission &&
  matchesYear &&
  matchesBrand &&
  matchesMileage &&
  matchesCity
);
});
const sortedCars = filteredCars?.sort((a, b) => {
  let scoreA = 0;
  let scoreB = 0;

  if (
    searchTerm &&
    a.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
    scoreA += 10;

  if (
    searchTerm &&
    b.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
    scoreB += 10;

  if (selectedBrands.some((brand) => a.title.includes(brand)))
    scoreA += 5;

  if (selectedBrands.some((brand) => b.title.includes(brand)))
    scoreB += 5;

  return scoreB - scoreA;
});
  return (
    <div className="bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white text-black">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* filter */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <h3 className="font-semibold mb-4">Filters</h3>
              <div className="space-y-4">
              <div>
  <label className="text-sm font-medium mb-2 block">
    City
  </label>

  <select
    className="w-full border border-gray-300 rounded p-2"
    value={selectedCity}
    onChange={(e) => setSelectedCity(e.target.value)}
  >
    <option value="">All Cities</option>
    <option value="Delhi">Delhi</option>
    <option value="Mumbai">Mumbai</option>
    <option value="Hyderabad">Hyderabad</option>
    <option value="Bangalore">Bangalore</option>
    <option value="Chennai">Chennai</option>
  </select>
</div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Price Range
                  </label>
                  <Slider
                    defaultValue={[0, 1000000]}
                    max={1000000}
                    step={10000}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="mt-2"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Brand
                  </label>
                  <div className="space-y-2">
                    {["Maruti", "Hyundai", "Honda", "Tata"].map((brand) => (
                      <label key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          checked={selectedBrands.includes(brand)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBrands([...selectedBrands, brand]);
                            } else {
                              setSelectedBrands(
                                selectedBrands.filter((b) => b !== brand)
                              );
                            }
                          }}
                        />
                        <span className="ml-2 text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
  <label className="text-sm font-medium mb-2 block">
    Fuel Type
  </label>

  <select
    className="w-full border border-gray-300 rounded p-2"
    value={fuelFilter}
    onChange={(e) => setFuelFilter(e.target.value)}
  >
    <option value="">All Fuel Types</option>
    <option value="Petrol">Petrol</option>
    <option value="Diesel">Diesel</option>
    <option value="CNG">CNG</option>
    <option value="Electric">Electric</option>
  </select>
</div>

<div className="mt-4">
  <label className="text-sm font-medium mb-2 block">
    Transmission
  </label>

  <select
    className="w-full border border-gray-300 rounded p-2"
    value={transmissionFilter}
    onChange={(e) =>
      setTransmissionFilter(e.target.value)
    }
  >
    <option value="">All Transmissions</option>
    <option value="Manual">Manual</option>
    <option value="Automatic">Automatic</option>
  </select>
</div>

<div className="mt-4">
  <label className="text-sm font-medium mb-2 block">
    Year
  </label>

  <select
    className="w-full border border-gray-300 rounded p-2"
    value={yearFilter}
    onChange={(e) =>
      setYearFilter(e.target.value)
    }
  >
    <option value="">All Years</option>
    <option value="2024">2024</option>
    <option value="2023">2023</option>
    <option value="2022">2022</option>
    <option value="2021">2021</option>
    <option value="2020">2020</option>
    <option value="2019">2019</option>
    <option value="2018">2018</option>
    <option value="2017">2017</option>
    <option value="2016">2016</option>
    <option value="2015">2015</option>
    <option value="2014">2014</option>
    <option value="2013">2013</option>
    <option value="2012">2012</option>
    <option value="2011">2011</option>
    <option value="2010">2010</option>
  </select>
</div>

<div className="mt-4">
  <label className="text-sm font-medium mb-2 block">
    Maximum Mileage (km)
  </label>

  <input
    type="number"
    value={maxMileage}
    onChange={(e) =>
      setMaxMileage(Number(e.target.value))
    }
    className="w-full border border-gray-300 rounded p-2"
    placeholder="100000"
  />
  <div className="mt-6">
  <h3 className="font-semibold mb-3">
    Nearby Service Centers
  </h3>

  {selectedCity &&
    serviceCenters[selectedCity]?.map((center) => (
      <div
        key={center}
        className="text-sm text-gray-700 mb-2"
      >
        📍 {center}
      </div>
    ))}
</div>
</div>

              </div>
            </div>
          </div>
          {/* cars grid */}
          <div className="md:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold">
  Used Cars {selectedCity ? `in ${selectedCity}` : "Across India"}
</h1>
              <div className="flex items-center space-x-4">
                <div className="relative">
  <Input
    type="text"
    placeholder="Search cars..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="pl-10"
  />

  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />

  {searchTerm.length > 0 && (
    <div className="absolute top-12 left-0 w-full bg-white border rounded-md shadow-lg z-50">
      {cars
        ?.filter((car) =>
          car.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
        )
        .slice(0, 5)
        .map((car) => (
          <div
            key={car.id}
            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            onClick={() => setSearchTerm(car.title)}
          >
            {car.title}
          </div>
        ))}
    </div>
  )}
</div>
                <Button
                  variant="outline"
                  className="flex items-center  text-white"
                >
                  <Sliders className="h-4 w-4 mr-2" />
                  Sort
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars === null
                ? Array.from({ length: 6 }).map((_N_E_STYLE_LOAD, index) => (
                    <LoaderCard key={index} />
                  ))
                : sortedCars?.map((car) => (
                    <Link
                      key={car.id}
                      href={`/buy-car/${car.id}`}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="relative h-48">
                        <img
                          src={car.image}
                          alt={car.title}
                          className="w-full h-full object-cover"
                        />
                        <button className="absolute top-2 right-2 p-1.5 bg-white/80 rounded-full hover:bg-white">
                          <Heart className="h-4 w-4 text-gray-500 hover:text-red-500" />
                        </button>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-lg mb-2">
                          {car.title}
                        </h3>
                        <div className="flex items-center justify-between mb-2">
                          <div className="text-sm text-gray-600">
                            {car.km} km
                          </div>
                          <div className="text-sm text-gray-600">
                            {car.transmission}
                          </div>
                          <div className="text-sm text-gray-600">
                            {car.fuel}
                          </div>
                          <div className="text-sm text-gray-600">
                            {car.owner}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm text-gray-600">
                              EMI from
                            </div>
                            <div className="font-semibold">{car.emi}</div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-gray-600">Price</div>
                            <div className="font-semibold">{car.price}</div>
                          </div>
                        </div>
                        <div className="mt-2 text-xs text-gray-500">
                          {car.location}
                        </div>
                      </div>
                    </Link>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default index;
