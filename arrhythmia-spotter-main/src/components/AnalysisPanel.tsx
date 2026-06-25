import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  AlertTriangle, 
  CheckCircle,
  Brain,
  Heart
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AnalysisResult {
  type: "ecg" | "eeg";
  prediction: "normal" | "abnormal";
  confidence: number;
  details: string[];
  timestamp: Date;
}

interface AnalysisPanelProps {
  isAnalyzing: boolean;
  results: AnalysisResult[];
  onStartAnalysis: () => void;
  onStopAnalysis: () => void;
  onReset: () => void;
}

const AnalysisPanel = ({ 
  isAnalyzing, 
  results, 
  onStartAnalysis, 
  onStopAnalysis, 
  onReset 
}: AnalysisPanelProps) => {
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const handleDownloadReport = () => {
    toast({
      title: "Report Downloaded",
      description: "Analysis report has been saved to your downloads",
    });
  };

  const getResultIcon = (prediction: string) => {
    return prediction === "normal" ? (
      <CheckCircle className="h-4 w-4 text-medical-success" />
    ) : (
      <AlertTriangle className="h-4 w-4 text-medical-danger" />
    );
  };

  const getResultColor = (prediction: string) => {
    return prediction === "normal" ? "text-medical-success" : "text-medical-danger";
  };

  return (
    <Card className="shadow-medical">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5 text-medical-primary" />
          <span>Analysis Control</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Control Buttons */}
        <div className="flex space-x-2">
          {!isAnalyzing ? (
            <Button 
              onClick={onStartAnalysis}
              className="flex-1 bg-gradient-medical hover:shadow-glow"
            >
              <Play className="h-4 w-4 mr-2" />
              Start Analysis
            </Button>
          ) : (
            <Button 
              onClick={onStopAnalysis}
              variant="destructive"
              className="flex-1"
            >
              <Pause className="h-4 w-4 mr-2" />
              Stop Analysis
            </Button>
          )}
          
          <Button 
            onClick={onReset}
            variant="outline"
            size="icon"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        {isAnalyzing && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Processing signals...</span>
              <span className="font-medium">{Math.round(progress)}%</span>
            </div>
            <Progress 
              value={progress} 
              className="w-full"
            />
          </div>
        )}

        <Separator />

        {/* Results Section */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Analysis Results</h4>
          
          {results.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Heart className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No analysis results yet</p>
              <p className="text-sm">Upload signal data and start analysis</p>
            </div>
          ) : (
            <div className="space-y-3">
              {results.map((result, index) => (
                <div key={index} className="p-3 rounded-lg bg-gradient-card border">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getResultIcon(result.prediction)}
                      <span className="font-medium capitalize">
                        {result.type.toUpperCase()} Analysis
                      </span>
                      <Badge 
                        className={
                          result.prediction === "normal" 
                            ? "bg-medical-success/10 text-medical-success" 
                            : "bg-medical-danger/10 text-medical-danger"
                        }
                      >
                        {result.prediction}
                      </Badge>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {result.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Confidence Level</span>
                      <span className="font-medium">
                        {Math.round(result.confidence * 100)}%
                      </span>
                    </div>
                    <Progress value={result.confidence * 100} className="h-2" />
                    
                    {result.details.length > 0 && (
                      <div className="text-xs text-muted-foreground">
                        <p className="font-medium mb-1">Details:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {result.details.map((detail, i) => (
                            <li key={i}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              <Button 
                onClick={handleDownloadReport}
                variant="outline" 
                className="w-full"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Report
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnalysisPanel;