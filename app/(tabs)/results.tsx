import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { CircleAlert as AlertCircle, CircleCheck as CheckCircle, Info, ArrowLeft } from 'lucide-react-native';
import { AnalysisResult } from '@/types/analysis';

export default function ResultsTab() {
  const { analysisData } = useLocalSearchParams();
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    if (analysisData && typeof analysisData === 'string') {
      try {
        setResult(JSON.parse(analysisData));
      } catch (error) {
        console.error('Failed to parse analysis data:', error);
      }
    }
  }, [analysisData]);

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'healthy': return '#22c55e';
      case 'mild': return '#f59e0b';
      case 'moderate': return '#f97316';
      case 'severe': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getSeverityIcon = (severity: string) => {
    return severity.toLowerCase() === 'healthy' ? CheckCircle : AlertCircle;
  };

  if (!result) {
    return (
      <View style={styles.emptyContainer}>
        <Info size={80} color="#9ca3af" />
        <Text style={styles.emptyTitle}>No Analysis Results</Text>
        <Text style={styles.emptyText}>
          Take or upload a photo to see disease detection results here
        </Text>
        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => router.push('/(tabs)/')}
        >
          <Text style={styles.scanButtonText}>Start Scanning</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const SeverityIcon = getSeverityIcon(result.severity);

  return (
    <>
      <StatusBar style="dark" />
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push('/(tabs)/')}
          >
            <ArrowLeft size={24} color="#6b7280" />
          </TouchableOpacity>
          <Text style={styles.title}>Analysis Results</Text>
        </View>

        <View style={styles.imageContainer}>
          <Image source={{ uri: result.imageUri }} style={styles.analyzedImage} />
        </View>

        <View style={styles.resultCard}>
          <View style={styles.diseaseHeader}>
            <SeverityIcon
              size={32}
              color={getSeverityColor(result.severity)}
            />
            <View style={styles.diseaseInfo}>
              <Text style={styles.diseaseName}>{result.diseaseName}</Text>
              <Text style={[styles.severity, { color: getSeverityColor(result.severity) }]}>
                {result.severity.toUpperCase()}
              </Text>
            </View>
            <View style={styles.confidenceContainer}>
              <Text style={styles.confidenceLabel}>Confidence</Text>
              <Text style={styles.confidenceValue}>{result.confidence}%</Text>
            </View>
          </View>

          <Text style={styles.description}>{result.description}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Symptoms Detected:</Text>
            {result.symptoms.map((symptom, index) => (
              <Text key={index} style={styles.symptomText}>
                • {symptom}
              </Text>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Treatment Recommendations:</Text>
            {result.treatment.map((treatment, index) => (
              <Text key={index} style={styles.treatmentText}>
                {index + 1}. {treatment}
              </Text>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Prevention Tips:</Text>
            {result.prevention.map((tip, index) => (
              <Text key={index} style={styles.preventionText}>
                • {tip}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Analysis completed on {new Date(result.timestamp).toLocaleDateString()}
          </Text>
          <TouchableOpacity
            style={styles.newScanButton}
            onPress={() => router.push('/(tabs)/')}
          >
            <Text style={styles.newScanButtonText}>New Scan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 20,
  },
  backButton: {
    marginRight: 16,
    padding: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  imageContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  analyzedImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  diseaseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  diseaseInfo: {
    flex: 1,
    marginLeft: 12,
  },
  diseaseName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  severity: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  confidenceContainer: {
    alignItems: 'center',
  },
  confidenceLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  confidenceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  description: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 22,
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  symptomText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 4,
  },
  treatmentText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 8,
  },
  preventionText: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 4,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 16,
  },
  newScanButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  newScanButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#f9fafb',
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  scanButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  scanButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});