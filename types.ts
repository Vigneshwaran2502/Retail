export interface RetailTransaction {
  id: string;
  date: string;
  category: string;
  subCategory: string;
  productName: string;
  sales: number;
  quantity: number;
  discount: number;
  profit: number;
  region: string;
}

export interface KPI {
  totalRevenue: number;
  totalProfit: number;
  avgMargin: number;
  totalOrders: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  profit?: number;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  SQL_LAB = 'SQL_LAB',
  INSIGHTS_REPORT = 'INSIGHTS_REPORT',
  DATA_GRID = 'DATA_GRID'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
