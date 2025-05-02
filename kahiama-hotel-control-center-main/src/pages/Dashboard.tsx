import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import axios from "axios";
import RevenuePredictor from "@/components/RevenuePredictor";
const Dashboard = () => {
  const [reservations, setReservations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [totalChambres, setTotalChambres] = useState(0);

  const fetchTotalReservationsEnCourDiscour = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://127.0.0.1:8083/api/totalReservationDiscours/cour");
      setReservations(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching reservations", error);
      toast.error("Error fetching reservations");
    } finally {
      setLoading(false);
    }
  };

  const getCountChambres = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://127.0.0.1:8083/api/countChmabre");
      setTotalChambres(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching reservations", error);
      toast.error("Error fetching reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTotalReservationsEnCourDiscour();
    getCountChambres();
  }, []);

  return (
    <Layout>
      <h1 className="text-3xl font-bold text-[#1a365d] mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Rooms</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold"> {loading ? "Loading..." : totalChambres || 0}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Active Reservations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
            {loading ? "Loading..." : reservations?.[0]?.totalReservationEnCour || 0}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Completed Reservations</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              {loading ? "Loading..." : reservations?.[0]?.totalReservationTerminer ?? 0}
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 gap-6">
        <RevenuePredictor />
      </div>
    </Layout>
  );
};

export default Dashboard;
