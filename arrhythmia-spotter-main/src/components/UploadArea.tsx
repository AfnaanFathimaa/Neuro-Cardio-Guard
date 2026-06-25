import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface UploadAreaProps {
  onFileUpload: (file: File) => void;
  acceptedFormats?: string[];
}

const UploadArea = ({ onFileUpload, acceptedFormats = [".csv", ".txt", ".dat"] }: UploadAreaProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (file: File) => {
    const fileExtension = `.${file.name.split('.').pop()?.toLowerCase()}`;
    
    if (acceptedFormats.includes(fileExtension)) {
      setSelectedFile(file);
      onFileUpload(file);
      toast({
        title: "File uploaded successfully",
        description: `${file.name} is ready for analysis`,
      });
    } else {
      toast({
        title: "Invalid file format",
        description: `Please upload a file with one of these formats: ${acceptedFormats.join(", ")}`,
        variant: "destructive",
      });
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <Card className="shadow-medical">
      <CardContent className="p-6">
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
            dragActive
              ? "border-medical-primary bg-medical-primary/5"
              : "border-border hover:border-medical-primary/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {selectedFile ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3 p-4 bg-medical-primary/10 rounded-lg">
                <FileText className="h-8 w-8 text-medical-primary" />
                <div className="text-left">
                  <p className="font-medium text-foreground">{selectedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(selectedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={removeFile}
                  className="ml-auto"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <Button onClick={() => document.getElementById('file-input')?.click()}>
                Upload Different File
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex justify-center">
                <Upload className="h-12 w-12 text-medical-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Upload Signal Data</h3>
                <p className="text-muted-foreground mb-4">
                  Drop your ECG or EEG signal files here, or click to browse
                </p>
                <p className="text-sm text-muted-foreground">
                  Supported formats: {acceptedFormats.join(", ")}
                </p>
              </div>
              <Button
                onClick={() => document.getElementById('file-input')?.click()}
                className="bg-gradient-medical hover:shadow-glow"
              >
                <Upload className="h-4 w-4 mr-2" />
                Select Files
              </Button>
            </div>
          )}
          
          <input
            id="file-input"
            type="file"
            className="hidden"
            accept={acceptedFormats.join(",")}
            onChange={handleFileInput}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default UploadArea;