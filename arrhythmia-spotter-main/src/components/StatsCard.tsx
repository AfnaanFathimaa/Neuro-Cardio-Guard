import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  trendValue?: string;
  status?: "normal" | "warning" | "danger";
}

const StatsCard = ({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend, 
  trendValue, 
  status = "normal" 
}: StatsCardProps) => {
  const getStatusColor = () => {
    switch (status) {
      case "warning": return "text-medical-warning";
      case "danger": return "text-medical-danger";
      default: return "text-medical-success";
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up": return "text-medical-success";
      case "down": return "text-medical-danger";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card className="shadow-soft">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={`h-4 w-4 ${getStatusColor()}`} />
      </CardHeader>
      <CardContent>
        <div className="space-y-1">
          <div className="text-2xl font-bold">{value}</div>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          {trend && trendValue && (
            <div className="flex items-center space-x-1">
              <Badge variant="outline" className={getTrendColor()}>
                {trend === "up" ? "↗" : trend === "down" ? "↘" : "→"} {trendValue}
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default StatsCard;