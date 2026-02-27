import { useState } from "react";
import type { BankAction } from "../store/bankReducer";

interface Props {
  dispatch: React.Dispatch<BankAction>;
}

export default function CreateAccountPage({ dispatch }: Props) {
  const [type, setType] = useState<"normal" | "savings">("normal");
  const [accountNumber, setAccountNumber] = useState("");
  const [userName, setUserName] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      if (type === "normal") {
        dispatch({ type: "CREATE_NORMAL", accountNumber, userName });
        setSuccess(`Normal account ${accountNumber} created for ${userName}. Welcome bonus of 10 EUR applied.`);
      } else {
        const rate = parseFloat(interestRate);
        if (isNaN(rate) || rate < 0) {
          setError("Please enter a valid interest rate.");
          return;
        }
        dispatch({ type: "CREATE_SAVINGS", accountNumber, userName, interestRate: rate });
        setSuccess(`Savings account ${accountNumber} created for ${userName}.`);
      }

      setAccountNumber("");
      setUserName("");
      setInterestRate("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create account.");
    }
  };

  return (
    <div className="page">
      <h2 className="page-title">Create Account</h2>
      <form className="bank-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="account-type">Account Type</label>
          <select
            id="account-type"
            className="form-select"
            value={type}
            onChange={(e) => {
              setType(e.target.value as "normal" | "savings");
              setError(null);
              setSuccess(null);
            }}
          >
            <option value="normal">Normal</option>
            <option value="savings">Savings</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="account-number">Account Number</label>
          <input
            id="account-number"
            className="form-input"
            placeholder="e.g. 555-1111111-58"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="user-name">Account Holder</label>
          <input
            id="user-name"
            className="form-input"
            placeholder="e.g. Mr. Big Buck"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>

        {type === "savings" && (
          <div className="form-group">
            <label className="form-label" htmlFor="interest-rate">Interest Rate (%)</label>
            <input
              id="interest-rate"
              className="form-input"
              type="number"
              min="0"
              step="0.01"
              placeholder="e.g. 2.5"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              required
            />
          </div>
        )}

        <div className="form-hint">
          {type === "normal"
            ? "A welcome bonus of 10 EUR will be applied. Overdraft limit: –500 EUR."
            : "No overdraft allowed. Balance must remain ≥ 0 EUR."}
        </div>

        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <button className="form-submit" type="submit">Create Account</button>
      </form>
    </div>
  );
}
