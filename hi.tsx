"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Shield, Users, Heart, Clock } from "lucide-react";

export default function SmartCropAdvisor() {
  // Form state
  const [soilType, setSoilType] = useState("");
  const [climate, setClimate] = useState("");
  const [season, setSeason] = useState("");
  const [cropHealth, setCropHealth] = useState("");
  const [diseases, setDiseases] = useState("");
  const [farmSize, setFarmSize] = useState("");
  const [results, setResults] = useState<{
    crops: { name: string; description: string; season: string }[];
    plan: {
      preparation: string[];
      planting: string[];
      maintenance: string[];
      harvesting: string[];
    };
    insights: string[];
  } | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock AI recommendation function
  const getRecommendations = () => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Mock recommendations based on inputs
      let crops: { name: string; description: string; season: string }[] = [];
      let plan = {
        preparation: [] as string[],
        planting: [] as string[],
        maintenance: [] as string[],
        harvesting: [] as string[]
      };
      let insights: string[] = [];
      
      // Simple rule-based recommendations
      if (soilType === "clay" && climate === "tropical") {
        crops = [
          { name: "Rice", description: "High-yield cereal crop for waterlogged conditions", season: "Kharif" },
          { name: "Sugarcane", description: "Cash crop with high water requirement", season: "Year-round" },
          { name: "Banana", description: "Fruit crop thriving in humid conditions", season: "Year-round" }
        ];
        
        plan = {
          preparation: [
            "Plow field 2-3 times to break soil clumps",
            "Apply 10-15 tons of well-decomposed farmyard manure per hectare",
            "Level the field properly for water management"
          ],
          planting: [
            "Use high-yielding varieties like Swarna or IR64",
            "Sow seeds at 20-25 cm spacing",
            "Maintain water level at 5-10 cm during initial growth"
          ],
          maintenance: [
            "Apply nitrogen fertilizer at tillering stage",
            "Monitor for stem borer and leaf folder pests",
            "Maintain continuous flooding during growing season"
          ],
          harvesting: [
            "Harvest when 85% of grains turn golden yellow",
            "Cut plants 2-3 cm above ground level",
            "Dry grains to 14% moisture content before storage"
          ]
        };
        
        insights = [
          "Rice thrives in clay soil with good water retention",
          "Apply nitrogen-rich fertilizer during vegetative growth",
          "Monitor for stem borer pests"
        ];
      } else if (soilType === "sandy" && climate === "arid") {
        crops = [
          { name: "Millet", description: "Drought-tolerant cereal crop", season: "Kharif" },
          { name: "Watermelon", description: "High-value fruit crop", season: "Summer" },
          { name: "Okra", description: "Vegetable crop with heat tolerance", season: "Year-round" }
        ];
        
        plan = {
          preparation: [
            "Deep plowing to improve water retention",
            "Add organic compost to increase soil fertility",
            "Create raised beds for better drainage"
          ],
          planting: [
            "Sow millet seeds at 2-3 cm depth with 30 cm spacing",
            "Plant watermelon seeds after last frost",
            "Use drip irrigation system for water efficiency"
          ],
          maintenance: [
            "Apply mulch to retain soil moisture",
            "Monitor for aphid and whitefly infestations",
            "Fertilize with balanced NPK every 15 days"
          ],
          harvesting: [
            "Harvest millet when seed heads turn golden brown",
            "Pick watermelons when tendrils near fruit dry out",
            "Harvest okra every 2-3 days for tender pods"
          ]
        };
        
        insights = [
          "Millet is drought-tolerant and suitable for sandy soil",
          "Irrigate deeply but less frequently",
          "Watch for aphid infestations"
        ];
      } else if (soilType === "loamy" && climate === "temperate") {
        crops = [
          { name: "Wheat", description: "Major cereal crop for temperate regions", season: "Rabi" },
          { name: "Tomato", description: "High-value vegetable crop", season: "Spring/Fall" },
          { name: "Potato", description: "Staple vegetable crop", season: "Winter" }
        ];
        
        plan = {
          preparation: [
            "Plow field 3-4 times to achieve fine tilth",
            "Incorporate 15-20 tons of well-decomposed FYM",
            "Test soil pH and adjust to 6.0-7.0 range"
          ],
          planting: [
            "Sow wheat using seed drill at 20 cm row spacing",
            "Transplant tomato seedlings at 45x30 cm spacing",
            "Plant potato tubers 10-15 cm deep with 30 cm spacing"
          ],
          maintenance: [
            "Apply nitrogen at tillering stage of wheat",
            "Stake tomato plants and prune suckers",
            "Hill up soil around potato plants at 30 days"
          ],
          harvesting: [
            "Harvest wheat when grains harden and straw turns golden",
            "Pick tomatoes when fully colored but firm",
            "Dig potatoes when foliage yellows and dies"
          ]
        };
        
        insights = [
          "Loamy soil is ideal for most crops",
          "Rotate crops to prevent soil nutrient depletion",
          "Apply compost to maintain soil health"
        ];
      } else {
        crops = [
          { name: "Mixed Vegetables", description: "Diverse vegetable cultivation", season: "Seasonal" },
          { name: "Legumes", description: "Nitrogen-fixing pulse crops", season: "Rabi/Kharif" },
          { name: "Leafy Greens", description: "Fast-growing nutrient-rich crops", season: "Year-round" }
        ];
        
        plan = {
          preparation: [
            "Prepare raised beds with good drainage",
            "Add compost and well-decomposed manure",
            "Create separate sections for different crops"
          ],
          planting: [
            "Sow leafy greens every 15 days for continuous harvest",
            "Plant legumes with 20-30 cm spacing",
            "Follow intercropping principles for space efficiency"
          ],
          maintenance: [
            "Water regularly but avoid waterlogging",
            "Apply organic pesticides for pest control",
            "Mulch around plants to retain moisture"
          ],
          harvesting: [
            "Harvest leafy greens when leaves are tender",
            "Pick legumes when pods are filled but green",
            "Cut vegetables with sharp knife to avoid damage"
          ]
        };
        
        insights = [
          "Diversify crops to reduce risk",
          "Practice intercropping for better yield",
          "Monitor soil pH regularly"
        ];
      }
      
      // Add disease insights if provided
      if (diseases.toLowerCase().includes("fungus")) {
        insights.push("Apply fungicide treatment immediately");
        plan.maintenance.push("Spray Carbendazim 0.1% every 10 days");
      }
      
      if (diseases.toLowerCase().includes("pest")) {
        insights.push("Introduce natural predators or use organic pesticides");
        plan.maintenance.push("Release Trichogramma wasps for pest control");
      }
      
      setResults({ crops, plan, insights });
      setLoading(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    getRecommendations();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-2">Smart Crop Advisor</h1>
          <p className="text-green-600">Complete farming plan with AI-powered recommendations</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <Card className="shadow-lg lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="text-green-600" />
                Farm Details
              </CardTitle>
              <CardDescription>
                Enter your farm conditions to get personalized crop recommendations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="soil-type">Soil Type</Label>
                  <Select value={soilType} onValueChange={setSoilType}>
                    <SelectTrigger id="soil-type">
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="clay">Clay</SelectItem>
                      <SelectItem value="sandy">Sandy</SelectItem>
                      <SelectItem value="loamy">Loamy</SelectItem>
                      <SelectItem value="silty">Silty</SelectItem>
                      <SelectItem value="peaty">Peaty</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="climate">Climate</Label>
                  <Select value={climate} onValueChange={setClimate}>
                    <SelectTrigger id="climate">
                      <SelectValue placeholder="Select climate" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tropical">Tropical</SelectItem>
                      <SelectItem value="arid">Arid</SelectItem>
                      <SelectItem value="temperate">Temperate</SelectItem>
                      <SelectItem value="continental">Continental</SelectItem>
                      <SelectItem value="polar">Polar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="season">Season</Label>
                  <Select value={season} onValueChange={setSeason}>
                    <SelectTrigger id="season">
                      <SelectValue placeholder="Select season" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kharif">Kharif (Monsoon)</SelectItem>
                      <SelectItem value="rabi">Rabi (Winter)</SelectItem>
                      <SelectItem value="zaid">Zaid (Summer)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="farm-size">Farm Size (in acres/hectares)</Label>
                  <Input
                    id="farm-size"
                    placeholder="e.g., 2 acres or 0.8 hectares"
                    value={farmSize}
                    onChange={(e) => setFarmSize(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="crop-health">Crop Health Status</Label>
                  <Textarea
                    id="crop-health"
                    placeholder="Describe current crop health (optional)"
                    value={cropHealth}
                    onChange={(e) => setCropHealth(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="diseases">Observed Diseases/Pests</Label>
                  <Input
                    id="diseases"
                    placeholder="List any diseases or pests (optional)"
                    value={diseases}
                    onChange={(e) => setDiseases(e.target.value)}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={loading}
                >
                  {loading ? "Generating Plan..." : "Get Complete Plan"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <div className="space-y-8 lg:col-span-2">
            {/* Recommended Crops */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="text-green-600" />
                  Recommended Crops
                </CardTitle>
                <CardDescription>
                  Based on your farm conditions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {results ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {results.crops.map((crop, index) => (
                        <div 
                          key={index} 
                          className="bg-green-100 rounded-lg p-4 border border-green-200"
                        >
                          <div className="flex items-start gap-4">
                            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 flex-shrink-0" />
                            <div>
                              <h3 className="font-bold text-lg text-green-800">{crop.name}</h3>
                              <p className="text-sm text-gray-600 mt-1">{crop.description}</p>
                              <div className="mt-2 flex items-center text-xs text-green-700">
                                <Calendar className="w-3 h-3 mr-1" />
                                <span>Best season: {crop.season}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Calendar className="mx-auto h-12 w-12 mb-2" />
                    <p>Enter your farm details to get crop recommendations</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Complete Farming Plan */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="text-green-600" />
                  Complete Farming Plan
                </CardTitle>
                <CardDescription>
                  Step-by-step guide for your selected crops
                </CardDescription>
              </CardHeader>
              <CardContent>
                {results ? (
                  <div className="space-y-8">
                    <div>
                      <h3 className="font-bold text-green-800 mb-3 flex items-center">
                        <span className="bg-green-100 p-1 rounded mr-2">1</span> Land Preparation
                      </h3>
                      <ul className="space-y-2 pl-8">
                        {results.plan.preparation.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-green-800 mb-3 flex items-center">
                        <span className="bg-green-100 p-1 rounded mr-2">2</span> Planting & Sowing
                      </h3>
                      <ul className="space-y-2 pl-8">
                        {results.plan.planting.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-green-800 mb-3 flex items-center">
                        <span className="bg-green-100 p-1 rounded mr-2">3</span> Maintenance
                      </h3>
                      <ul className="space-y-2 pl-8">
                        {results.plan.maintenance.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-green-800 mb-3 flex items-center">
                        <span className="bg-green-100 p-1 rounded mr-2">4</span> Harvesting
                      </h3>
                      <ul className="space-y-2 pl-8">
                        {results.plan.harvesting.map((step, index) => (
                          <li key={index} className="flex items-start">
                            <span className="text-green-600 mr-2">•</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Clock className="mx-auto h-12 w-12 mb-2" />
                    <p>Complete farming plan will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="text-green-600" />
                  Expert Insights
                </CardTitle>
                <CardDescription>
                  Additional recommendations for better yield
                </CardDescription>
              </CardHeader>
              <CardContent>
                {results ? (
                  <div className="space-y-4">
                    <ul className="space-y-3">
                      {results.insights.map((insight, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-600 mr-2">•</span>
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Shield className="mx-auto h-12 w-12 mb-2" />
                    <p>AI-powered insights will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <footer className="mt-12 text-center text-sm text-green-700">
          <p>Smart Crop Advisor helps small and marginal farmers make informed decisions for better yields</p>
          <p className="mt-2">© {new Date().getFullYear()} Agricultural Advisory System</p>
        </footer>
      </div>
    </div>
  );
}