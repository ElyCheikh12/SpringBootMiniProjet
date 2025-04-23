import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import axios from "axios";
import { toast } from "sonner";

type Chambre = {
  id: number;
  numero: string;
  type: string;
  prixParNuit: number;
};

type Reservation = {
  id: number;
  chambre: Chambre;
  clientNom: string;
  clientEmail: string;
  dateArrivee: string;
  dateDepart: string;
  prixTotal: number;
  statut: boolean; // true = terminée/confirmée
};

const CompletedReservations = () => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCompletedReservations = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://127.0.0.1:8083/api/terminees");
      setReservations(response.data);
      console.log(response)
    } catch (error) {
      console.error("Error fetching completed reservations", error);
      toast.error("Error fetching completed reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompletedReservations();
  }, []);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#1a365d]">Completed Reservations</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Completed Reservations History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Guest Name</TableHead>
                <TableHead>Room</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Total Price</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6">
                    Loading completed reservations...
                  </TableCell>
                </TableRow>
              ) : reservations.length > 0 ? (
                reservations.map((reservation) => (
                  <TableRow key={reservation.id}>
                    <TableCell className="font-medium">
                      {reservation.clientNom}
                      <div className="text-sm text-gray-500">{reservation.clientEmail}</div>
                    </TableCell>
                    <TableCell>
                      {reservation.chambre?.numero}
                      <div className="text-sm text-gray-500">{reservation.chambre?.type}</div>
                    </TableCell>
                    <TableCell>{formatDate(reservation.dateArrivee)}</TableCell>
                    <TableCell>{formatDate(reservation.dateDepart)}</TableCell>
                    <TableCell>{formatCurrency(reservation.prixTotal)}</TableCell>
                    <TableCell>
                      <span className="inline-block px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        Completed
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6">
                    No completed reservations found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Layout>
  );
};

export default CompletedReservations;