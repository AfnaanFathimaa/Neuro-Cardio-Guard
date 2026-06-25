import { useState, useEffect } from "react";
import Header from "@/components/Header";
import SignalChart from "@/components/SignalChart";
import UploadArea from "@/components/UploadArea";
import StatsCard from "@/components/StatsCard";
import AnalysisPanel from "@/components/AnalysisPanel";
import { Activity, Heart, Brain, TrendingUp, Users, Clock } from "lucide-react";

interface AnalysisResult {
  type: "ecg" | "eeg";
  prediction: "normal" | "abnormal";
  confidence: number;
  details: string[];
  timestamp: Date;
}

const Index = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  const [ecgStatus, setEcgStatus] = useState<"normal" | "abnormal" | "analyzing">("normal");
  const [eegStatus, setEegStatus] = useState<"normal" | "abnormal" | "analyzing">("normal");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Simulate analysis progress
  useEffect(() => {
    if (isAnalyzing) {
      setEcgStatus("analyzing");
      setEegStatus("analyzing");
      
      const timer = setTimeout(() => {
        // Simulate analysis completion
        const newResults: AnalysisResult[] = [
          {
            type: "ecg",
            prediction: Math.random() > 0.7 ? "abnormal" : "normal",
            confidence: 0.85 + Math.random() * 0.1,
            details: ["Regular rhythm detected", "No significant abnormalities", "Heart rate: 72 BPM"],
            timestamp: new Date(),
          },
          {
            type: "eeg",
            prediction: Math.random() > 0.8 ? "abnormal" : "normal", 
            confidence: 0.78 + Math.random() * 0.15,
            details: ["Alpha waves present", "seizure activity detected", "Abnormal brain activity patterns"],
            timestamp: new Date(),
          }
        ];
        
        setAnalysisResults(prev => [...prev, ...newResults]);
        setEcgStatus(newResults[0].prediction);
        setEegStatus(newResults[1].prediction);
        setIsAnalyzing(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isAnalyzing]);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
  };

  const handleStartAnalysis = () => {
    if (!uploadedFile) {
      // For demo purposes, allow analysis without file
    }
    setIsAnalyzing(true);
  };

  const handleStopAnalysis = () => {
    setIsAnalyzing(false);
    setEcgStatus("normal");
    setEegStatus("normal");
  };

  const handleReset = () => {
    setIsAnalyzing(false);
    setAnalysisResults([]);
    setEcgStatus("normal");
    setEegStatus("normal");
    setUploadedFile(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl font-bold text-gradient">
            Advanced Biomedical Signal Analysis
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time detection of cardiac arrhythmias and neurological abnormalities 
            using state-of-the-art machine learning algorithms
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Analyses Completed"
            value="1,247"
            description="This month"
            icon={Activity}
            trend="up"
            trendValue="12%"
            status="normal"
          />
          <StatsCard
            title="ECG Accuracy"
            value="98.7%"
            description="Model performance"
            icon={Heart}
            trend="up"
            trendValue="0.3%"
            status="normal"
          />
          <StatsCard
            title="EEG Accuracy"
            value="96.2%"
            description="Model performance"
            icon={Brain}
            trend="stable"
            trendValue="0.1%"
            status="normal"
          />
          <StatsCard
            title="Processing Time"
            value="2.3s"
            description="Average analysis time"
            icon={Clock}
            trend="down"
            trendValue="0.5s"
            status="normal"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Upload and Analysis */}
          <div className="space-y-6">
            <UploadArea onFileUpload={handleFileUpload} />
            <AnalysisPanel
              isAnalyzing={isAnalyzing}
              results={analysisResults}
              onStartAnalysis={handleStartAnalysis}
              onStopAnalysis={handleStopAnalysis}
              onReset={handleReset}
            />
          </div>

          {/* Right Column - Signal Charts */}
          <div className="lg:col-span-2 space-y-6">
            <SignalChart
              title="ECG Signal Analysis"
              type="ecg"
              status={ecgStatus}
              confidence={analysisResults.find(r => r.type === "ecg")?.confidence}
            />
            <SignalChart
              title="EEG Signal Analysis"
              type="eeg"
              status={eegStatus}
              confidence={analysisResults.find(r => r.type === "eeg")?.confidence}
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="py-12">
          <h2 className="text-3xl font-bold text-center mb-8">
            Cutting-Edge Medical Technology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-medical rounded-full flex items-center justify-center">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">ECG Analysis</h3>
              <p className="text-muted-foreground">
                Advanced cardiac rhythm analysis with real-time arrhythmia detection 
                using deep learning algorithms trained on extensive medical datasets.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-medical rounded-full flex items-center justify-center">
                <Brain className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">EEG Monitoring</h3>
              <p className="text-muted-foreground">
                Comprehensive brain activity analysis detecting seizures, sleep disorders, 
                and other neurological conditions with clinical-grade precision.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-medical rounded-full flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Real-time Analytics</h3>
              <p className="text-muted-foreground">
                Instant signal processing and analysis with detailed reporting 
                and trend visualization for comprehensive patient monitoring.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;