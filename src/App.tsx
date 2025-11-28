import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Home } from "@/pages/Home";
import { Encrypt } from "@/pages/Encrypt";
import { Login } from "@/pages/Login";
import { Signup } from "@/pages/Signup";
import { History } from "@/pages/History";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  // Placeholder authentication state - will be managed by Firebase
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogout = () => {
    // Placeholder logout - integrate with Firebase
    console.log("Logging out...");
    setIsAuthenticated(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="min-h-screen bg-background">
            <Navigation
              isAuthenticated={isAuthenticated}
              onLogout={handleLogout}
            />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/encrypt" element={<Encrypt />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/history" element={<History />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
