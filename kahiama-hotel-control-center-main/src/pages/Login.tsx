
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin =async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const a={
        username: "Ely Cheikh",
        password: "123456"
      }
const data = await axios.post("http://localhost:8083/auth/login",{
  username: "Ely Cheikh",
  password: "123456"
})
      console.log(data)
      localStorage.setItem('token', data.data);
      localStorage.setItem('isAuthenticated', 'true');
      navigate('/dashboard')
    }catch (err) {
console.log(err)
    }
    // For demo purposes, using admin@kahiama.com/admin123
    // if (email === 'admin@kahiama.com' && password === 'admin123') {
    //   localStorage.setItem('isAuthenticated', 'true');
    //   navigate('/dashboard');
    // }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-[#1a365d]">
            Kahiama Hotel
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-[#1a365d] hover:bg-[#2a4a7d]">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
