import { createContext, useState } from "react";

const TransactionContext = createContext(null);

function TransactionProvider({ children }) {
  const [transactions, setTransactions] = useState([]);

  function addTransaction(newTransaction) {
    setTransactions((prev) => [...prev, newTransaction]);
  }

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
}

export { TransactionContext, TransactionProvider };
