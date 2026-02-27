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

    case "DEPOSIT":
      return {
        accounts: state.accounts.map((acc) =>
          acc.accountNumber === action.accountNumber
            ? service.deposit(acc, action.amount)
            : acc
        ),
      };

    case "WITHDRAW":
      return {
        accounts: state.accounts.map((acc) =>
          acc.accountNumber === action.accountNumber
            ? service.withdraw(acc, action.amount)
            : acc
        ),
      };

    case "TRANSFER": {
      const fromAcc = state.accounts.find(
        (a) => a.accountNumber === action.from
      );
      const toAcc = state.accounts.find(
        (a) => a.accountNumber === action.to
      );

      if (!fromAcc || !toAcc) {
        throw new Error("Account not found");
      }

      const updatedFrom = service.withdraw(fromAcc, action.amount);
      const updatedTo = service.deposit(toAcc, action.amount);

      return {
        accounts: state.accounts.map((acc) => {
          if (acc.accountNumber === updatedFrom.accountNumber)
            return updatedFrom;
          if (acc.accountNumber === updatedTo.accountNumber)
            return updatedTo;
          return acc;
        }),
      };
    }

    default:
      return state;
  }
}