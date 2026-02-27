import { useState } from "react";
import type { Account } from "../domain/types";
import type { BankAction } from "../store/bankReducer";

interface Props {
  dispatch: React.Dispatch<BankAction>;
  accounts: Account[];
}

export default function DepositPage({ dispatch, accounts }: Props) {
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

    try {
      dispatch({ type: "DEPOSIT", accountNumber, amount: parsedAmount });
      setSuccess(`Successfully deposited ${parsedAmount.toFixed(2)} EUR.`);
      setAccountNumber("");
      setAmount("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deposit failed.");
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">Deposit</h2>
      <form className="bank-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="deposit-account">Account</label>
          <select
            id="deposit-account"
            className="form-select"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            required
          >
            <option value="">— select account —</option>
            {accounts.map((acc) => (
              <option key={acc.accountNumber} value={acc.accountNumber}>
                {acc.accountNumber} · {acc.userName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="deposit-amount">Amount (EUR)</label>
          <input
            id="deposit-amount"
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

        <button className="form-submit" type="submit">Deposit</button>
      </form>
    </div>
  );
}
