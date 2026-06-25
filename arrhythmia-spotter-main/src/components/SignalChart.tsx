import { useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, TrendingUp } from "lucide-react";

interface SignalChartProps {
  title: string;
  type: "ecg" | "eeg";
  data?: number[];
  status: "normal" | "abnormal" | "analyzing";
  confidence?: number;
}

const SignalChart = ({ title, type, data, status, confidence }: SignalChartProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = 200;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Generate sample data if none provided
    const sampleData = data || generateSampleSignal(type);
    
    // Draw grid
    drawGrid(ctx, canvas.width, canvas.height);
    
    // Draw signal
    drawSignal(ctx, sampleData, canvas.width, canvas.height, type, status);
  }, [data, type, status]);

  const generateSampleSignal = (signalType: "ecg" | "eeg"): number[] => {
    const points = 300;
    const signal = [];
    
    for (let i = 0; i < points; i++) {
      if (signalType === "ecg") {
        // ECG-like signal with peaks
        const t = (i / points) * 8 * Math.PI;
        let value = Math.sin(t) * 0.3;
        
        // Add QRS complex spikes
        if (i % 60 < 5) {
          value += Math.sin((i % 60) * Math.PI / 2) * 2;
        }
        
        // Add some noise
        value += (Math.random() - 0.5) * 0.1;
        signal.push(value);
      } else {
        // EEG-like signal - more irregular
        const t = (i / points) * 12 * Math.PI;
        let value = Math.sin(t) * 0.5 + Math.sin(t * 3) * 0.3 + Math.sin(t * 7) * 0.2;
        value += (Math.random() - 0.5) * 0.4;
        signal.push(value);
      }
    }
    
    return signal;
  };

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = "hsl(220 13% 91%)";
    ctx.lineWidth = 0.5;
    
    // Horizontal lines
    for (let y = 0; y <= height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // Vertical lines
    for (let x = 0; x <= width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
  };

  const drawSignal = (
    ctx: CanvasRenderingContext2D, 
    signal: number[], 
    width: number, 
    height: number, 
    signalType: "ecg" | "eeg",
    signalStatus: "normal" | "abnormal" | "analyzing"
  ) => {
    if (signal.length === 0) return;

    const centerY = height / 2;
    const amplitude = height * 0.3;
    
    // Set line color based on signal type and status
    let strokeColor = "hsl(217 91% 60%)"; // ECG blue
    if (signalType === "eeg") strokeColor = "hsl(271 81% 56%)"; // EEG purple
    if (signalStatus === "abnormal") strokeColor = "hsl(0 84% 60%)"; // Red for abnormal
    if (signalStatus === "normal") strokeColor = "hsl(142 76% 36%)"; // Green for normal

    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    
    for (let i = 0; i < signal.length; i++) {
      const x = (i / (signal.length - 1)) * width;
      const y = centerY - signal[i] * amplitude;
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    
    ctx.stroke();

    // Add glow effect for analyzing state
    if (signalStatus === "analyzing") {
      ctx.shadowColor = strokeColor;
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "bg-medical-success text-white";
      case "abnormal": return "bg-medical-danger text-white";
      case "analyzing": return "bg-medical-warning text-white animate-pulse";
      default: return "bg-muted";
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "normal": return <Activity className="h-3 w-3" />;
      case "abnormal": return <TrendingUp className="h-3 w-3" />;
      case "analyzing": return <Activity className="h-3 w-3 animate-spin" />;
      default: return null;
    }
  };

  return (
    <Card className="shadow-medical">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">{title}</CardTitle>
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(status)}>
              {getStatusIcon()}
              <span className="ml-1 capitalize">{status}</span>
            </Badge>
            {confidence && (
              <Badge variant="outline">
                {Math.round(confidence * 100)}% confidence
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <canvas 
            ref={canvasRef} 
            className="w-full h-[200px] rounded-lg bg-gradient-card"
            style={{ display: "block" }}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default SignalChart;