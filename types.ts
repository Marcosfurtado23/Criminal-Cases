export interface CrimeCase {
  id: string;
  title: string;
  summary: string;
  date: string;
  location: string;
  details?: string; // Loaded via AI
  tags: string[];
  imageUrl?: string;
  solved: boolean;
}

export interface SearchResult {
  cases: CrimeCase[];
}
