import { useState } from "react";
import type { Account } from "../domain/types";
import type { BankAction } from "../store/bankReducer";
import * as service from "../domain/accountService";

interface Props {
  dispatch: React.Dispatch<BankAction>;
  accounts: Account[];
}

export default function TransferPage({ dispatch, accounts }: Props) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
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
    if (from === to) { setError("Source and destination accounts must be different."); return; }

    const fromResult = service.findAccount(accounts, from);
    if (!fromResult.ok) { setError(fromResult.error); return; }

    const toResult = service.findAccount(accounts, to);
    if (!toResult.ok) { setError(toResult.error); return; }

    const withdrawResult = service.withdraw(fromResult.value, parsedAmount);
    if (!withdrawResult.ok) { setError(withdrawResult.error); return; }

    const depositResult = service.deposit(toResult.value, parsedAmount);
    if (!depositResult.ok) { setError(depositResult.error); return; }

    dispatch({ type: "TRANSFER", from, to, amount: parsedAmount });

    const interestMessage = depositResult.value.interest > 0
      ? ` (${depositResult.value.interest.toFixed(2)} EUR interest applied)`
      : "";

    setSuccess(`Successfully deposited ${parsedAmount.toFixed(2)} EUR.${interestMessage}`);
    setFrom(""); setTo(""); setAmount("");
  };

  return (
    <div className="page">
      <h2 className="page-title">Transfer</h2>
      <form className="bank-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="transfer-from">From Account</label>
          <select
            id="transfer-from"
            className="form-select"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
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
          <label className="form-label" htmlFor="transfer-to">To Account</label>
          <select
            id="transfer-to"
            className="form-select"
            value={to}
            onChange={(e) => setTo(e.target.value)}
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
          <label className="form-label" htmlFor="transfer-amount">Amount (EUR)</label>
          <input
            id="transfer-amount"
            className="form-input"
            type="number"
            min="1"
            step="1"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button className="form-submit" type="submit">Transfer</button>
      </form>
    </div>
  );
}
