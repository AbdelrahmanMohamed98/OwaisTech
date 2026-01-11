import type {
  InvestmentOpportunity,
  Transaction,
  WalletBalances,
} from "../../types";

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchWalletBalances(): Promise<WalletBalances> {
  await delay(800);
  return {
    available: 125000.5,
    invested: 75000.25,
  };
}

export async function fetchTransactions(): Promise<Transaction[]> {
  await delay(800);
  return [
    {
      id: "txn_001234567890abcdef",
      type: "DEPOSIT",
      amount: 50000,
      date: new Date("2024-01-15T10:30:00"),
    },
    {
      id: "txn_002345678901bcdefa",
      type: "INVEST",
      amount: 25000,
      date: new Date("2024-01-20T14:20:00"),
    },
    {
      id: "txn_003456789012cdefab",
      type: "DEPOSIT",
      amount: 75000,
      date: new Date("2024-02-01T09:15:00"),
    },
    {
      id: "txn_004567890123defabc",
      type: "INVEST",
      amount: 50000,
      date: new Date("2024-02-10T16:45:00"),
    },
    {
      id: "txn_005678901234efabcd",
      type: "DEPOSIT",
      amount: 30000,
      date: new Date("2024-02-15T11:30:00"),
    },
    {
      id: "txn_006789012345fabcde",
      type: "INVEST",
      amount: 25000,
      date: new Date("2024-02-20T13:00:00"),
    },
  ];
}

export async function fetchInvestmentOpportunities(): Promise<
  InvestmentOpportunity[]
> {
  await delay(800);
  return [
    {
      id: "opp_001",
      name: "Tech Startup Equity",
      description:
        "Investment in innovative tech startup focusing on AI solutions",
      minimumInvestment: 5000,
      expectedReturn: 12.5,
      duration: 24,
    },
    {
      id: "opp_002",
      name: "Real Estate Development",
      description: "Commercial real estate project in prime location",
      minimumInvestment: 10000,
      expectedReturn: 15.0,
      duration: 36,
    },
    {
      id: "opp_003",
      name: "Green Energy Fund",
      description: "Sustainable energy projects with government backing",
      minimumInvestment: 3000,
      expectedReturn: 10.5,
      duration: 30,
    },
  ];
}
