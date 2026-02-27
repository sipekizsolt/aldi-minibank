export type AccountType = "normal" | "savings";

export interface BaseAccount {
  accountNumber: string;
  userName: string;
  balance: number;
  type: AccountType;
}

export interface NormalAccount extends BaseAccount {
  type: "normal";
  overdraftLimit: -500;
}

export interface SavingsAccount extends BaseAccount {
  type: "savings";
  interestRate: number;
}

export type Account = NormalAccount | SavingsAccount;