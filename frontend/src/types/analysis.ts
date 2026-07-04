/**
 * TypeScript interfaces for the analysis API.
 */

export type Language = 'java' | 'cpp';

export interface AnalyzeRequest {
  language: Language;
  code: string;
}

export interface AnalyzeResponse {
  timeComplexity: string;
  spaceComplexity: string;
  pattern: string;
  explanation: string[];
  suggestions: string[];
}

export interface AnalysisState {
  result: AnalyzeResponse | null;
  loading: boolean;
  error: string | null;
}
