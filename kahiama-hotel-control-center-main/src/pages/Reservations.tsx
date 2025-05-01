import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CalendarCheck, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddReservationForm } from "@/components/AddReservationForm";
import { EditReservationForm } from "@/components/EditReservationForm";
import { toast } from "sonner";
import axios from "axios";

type Chambre = {
  id: number;
  numero: string;
  type: string;
  prixParNuit: number;
  capacite: number;
  disponible: boolean;
};

type Reservation = {
  id: number;
  chambre: Chambre;
  clientEmail: string;
  clientNom: string;
  dateArrivee: string;
  dateDepart: string;
  prixTotal: number;
  statut: boolean;
};

const Reservations = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://127.0.0.1:8083/api/en-cours" , {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setReservations(response.data);
    } catch (error) {
      console.error("Error fetching reservations", error);
      toast.error("Error fetching reservations");
    } finally {
      setLoading(false);
    }
  };

  // Fonction pour déterminer/valider une réservation
  const determinerReservation = async (reservationData: Partial<Reservation>) => {
    try {
      // Ici vous pouvez ajouter la logique pour valider ou traiter la réservation
      // Par exemple, vérifier la disponibilité de la chambre
      const response = await axios.post(
        "http://127.0.0.1:8083/api/reservations/validate ",
        reservationData , {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      // Retourne les données validées/traitées
      return response.data;
    } catch (error) {
      console.error("Error determining reservation", error);
      toast.error("Error validating reservation");
      throw error;
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8083/api/reservations/${id}` , {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      await fetchReservations();
      toast.success("Reservation deleted successfully");
    } catch (error) {
      console.error("Error deleting reservation", error);
      toast.error("Error deleting reservation");
    }
  };

  const handleUpdate = async (id: number, updatedReservation: Partial<Reservation>) => {
    try {
      // Appel à la fonction determinerReservation avant la mise à jour
      const validatedReservation = await determinerReservation(updatedReservation);
      
      await axios.put(
        `http://127.0.0.1:8083/api/reservations/${id}`,
        validatedReservation , {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      await fetchReservations();
      toast.success("Reservation updated successfully");
    } catch (error) {
      console.error("Error updating reservation", error);
      toast.error("Error updating reservation");
    }
  };

  const filteredReservations = reservations.filter((reservation) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      reservation.clientNom?.toLowerCase().includes(searchLower) ||
      reservation.chambre?.numero?.toString().includes(searchTerm) ||
      (reservation.statut ? "confirmed" : "pending").includes(searchLower)
    );
  });

  useEffect(() => {
    fetchReservations();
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


  const handleCompleteReservation = async (id: number) => {
    try {
      // Marquer la réservation comme terminée
      await axios.get(`http://127.0.0.1:8083/api/destroyedReservation/${id}`);
      await fetchReservations();
      toast.success("Reservation completed successfully");
    } catch (error) {
      console.error("Error completing reservation", error);
      toast.error("Error completing reservation");
    }
  };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#1a365d]">Reservations</h1>
        <AddReservationForm 
          onAddReservation={fetchReservations} 
          determinerReservation={determinerReservation} 
        />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Reservation Search</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search by guest name, room number or status..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="ml-4">
              <Button variant="outline">
                <CalendarCheck className="mr-2 h-4 w-4" /> Filter by Date
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Current Reservations</CardTitle>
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
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-6">
                    Loading reservations...
                  </TableCell>
                </TableRow>
              ) : filteredReservations.length > 0 ? (
                filteredReservations.map((reservation) => (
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
                      <span
                        className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                          reservation.statut
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {reservation.statut ? "Confirmed" : "Pending"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <EditReservationForm 
                        reservation={reservation} 
                        onUpdate={(updatedData) => handleUpdate(reservation.id, updatedData)}
                        determinerReservation={determinerReservation}
                      />
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDelete(reservation.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      {!reservation.statut && (
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => handleCompleteReservation(reservation.id)}
            className="bg-green-50 hover:bg-green-100 text-green-700"
          >
            Terminer
          </Button>
        )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-6">
                    No reservations found matching your search criteria.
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

export default Reservations;