
import { Link, useLocation } from 'react-router-dom';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
// import { Bed, Calendar, Home, icons } from "lucide-react";
import path from 'path';
import { Bed, Calendar, Home, User } from "lucide-react";
import { useState, useEffect } from 'react';
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type UserData = {
  name: string;
  email: string;
};

const Sidebar = () => {
  const location = useLocation();
  const [userData, setUserData] = useState<UserData | null>(null);
  
  useEffect(() => {
    // Get user data from localStorage
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    }
  }, []);
  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: Calendar, label: 'Reservations', path: '/reservations' },
    { icon: Bed, label: 'Rooms', path: '/rooms' },
    {icon:Bed , label:'CompletedReservations' , path:'/CompletedReservations'},
    { icon: User, label: 'My Profile', path: '/profile' },
  ];

  return (
    <div className="min-h-screen w-64 bg-[#1a365d] text-white p-4">
      <div className="text-xl font-bold mb-8 text-center text-[#c4a052]">
        Kahiama Hotel
      </div>
      {userData && (
        <div className="mb-6 flex items-center gap-3 px-2">
          <Avatar className="h-10 w-10 bg-[#c4a052]">
            <AvatarFallback className="text-[#1a365d]">
              {userData.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="overflow-hidden">
            <p className="truncate font-medium">{userData.name}</p>
            <p className="truncate text-xs text-gray-300">{userData.email}</p>
          </div>
        </div>
      )}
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
      <div className="mt-auto">
        <Link to="/">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-2 text-white hover:text-[#c4a052] mt-4"
            onClick={() => {
              localStorage.removeItem('isAuthenticated');
              localStorage.removeItem('userData');
            }}
          >
            Log Out
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
