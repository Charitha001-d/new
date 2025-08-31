import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function InfoTab() {
  const diseases = [
    {
      name: 'Leaf Spot',
      image: 'https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Circular or oval spots on leaves, often with dark borders and lighter centers.',
      symptoms: ['Brown or black spots on leaves', 'Yellow halos around spots', 'Leaf yellowing'],
      causes: ['Fungal infection', 'High humidity', 'Poor air circulation'],
    },
    {
      name: 'Aloe Rust',
      image: 'https://images.pexels.com/photos/4503276/pexels-photo-4503276.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Fungal disease causing reddish-brown spots that resemble rust.',
      symptoms: ['Orange or rust-colored spots', 'Powdery texture on leaves', 'Leaf distortion'],
      causes: ['Fungal spores', 'Wet conditions', 'Overcrowding'],
    },
    {
      name: 'Anthracnose',
      image: 'https://images.pexels.com/photos/4503278/pexels-photo-4503278.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Serious fungal disease causing dark, sunken lesions on leaves and stems.',
      symptoms: ['Dark sunken spots', 'Black or brown lesions', 'Wilting leaves'],
      causes: ['Fungal infection', 'Warm wet weather', 'Injured plant tissue'],
    },
    {
      name: 'Sunburn',
      image: 'https://images.pexels.com/photos/4503280/pexels-photo-4503280.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Damage caused by excessive exposure to direct sunlight.',
      symptoms: ['Brown or white patches', 'Dried, crispy leaf areas', 'Leaf bleaching'],
      causes: ['Direct sunlight', 'Sudden light exposure', 'High temperatures'],
    },
  ];

  return (
    <>
      <StatusBar style="dark" />
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Disease Information</Text>
          <Text style={styles.subtitle}>
            Learn about common aloe vera diseases and their identification
          </Text>
        </View>

        {diseases.map((disease, index) => (
          <View key={index} style={styles.diseaseCard}>
            <Image source={{ uri: disease.image }} style={styles.diseaseImage} />
            <View style={styles.diseaseContent}>
              <Text style={styles.diseaseName}>{disease.name}</Text>
              <Text style={styles.diseaseDescription}>{disease.description}</Text>
              
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Common Symptoms:</Text>
                {disease.symptoms.map((symptom, idx) => (
                  <Text key={idx} style={styles.listItem}>• {symptom}</Text>
                ))}
              </View>
              
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Common Causes:</Text>
                {disease.causes.map((cause, idx) => (
                  <Text key={idx} style={styles.listItem}>• {cause}</Text>
                ))}
              </View>
            </View>
          </View>
        ))}

        <View style={styles.generalTips}>
          <Text style={styles.tipsTitle}>General Care Tips</Text>
          <Text style={styles.listItem}>• Provide well-draining soil</Text>
          <Text style={styles.listItem}>• Water moderately, allowing soil to dry between waterings</Text>
          <Text style={styles.listItem}>• Ensure good air circulation</Text>
          <Text style={styles.listItem}>• Provide bright, indirect light</Text>
          <Text style={styles.listItem}>• Remove infected leaves promptly</Text>
          <Text style={styles.listItem}>• Avoid overwatering and overcrowding</Text>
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
    marginBottom: 30,
    marginTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 22,
  },
  diseaseCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden',
  },
  diseaseImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  diseaseContent: {
    padding: 20,
  },
  diseaseName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  diseaseDescription: {
    fontSize: 16,
    color: '#4b5563',
    lineHeight: 22,
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  listItem: {
    fontSize: 14,
    color: '#4b5563',
    lineHeight: 20,
    marginBottom: 4,
  },
  generalTips: {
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
  tipsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#22c55e',
    marginBottom: 12,
  },
});