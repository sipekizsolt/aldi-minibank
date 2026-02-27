import type { Account } from "../domain/types";

interface Props {
  accounts: Account[];
}

export default function ListAccountsPage({ accounts }: Props) {
  if (accounts.length === 0) {
    return (
      <div className="page">
        <h2 className="page-title">Accounts</h2>
        <p className="empty-state">No accounts have been created yet.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2 className="page-title">Accounts</h2>
      <div className="account-grid">
        {accounts.map((acc) => (
          <div key={acc.accountNumber} className={`account-card account-card--${acc.type}`}>
            <div className="account-card__header">
              <span className="account-card__type">{acc.type === "normal" ? "Normal" : "Savings"}</span>
              <span className="account-card__number">{acc.accountNumber}</span>
            </div>
            <div className="account-card__body">
              <p className="account-card__name">{acc.userName}</p>
              <p className={`account-card__balance ${acc.balance < 0 ? "account-card__balance--negative" : ""}`}>
                {acc.balance.toFixed(2)} <span className="account-card__currency">EUR</span>
              </p>
            </div>
            <div className="account-card__footer">
              {acc.type === "savings" && (
                <span className="account-card__meta">Interest rate: {acc.interestRate}%</span>
              )}
              {acc.type === "normal" && (
                <span className="account-card__meta">Overdraft limit: –500 EUR</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
