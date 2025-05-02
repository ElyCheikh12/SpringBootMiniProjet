import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, ChartBarIcon } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import axios from 'axios';
import { toast } from 'sonner';

// Interface for API response
interface DailyRevenue {
  date: string;
  revenue: number;
}

interface RevenuePrediction {
  date: string;
  predictedRevenue: number;
}

const RevenuePredictor = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [predictedRevenue, setPredictedRevenue] = useState<number | null>(null);
  const [historicalData, setHistoricalData] = useState<DailyRevenue[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Fetch historical data when component mounts
  const fetchHistoricalData = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get<DailyRevenue[]>('http://localhost:8083/api/revenue/history');
      setHistoricalData(response.data);
    } catch (error) {
      console.error('Error fetching historical data:', error);
      toast.error('Failed to load historical revenue data');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Predict revenue for selected date
  const handlePredict = async () => {
    if (!selectedDate) return;
    
    try {
      setIsLoading(true);
      const formattedDate = format(selectedDate, 'yyyy-MM-dd');
      const response = await axios.get<RevenuePrediction>(
        `http://localhost:8083/api/revenue/predict?date=${formattedDate}`
      );
      
      setPredictedRevenue(Math.round(response.data.predictedRevenue));
      toast.success('Revenue prediction calculated successfully!');
    } catch (error) {
      console.error('Error predicting revenue:', error);
      toast.error('Failed to predict revenue for selected date');
    } finally {
      setIsLoading(false);
    }
  };
  
  // Add trend line data based on historical data
  const trendLineData = () => {
    if (!historicalData || historicalData.length === 0) return [];
    
    // Return data with both actual revenue and trend line
    return historicalData.map(item => ({
      ...item,
      trend: item.revenue // You may want to calculate an actual trend line
    }));
  };
  
  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <ChartBarIcon size={20} />
          AI Revenue Prediction
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Select Date for Prediction</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <Button 
              onClick={handlePredict}
              className="w-full bg-[#1a365d] hover:bg-[#2a4a7d]"
              disabled={isLoading}
            >
              {isLoading ? 'Loading...' : 'Predict Revenue'}
            </Button>
            
            {predictedRevenue !== null && (
              <div className="mt-4 p-4 bg-[#f0f7ff] rounded-md">
                <h3 className="text-lg font-semibold text-[#1a365d]">Predicted Revenue</h3>
                <p className="text-3xl font-bold">${predictedRevenue}</p>
                <p className="text-sm text-gray-600">
                  For {selectedDate && format(selectedDate, "MMMM dd, yyyy")}
                </p>
              </div>
            )}
            
            <Button
              onClick={fetchHistoricalData}
              variant="outline"
              className="w-full"
              disabled={isLoading}
            >
              Load Historical Data
            </Button>
          </div>
          
          <div className="h-80">
            <ChartContainer
              config={{
                revenue: {
                  label: "Daily Revenue",
                  color: "#1a365d"
                },
                trend: {
                  label: "Trend Line",
                  color: "#dc2626"
                }
              }}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendLineData()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) => format(new Date(value), "MM/dd")}
                  />
                  <YAxis />
                  <Tooltip 
                    formatter={(value) => [`$${value}`, 'Revenue']}
                    labelFormatter={(value) => format(new Date(value), "MMM dd, yyyy")}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="var(--color-revenue, #1a365d)" 
                    strokeWidth={2}
                    activeDot={{ r: 8 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="trend" 
                    stroke="var(--color-trend, #dc2626)" 
                    strokeWidth={2} 
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RevenuePredictor;
