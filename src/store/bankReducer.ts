import type { Account } from "../domain/types";
import * as service from "../domain/accountService";

export interface BankState {
  accounts: Account[];
}

export type BankAction =
  | { type: "CREATE_NORMAL"; accountNumber: string; userName: string }
  | {
      type: "CREATE_SAVINGS";
      accountNumber: string;
      userName: string;
      interestRate: number;
    }
  | { type: "DEPOSIT"; accountNumber: string; amount: number }
  | { type: "WITHDRAW"; accountNumber: string; amount: number }
  | { type: "TRANSFER"; from: string; to: string; amount: number };

export function bankReducer(
  state: BankState,
  action: BankAction
): BankState {
  switch (action.type) {
    case "CREATE_NORMAL":
      return {
        accounts: [
          ...state.accounts,
          service.createNormalAccount(
            action.accountNumber,
            action.userName
          ),
        ],
      };

    case "CREATE_SAVINGS":
      return {
        accounts: [
          ...state.accounts,
          service.createSavingsAccount(
            action.accountNumber,
            action.userName,
            action.interestRate
          ),
        ],
      };

    case "DEPOSIT": {
      const result = state.accounts.map((acc) => {
        if (acc.accountNumber !== action.accountNumber) return acc;
        const check = service.deposit(acc, action.amount);
        return check.ok ? check.value : acc;
      });
      return { accounts: result };
    }

    case "WITHDRAW": {
      const result = state.accounts.map((acc) => {
        if (acc.accountNumber !== action.accountNumber) return acc;
        const check = service.withdraw(acc, action.amount);
        return check.ok ? check.value : acc;
      });
      return { accounts: result };
    }

    case "TRANSFER": {
      const fromAcc = state.accounts.find(a => a.accountNumber === action.from);
      const toAcc   = state.accounts.find(a => a.accountNumber === action.to);
      if (!fromAcc || !toAcc) return state;

      const withdrawCheck = service.withdraw(fromAcc, action.amount);
      const depositCheck  = service.deposit(toAcc, action.amount);
      if (!withdrawCheck.ok || !depositCheck.ok) return state;

      return {
        accounts: state.accounts.map((acc) => {
          if (acc.accountNumber === action.from) return withdrawCheck.value;
          if (acc.accountNumber === action.to)   return depositCheck.value;
          return acc;
        }),
      };
    }

    default:
      return state;
  }
}