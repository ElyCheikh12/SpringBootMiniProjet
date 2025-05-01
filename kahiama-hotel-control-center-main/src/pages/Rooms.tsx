import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddRoomForm } from "@/components/AddRoomForm";
import { EditRoomForm } from "@/components/EditRoomForm";
import { toast } from "sonner";

type Room = {
  id: number;
  numero: number; // Changé de roomNumber à numero pour correspondre à l'API
  type: string;
  capacite: number; // Changé de capacity à capacite
  prixParNuit: number; // Changé de price à prixParNuit
  disponible: boolean; // Changé de available à disponible
  status?: string; // Optionnel si utilisé ailleurs
};

const Rooms = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchRooms = async () => {
    try {
      const response = await axios.get("http://localhost:8083/api/chambres" , {
        headers: {
           Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });

      setRooms(response.data);
    } catch (error) {
      console.error("Erreur lors de la récupération des chambres", error);
      toast.error("Erreur lors de la récupération des chambres");
    }
  };

  const filteredRooms = rooms.filter((room) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      room.numero.toString().includes(searchTerm) ||
      room.type.toLowerCase().includes(searchLower) ||
      (room.disponible ? "disponible" : "indisponible").includes(searchLower)
    );
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleAddRoom = async () => {
    await fetchRooms();
    toast.success("Chambre ajoutée avec succès");
  };

  const handleUpdateRoom = async () => {
    await fetchRooms();
    toast.success("Chambre modifiée avec succès");
  };

  const handleDeleteRoom = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8083/api/deleteChambre/${id}`);
      await fetchRooms();
      toast.success("Chambre supprimée avec succès");
    } catch (error) {
      console.error("Erreur lors de la suppression", error);
      toast.error("Erreur lors de la suppression");
    }
  };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#1a365d]">Chambres</h1>
        <AddRoomForm onAddRoom={handleAddRoom} />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Recherche de chambres</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Rechercher par numéro, type ou statut..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Inventaire des chambres</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Numéro de chambre</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Capacité</TableHead>
                <TableHead>Prix/Nuit</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRooms.length > 0 ? (
                filteredRooms.map((room) => (
                  <TableRow key={room.id}>
                    <TableCell className="font-medium">{room.numero}</TableCell>
                    <TableCell>{room.type}</TableCell>
                    <TableCell>{room.capacite} personnes</TableCell>
                    <TableCell>${room.prixParNuit}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                          room.disponible
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {room.disponible ? "Disponible" : "Indisponible"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <EditRoomForm room={room} onUpdate={handleUpdateRoom} />
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => handleDeleteRoom(room.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6">
                    Aucune chambre trouvée.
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

export default Rooms;