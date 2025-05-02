
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useNavigate } from 'react-router-dom';

type UserData = {
  name: string;
  email: string;
};

const UserProfile = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from localStorage
    const storedUserData = localStorage.getItem('userData');
    if (storedUserData) {
      setUserData(JSON.parse(storedUserData));
    } else {
      navigate('/');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userData');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-8">
      <Card className="max-w-md mx-auto">
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-16 w-16 bg-[#1a365d]">
            <AvatarFallback className="text-xl text-white">
              {userData?.name.charAt(0).toUpperCase() || 'U'}
            </AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">My Profile</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {userData && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 items-center">
                <span className="font-medium text-gray-500">Name:</span>
                <span className="col-span-2">{userData.name}</span>
              </div>
              <div className="grid grid-cols-3 items-center">
                <span className="font-medium text-gray-500">Email:</span>
                <span className="col-span-2">{userData.email}</span>
              </div>
              <Button 
                onClick={handleLogout} 
                variant="outline" 
                className="w-full mt-6 border-red-500 text-red-500 hover:bg-red-50"
              >
                Logout
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default UserProfile;