import AsyncStorage from '@react-native-async-storage/async-storage';
import { AnalysisResult } from '@/types/analysis';

const HISTORY_KEY = 'aloe_disease_history';

export async function saveAnalysisResult(result: AnalysisResult): Promise<void> {
  try {
    const existingHistory = await getAnalysisHistory();
    const updatedHistory = [result, ...existingHistory.slice(0, 49)]; // Keep last 50 results
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save analysis result:', error);
  }
}

export async function getAnalysisHistory(): Promise<AnalysisResult[]> {
  try {
    const historyData = await AsyncStorage.getItem(HISTORY_KEY);
    return historyData ? JSON.parse(historyData) : [];
  } catch (error) {
    console.error('Failed to load analysis history:', error);
    return [];
  }
}

export async function clearAnalysisHistory(): Promise<void> {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Failed to clear analysis history:', error);
  }
}