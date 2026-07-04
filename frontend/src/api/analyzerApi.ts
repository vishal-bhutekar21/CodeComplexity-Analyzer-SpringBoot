import axios from 'axios';
import type { AnalyzeRequest, AnalyzeResponse } from '../types/analysis';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Sends code to the backend for complexity analysis.
 */
export async function analyzeCode(request: AnalyzeRequest): Promise<AnalyzeResponse> {
  const response = await api.post<AnalyzeResponse>('/analyze', request);
  return response.data;
}

/**
 * Health check to verify backend is reachable.
 */
export async function healthCheck(): Promise<boolean> {
  try {
    await api.get('/health');
    return true;
  } catch {
    return false;
  }
}
