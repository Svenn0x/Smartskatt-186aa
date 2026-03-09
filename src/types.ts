export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface Article {
  slug: string;
  category: 'privat' | 'bedrift';
  title: string;
  description: string;
  content: string;
  readTime: number;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  image: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  label: string;
  value: string;
  deductions: string[];
}

export interface Partner {
  name: string;
  category: string;
  description: string;
  url: string;
  logo: string;
}

export interface TaxResult {
  grossIncome: number;
  taxableIncome: number;
  totalTax: number;
  effectiveRate: number;
  breakdown: TaxBreakdownItem[];
}

export interface TaxBreakdownItem {
  label: string;
  amount: number;
}
