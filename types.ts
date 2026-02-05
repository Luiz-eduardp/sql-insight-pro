
export type AnalysisMode = 'best_practices' | 'index_optimization' | 'workload_simulation';

export interface SqlMetric {
  label: string;
  value: number;
  unit: string;
  comparison: 'better' | 'worse' | 'neutral';
}

export interface Improvement {
  category: string;
  description: string;
  originalSnippet: string;
  suggestedSnippet: string;
  benefit: string;
}

export interface BestPracticeCheck {
  title: string;
  status: 'pass' | 'fail' | 'warning';
  message: string;
}

export interface SqlAnalysisResult {
  score: number;
  complexityScore: number;
  estimatedExecutionTime: number;
  estimatedResourceCost: number;
  insights: string[];
  improvements: Improvement[];
  bestPractices: BestPracticeCheck[];
  metrics: {
    ioUsage: number;
    cpuLoad: number;
    memoryFootprint: number;
  };
}
