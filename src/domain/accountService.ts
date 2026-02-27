import type { Account, NormalAccount, SavingsAccount } from "./types";

export function createNormalAccount(
  accountNumber: string,
  userName: string
): NormalAccount {
  return {
    accountNumber,
    userName,
    balance: 10, // welcome bonus
    type: "normal",
    overdraftLimit: -500,
  };
}

export function createSavingsAccount(
  accountNumber: string,
  userName: string,
  interestRate: number
): SavingsAccount {
  return {
    accountNumber,
    userName,
    balance: 0,
    type: "savings",
    interestRate,
  };
}

export function deposit(account: Account, amount: number): Account {
  if (amount <= 0) {
    throw new Error("Deposit amount must be positive");
  }

  let newBalance: number;

  if (account.type === "savings") {
    // TypeScript narrows `account` to SavingsAccount here,
    // so account.interestRate is fully typed and accessible.
    const interest = amount * (account.interestRate / 100);
    newBalance = account.balance + amount + interest;
  } else {
    newBalance = account.balance + amount;
  }

  return { ...account, balance: newBalance };
}

export function withdraw(account: Account, amount: number): Account {
  if (amount <= 0) {
    throw new Error("Withdrawal amount must be positive");
  }

  const newBalance = account.balance - amount;

  if (account.type === "normal") {
    if (newBalance < account.overdraftLimit) {
      throw new Error("Overdraft limit exceeded");
    }
  }

  if (account.type === "savings") {
    if (newBalance < 0) {
      throw new Error("Savings account cannot go negative");
    }
  }

  return { ...account, balance: newBalance };
}