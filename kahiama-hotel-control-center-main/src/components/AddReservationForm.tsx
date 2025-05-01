import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import axios from "axios";

const formSchema = z.object({
  clientNom: z.string().min(2, "Guest name is required"),
  clientEmail: z.string().email("Invalid email").min(1, "Email is required"),
  numero:   z.number().min(1, "Room ID is required"),

  dateArrivee: z.string().min(1, "Check-in date is required"),
  dateDepart: z.string().min(1, "Check-out date is required"),

  
});

export function AddReservationForm() {
  const [open, setOpen] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientNom: "",
      clientEmail: "",
      numero:0,  // Initialisé comme objet
      dateArrivee: "",
      dateDepart: "",
    },
  });

  const handleAddReservation = async (values: z.infer<typeof formSchema>) => {
    console.log("Form values:", values);
    try {
      const response = await axios.post("http://localhost:8083/api/ajouterReservation", {
        clientNom: values.clientNom,
        clientEmail: values.clientEmail,
        numero: values.numero,
        dateArrivee: new Date(values.dateArrivee),
        dateDepart: new Date(values.dateDepart)
      }, {
        headers: {
       
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          
          'Content-Type': 'application/json'
        }
      });
  
      if (response.status === 200) {
        toast.success("Réservation créée !");
        setOpen(false);
        form.reset();
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(`Erreur: ${error.response?.data?.error || error.message}`);
      } else {
        toast.error("Erreur inconnue");
      }
      console.error("Détails:", error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-[#c4a052] hover:bg-[#b38f3e]">New Reservation</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Reservation</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleAddReservation)} className="space-y-4">
            <FormField
              control={form.control}
              name="clientNom"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Guest Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="clientEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Guest Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="john@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="numero"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Room ID</FormLabel>
                  <FormControl>
                    <Input
                      type="number" 
                      placeholder="101" 
                      {...field} 
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dateArrivee"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Check-in Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dateDepart"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Check-out Date</FormLabel>
                  <FormControl>
                    <Input 
                      type="date" 
                      {...field} 
                      min={form.watch("dateArrivee")}  // Empêche de sélectionner une date avant l'arrivée
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Save Reservation</Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}