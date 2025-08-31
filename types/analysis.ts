export interface AnalysisResult {
  id: string;
  imageUri: string;
  diseaseName: string;
  severity: string;
  confidence: number;
  description: string;
  symptoms: string[];
  treatment: string[];
  prevention: string[];
  timestamp: number;
}