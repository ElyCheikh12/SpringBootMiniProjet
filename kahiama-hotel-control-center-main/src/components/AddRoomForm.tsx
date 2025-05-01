import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import axios from "axios";

// Définir le schéma de validation
const formSchema = z.object({
  numero: z.string().min(1, "Room number is required"), // `numero` pour le numéro de la chambre
  type: z.string().min(1, "Room type is required"),    // `type` pour le type de chambre
  capacite: z.string().min(1, "Capacity is required"), // `capacite` pour la capacité
  prixParNuit: z.string().min(1, "Price per night is required"), // `prixParNuit` pour le prix
});

export function AddRoomForm() {
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numero: "",        // `numero` pour le numéro de la chambre
      type: "",          // `type` pour le type de la chambre
      capacite: "",      // `capacite` pour la capacité
      prixParNuit: "",   // `prixParNuit` pour le prix
    },
  });

  // Fonction pour envoyer les données vers l'API
  const handleAddRoom = async (data: z.infer<typeof formSchema>) => {
    // Préparer l'objet pour l'API
    const newRoom = {
      numero: data.numero,
      type: data.type,
      capacite: parseInt(data.capacite), // Convertir la capacité en nombre
      prixParNuit: parseFloat(data.prixParNuit), // Convertir le prix en nombre
    };

    console.log("Room data to send:", newRoom);

    try {
      // Envoi de la requête POST vers l'API
      await axios.post("http://127.0.0.1:8083/api/ajouterChambre", newRoom) , {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      };
      toast.success("Chambre ajoutée avec succès");
      setOpen(false); // Fermer le formulaire après l'ajout
      form.reset(); // Réinitialiser les valeurs du formulaire
    } catch (error) {
      console.error("Erreur lors de l'ajout de la chambre", error);
      toast.error("Erreur lors de l'ajout de la chambre");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#c4a052] hover:bg-[#b38f3e]">Add Room</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Room</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleAddRoom)} className="space-y-4">
            <FormField
              control={form.control}
              name="numero"  // Correspond au champ "numero" dans la BD
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Room Number</FormLabel>
                  <FormControl>
                    <Input placeholder="101" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"  // Correspond au champ "type" dans la BD
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Room Type</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select room type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="deluxe">Deluxe</SelectItem>
                      <SelectItem value="suite">Suite</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="capacite"  // Correspond au champ "capacite" dans la BD
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Capacity</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="prixParNuit"  // Correspond au champ "prixParNuit" dans la BD
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Price per Night ($)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="120" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Save Room</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
