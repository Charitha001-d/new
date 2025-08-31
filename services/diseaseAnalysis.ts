import { AnalysisResult } from '@/types/analysis';

const diseases = [
  {
    name: 'Leaf Spot',
    severityOptions: ['mild', 'moderate', 'severe'],
    description: 'A common fungal disease that causes circular or oval spots on aloe vera leaves. The spots typically have dark borders with lighter centers and can lead to yellowing of the affected leaves.',
    symptoms: [
      'Circular brown or black spots on leaves',
      'Yellow halos surrounding the spots',
      'Progressive yellowing of affected leaves',
      'Spots may merge to form larger lesions'
    ],
    treatment: [
      'Remove and destroy affected leaves immediately',
      'Apply fungicide containing copper sulfate or neem oil',
      'Improve air circulation around the plant',
      'Reduce watering frequency and avoid wetting the leaves',
      'Isolate infected plants to prevent spread'
    ],
    prevention: [
      'Ensure proper spacing between plants',
      'Water at soil level, not on leaves',
      'Provide adequate ventilation',
      'Remove dead or dying plant material regularly',
      'Avoid overhead watering'
    ]
  },
  {
    name: 'Aloe Rust',
    severityOptions: ['mild', 'moderate', 'severe'],
    description: 'A fungal disease characterized by rust-colored spots that appear on aloe vera leaves. This disease thrives in humid conditions and can quickly spread throughout the plant.',
    symptoms: [
      'Orange to rust-colored spots on leaves',
      'Powdery texture on infected areas',
      'Leaf distortion and curling',
      'Premature leaf drop in severe cases'
    ],
    treatment: [
      'Apply systemic fungicide every 7-14 days',
      'Remove severely infected leaves',
      'Increase air circulation around plants',
      'Reduce humidity levels in growing area',
      'Clean tools with disinfectant between plants'
    ],
    prevention: [
      'Maintain low humidity levels',
      'Ensure good air circulation',
      'Avoid overcrowding plants',
      'Water early in the day to allow leaves to dry',
      'Regular inspection for early detection'
    ]
  },
  {
    name: 'Anthracnose',
    severityOptions: ['moderate', 'severe'],
    description: 'A serious fungal disease that causes dark, sunken lesions on aloe vera leaves and stems. It can be devastating if not treated promptly and can kill the entire plant.',
    symptoms: [
      'Dark, sunken spots on leaves and stems',
      'Black or dark brown lesions with defined borders',
      'Wilting and yellowing of leaves',
      'Soft, water-soaked areas on stems'
    ],
    treatment: [
      'Immediately remove and destroy all infected plant parts',
      'Apply broad-spectrum fungicide treatment',
      'Improve drainage and reduce watering',
      'Consider replanting in fresh, sterile soil',
      'Monitor closely for 4-6 weeks after treatment'
    ],
    prevention: [
      'Use well-draining soil mix',
      'Avoid overwatering completely',
      'Ensure plants are not stressed',
      'Maintain proper plant nutrition',
      'Quarantine new plants before introducing to collection'
    ]
  },
  {
    name: 'Sunburn',
    severityOptions: ['mild', 'moderate', 'severe'],
    description: 'Physical damage caused by excessive exposure to direct sunlight. Aloe vera plants can get sunburned when suddenly exposed to intense light or during extreme heat conditions.',
    symptoms: [
      'Brown or white patches on leaves',
      'Dried, crispy areas on leaf surface',
      'Leaf bleaching or whitening',
      'Scarring on affected areas'
    ],
    treatment: [
      'Move plant to a location with filtered light',
      'Trim severely damaged leaves with clean scissors',
      'Allow plant time to recover gradually',
      'Ensure adequate water without overwatering',
      'Monitor for secondary infections'
    ],
    prevention: [
      'Gradually acclimate plants to bright light',
      'Provide shade during hottest part of day',
      'Use sheer curtains or shade cloth',
      'Monitor weather conditions and protect accordingly',
      'Choose appropriate location based on climate'
    ]
  },
  {
    name: 'Healthy Plant',
    severityOptions: ['healthy'],
    description: 'Your aloe vera plant appears to be in excellent health! The leaves show no signs of disease or stress, indicating proper care and optimal growing conditions.',
    symptoms: [
      'Vibrant green coloration',
      'Firm, plump leaves',
      'No spots, lesions, or discoloration',
      'Active growth and healthy appearance'
    ],
    treatment: [
      'Continue current care routine',
      'Maintain consistent watering schedule',
      'Monitor regularly for any changes',
      'Ensure continued optimal lighting conditions'
    ],
    prevention: [
      'Maintain current excellent care practices',
      'Regular health monitoring',
      'Proper watering and light management',
      'Keep growing environment clean',
      'Continue preventive care measures'
    ]
  }
];

export async function analyzePlantImage(imageUri: string): Promise<AnalysisResult> {
  // Simulate AI analysis delay
  await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 3000));
  
  // Simulate disease detection with weighted probabilities
  const healthyWeight = 0.3;
  const diseaseWeights = [0.25, 0.2, 0.15, 0.1]; // Leaf Spot, Aloe Rust, Anthracnose, Sunburn
  
  let selectedDisease;
  const random = Math.random();
  
  if (random < healthyWeight) {
    selectedDisease = diseases[4]; // Healthy
  } else if (random < healthyWeight + diseaseWeights[0]) {
    selectedDisease = diseases[0]; // Leaf Spot
  } else if (random < healthyWeight + diseaseWeights[0] + diseaseWeights[1]) {
    selectedDisease = diseases[1]; // Aloe Rust
  } else if (random < healthyWeight + diseaseWeights[0] + diseaseWeights[1] + diseaseWeights[2]) {
    selectedDisease = diseases[2]; // Anthracnose
  } else {
    selectedDisease = diseases[3]; // Sunburn
  }
  
  const severityOptions = selectedDisease.severityOptions;
  const selectedSeverity = severityOptions[Math.floor(Math.random() * severityOptions.length)];
  
  // Generate confidence based on severity and disease type
  let baseConfidence;
  if (selectedSeverity === 'healthy') {
    baseConfidence = 85 + Math.random() * 10; // 85-95%
  } else if (selectedSeverity === 'mild') {
    baseConfidence = 75 + Math.random() * 15; // 75-90%
  } else if (selectedSeverity === 'moderate') {
    baseConfidence = 80 + Math.random() * 15; // 80-95%
  } else {
    baseConfidence = 85 + Math.random() * 10; // 85-95%
  }
  
  const confidence = Math.round(baseConfidence);
  
  return {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    imageUri,
    diseaseName: selectedDisease.name,
    severity: selectedSeverity,
    confidence,
    description: selectedDisease.description,
    symptoms: selectedDisease.symptoms,
    treatment: selectedDisease.treatment,
    prevention: selectedDisease.prevention,
    timestamp: Date.now(),
  };
}