import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import axios from "axios";
import { Edit } from "lucide-react";

const formSchema = z.object({
  numero: z.string().min(1, "Le numéro est requis"),
  type: z.string().min(1, "Le type est requis"),
  capacite: z.string().min(1, "La capacité est requise"),
  prixParNuit: z.string().min(1, "Le prix est requis"),
  disponible: z.string().min(1, "Le statut est requis"),
});

type Room = {
  id: number;
  numero: number;
  type: string;
  capacite: number;
  prixParNuit: number;
  disponible: boolean;
};

type EditRoomFormProps = {
  room: Room;
  onUpdate: () => void;
};

export function EditRoomForm({ room, onUpdate }: EditRoomFormProps) {
  const [open, setOpen] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numero: room.numero.toString(),
      type: room.type,
      capacite: room.capacite.toString(),
      prixParNuit: room.prixParNuit.toString(),
      disponible: room.disponible ? "Available" : "Occupied",
    },
  });

  const handleUpdateRoom = async (id: number, updatedRoom: Partial<Room>) => {
    try {
      await axios.put(`http://127.0.0.1:8083/api/modifierChambres/${id}`, updatedRoom , {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      toast.success("Chambre mise à jour avec succès");
      setOpen(false);
      onUpdate();
    } catch (error) {
      console.error("Erreur lors de la mise à jour de la chambre", error);
      toast.error("Erreur lors de la mise à jour");
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    const updatedRoom: Partial<Room> = {
      numero: parseInt(values.numero),
      type: values.type,
      capacite: parseInt(values.capacite),
      prixParNuit: parseFloat(values.prixParNuit),
      disponible: values.disponible === "Available",
    };

    handleUpdateRoom(room.id, updatedRoom);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Edit className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Modifier la chambre</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="numero"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Numéro</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un type" />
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
              name="capacite"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Capacité</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="prixParNuit"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Prix par nuit</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.01" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="disponible"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Statut</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un statut" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Available">Disponible</SelectItem>
                      <SelectItem value="Occupied">Occupé</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Mettre à jour</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}