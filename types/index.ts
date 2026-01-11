export type TransactionType = "DEPOSIT" | "INVEST";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: Date;
}

export interface WalletBalances {
  available: number;
  invested: number;
}

export interface InvestmentOpportunity {
  id: string;
  name: string;
  description: string;
  expectedReturn: number; // percentage
  duration: number; // months
  minimumInvestment: number;
}
