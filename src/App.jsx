import {
  TransactionProvider,
  TransactionContext,
} from "./context/TransactionContext";
import { useContext, useState } from "react";

function App() {
  return (
    <div className="mx-auto max-w-md mt-4">
      <Header />
      <TransactionProvider>
        <Balance />
        <IncomeExpense />
        <TransactionList />
        <AddTransaction />
      </TransactionProvider>
    </div>
  );
}

export default App;
function Header() {
  return (
    <div className="text-center font-bold text-2xl">
      <h1>Expense Tracker</h1>
    </div>
  );
}
function Balance() {
  const { transactions } = useContext(TransactionContext);
  const totalBalance = transactions.reduce(
    (total, transaction) => total + transaction.amount,
    0,
  );
  return (
    <div className="font-bold">
      <h2>Your Balance</h2>
      <h2 className="text-2xl">${totalBalance}</h2>
    </div>
  );
}
function IncomeExpense() {
  const { transactions } = useContext(TransactionContext);
  const income = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((income, transaction) => income + transaction.amount, 0);
  const expense = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((expense, transaction) => expense + transaction.amount, 0);
  return (
    <div className="text-center flex justify-between py-4 px-16 shadow-sm">
      <div className="text-xl font-semibold">
        <h3>Income</h3>
        <h2 className="text-green-600">${income}</h2>
      </div>
      <div className="h-8 w-px bg-gray-300"></div>
      <div className="text-xl font-semibold">
        <h3>Expense</h3>
        <h2 className="text-red-600">${expense}</h2>
      </div>
    </div>
  );
}
function TransactionList() {
  const { transactions } = useContext(TransactionContext);
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold">History</h2>
      <div className="max-w-md h-px bg-gray-300"></div>
      {transactions.map((transaction) => (
        <Transaction key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
}
function Transaction({ transaction }) {
  return (
    <div className="flex justify-between p-4 text-base font-medium">
      <p>{transaction.text}</p>
      <p>{transaction.amount}</p>
    </div>
  );
}
function AddTransaction() {
  return (
    <div className="mt-4 ">
      <h2 className="text-xl font-bold">Add Transaction</h2>
      <div className="max-w-md h-px bg-gray-300"></div>
      <TransactionInput />
    </div>
  );
}

function TransactionInput() {
  const { addTransaction } = useContext(TransactionContext);

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim() || amount.trim() === "" || Number(amount) === 0) {
      return;
    }

    const newTransaction = {
      id: crypto.randomUUID(),
      text: text.trim(),
      amount: Number(amount),
    };

    addTransaction(newTransaction);

    setText("");
    setAmount("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="mt-4 text-lg font-semibold">Text</h3>

      <input
        type="text"
        value={text}
        placeholder="Enter text..."
        className="w-full p-3 shadow-sm outline-none"
        onChange={(e) => setText(e.target.value)}
      />

      <h3 className="mt-4 text-lg font-semibold">Amount</h3>

      <p className="text-sm text-gray-500">
        Negative = expense, positive = income
      </p>

      <input
        type="number"
        step="0.01"
        value={amount}
        placeholder="Enter amount"
        className="w-full p-3 shadow-sm outline-none"
        onChange={(e) => setAmount(e.target.value)}
      />

      <button type="submit" className="mt-4 w-full bg-blue-600 p-2 text-white">
        Add Transaction
      </button>
    </form>
  );
}
