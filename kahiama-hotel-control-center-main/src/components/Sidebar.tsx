
import { Link, useLocation } from 'react-router-dom';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Bed, Calendar, Home, icons } from "lucide-react";
import path from 'path';

const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Calendar, label: 'Reservations', path: '/reservations' },
    { icon: Bed, label: 'Rooms', path: '/rooms' },
    {icon:Bed , label:'CompletedReservations' , path:'/CompletedReservations'}
  ];

  return (
    <div className="min-h-screen w-64 bg-[#1a365d] text-white p-4">
      <div className="text-xl font-bold mb-8 text-center text-[#c4a052]">
        Kahiama Hotel
      </div>
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link to={item.path} key={item.path}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start gap-2 text-white hover:text-[#c4a052]",
                location.pathname === item.path && "bg-white/10"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
