import type { Account, NormalAccount, SavingsAccount } from "./types";

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

export function createNormalAccount(accountNumber: string, userName: string): NormalAccount {
  return { accountNumber, userName, balance: 10, type: "normal", overdraftLimit: -500 };
}

export function createSavingsAccount(accountNumber: string, userName: string, interestRate: number): SavingsAccount {
  return { accountNumber, userName, balance: 0, type: "savings", interestRate };
}

export function deposit(account: Account, amount: number): Result<Account & { interest: number }> {
  if (amount <= 0) return { ok: false, error: "Deposit amount must be positive." };

  let newBalance: number;
  let interest = 0;

  if (account.type === "savings") {
    interest = amount * (account.interestRate / 100);
    newBalance = account.balance + amount + interest;
  } else {
    newBalance = account.balance + amount;
  }

  return { ok: true, value: { ...account, balance: newBalance, interest } };
}

export function withdraw(account: Account, amount: number): Result<Account> {
  if (amount <= 0) return { ok: false, error: "Withdrawal amount must be positive." };

  const newBalance = account.balance - amount;

  if (account.type === "savings" && newBalance < 0)
    return { ok: false, error: "Savings account cannot go negative." };
  if (account.type === "normal" && newBalance < account.overdraftLimit)
    return { ok: false, error: "Overdraft limit exceeded." };

  return { ok: true, value: { ...account, balance: newBalance } };
}

export function findAccount(accounts: Account[], accountNumber: string): Result<Account> {
  const account = accounts.find(a => a.accountNumber === accountNumber);
  if (!account) return { ok: false, error: `Account ${accountNumber} not found.` };
  return { ok: true, value: account };
}