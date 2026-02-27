import { useState, useReducer } from "react";
import { bankReducer, type BankState } from "./store/bankReducer";
import CreateAccountPage from "./pages/CreateAccountPage";
import ListAccountsPage from "./pages/ListAccountsPage";
import TransferPage from "./pages/TransferPage";
import DepositPage from "./pages/DepositPage";
import WithdrawPage from "./pages/WithdrawPage";
import "./App.scss";

type View = "create" | "list" | "transfer" | "deposit" | "withdraw";

const initialState: BankState = {
  accounts: [],
};

const NAV_ITEMS: { id: View; label: string }[] = [
  { id: "create", label: "Create Account" },
  { id: "list", label: "List Accounts" },
  { id: "transfer", label: "Transfer" },
  { id: "deposit", label: "Deposit" },
  { id: "withdraw", label: "Withdraw" },
];

export default function App() {
  const [state, dispatch] = useReducer(bankReducer, initialState);
  const [view, setView] = useState<View>("create");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateTo = (v: View) => {
    setView(v);
    setMenuOpen(false);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header__brand">
          <img className="header__logo" src="./src/assets/aldi-logo.svg" alt="aldi logo" />
          <span className="header__name">miniBank</span>
        </div>

        <button
          className={`hamburger ${menuOpen ? "hamburger--open" : ""}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span /><span /><span />
        </button>
        <nav className={`nav ${menuOpen ? "nav--open" : ""}`} aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label }) => (
            <button
              key={id}
              className={`nav__item ${view === id ? "nav__item--active" : ""}`}
              onClick={() => navigateTo(id)}
              aria-current={view === id ? "page" : undefined}
            >
              {label}
              {id === "list" && state.accounts.length > 0 && (
                <span className="nav__badge">{state.accounts.length}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <main className="main">
        {view === "create" && <CreateAccountPage dispatch={dispatch} />}
        {view === "list" && <ListAccountsPage accounts={state.accounts} />}
        {view === "transfer" && <TransferPage dispatch={dispatch} accounts={state.accounts} />}
        {view === "deposit" && <DepositPage dispatch={dispatch} accounts={state.accounts} />}
        {view === "withdraw" && <WithdrawPage dispatch={dispatch} accounts={state.accounts} />}
      </main>
    </div>
  );
}
