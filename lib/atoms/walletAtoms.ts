import { atom } from "jotai";
import type { Transaction, WalletBalances } from "../../types";

export const walletBalancesAtom = atom<WalletBalances>({
  available: 0,
  invested: 0,
});

export const transactionsAtom = atom<Transaction[]>([]);

export const totalBalanceAtom = atom<number>((get) => {
  const balances = get(walletBalancesAtom);
  return balances.available + balances.invested;
});
