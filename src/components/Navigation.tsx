import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, Lock, History, LogIn, LogOut } from "lucide-react";

interface NavigationProps {
  isAuthenticated?: boolean;
  onLogout?: () => void;
}

export const Navigation = ({ isAuthenticated = false, onLogout }: NavigationProps) => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <Shield className="h-8 w-8 text-primary group-hover:animate-glow-pulse" />
            <span className="text-xl font-bold glow-text">CryptoGuard</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link to="/">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                className="gap-2"
              >
                <Shield className="h-4 w-4" />
                Home
              </Button>
            </Link>
            
            <Link to="/encrypt">
              <Button
                variant={isActive("/encrypt") ? "default" : "ghost"}
                className="gap-2"
              >
                <Lock className="h-4 w-4" />
                Encrypt
              </Button>
            </Link>

            {isAuthenticated && (
              <Link to="/history">
                <Button
                  variant={isActive("/history") ? "default" : "ghost"}
                  className="gap-2"
                >
                  <History className="h-4 w-4" />
                  History
                </Button>
              </Link>
            )}

            {!isAuthenticated ? (
              <Link to="/login">
                <Button variant="outline" className="gap-2 cyber-border">
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
              </Link>
            ) : (
              <Button
                variant="outline"
                className="gap-2 cyber-border"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
