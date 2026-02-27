import { useState } from "react";
import type { Account } from "../domain/types";
import type { BankAction } from "../store/bankReducer";
import * as service from "../domain/accountService";

interface Props {
  dispatch: React.Dispatch<BankAction>;
  accounts: Account[];
}

export default function WithdrawPage({ dispatch, accounts }: Props) {
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setError("Please enter a valid positive amount.");
      return;
    }

    const accountResult = service.findAccount(accounts, accountNumber);
    if (!accountResult.ok) { setError(accountResult.error); return; }

    const result = service.withdraw(accountResult.value, parsedAmount);
    if (!result.ok) { setError(result.error); return; }

    dispatch({ type: "WITHDRAW", accountNumber, amount: parsedAmount });
    setSuccess(`Successfully withdrew ${parsedAmount.toFixed(2)} EUR.`);
    setAccountNumber("");
    setAmount("");
  };

  return (
    <div className="page">
      <h2 className="page-title">Withdraw</h2>
      <form className="bank-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="withdraw-account">Account</label>
          <select
            id="withdraw-account"
            className="form-select"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            required
          >
            <option value="">— select account —</option>
            {accounts.map((acc) => (
              <option key={acc.accountNumber} value={acc.accountNumber}>
                {acc.accountNumber} · {acc.userName} · {acc.type} account
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="withdraw-amount">Amount (EUR)</label>
          <input
            id="withdraw-amount"
            className="form-input"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button className="form-submit" type="submit">Withdraw</button>
      </form>
    </div>
  );
}
