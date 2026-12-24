export type Language = "en" | "sw";

export interface Product {
  name: string;
  category: string;
  swCategory: string;
  description: string;
  swDescription: string;
  url?: string;
  symbol: string;
}

export interface Service {
  title: string;
  swTitle: string;
  description: string;
  swDescription: string;
  icon: string;
  examples: string[];
  swExamples: string[];
}
