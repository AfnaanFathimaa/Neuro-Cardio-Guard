import { Button } from "@/components/ui/button";
import { Heart, Brain, Activity } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b bg-card shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2 rounded-lg bg-gradient-medical p-2">
              <Heart className="h-6 w-6 text-white" />
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gradient">Neuro-Cardio Guard</h1>
              <p className="text-sm text-muted-foreground">Advanced Biomedical Signal Analysis</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 rounded-full bg-medical-success/10 px-3 py-1">
              <Activity className="h-4 w-4 animate-pulse-glow text-medical-success" />
              <span className="text-sm font-medium text-medical-success">System Online</span>
            </div>
            <Button variant="outline" size="sm">
              Settings
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;