function App() {
  return (
    <div className="mx-auto max-w-md mt-4">
      <Header />
      <Balance />
      <IncomeExpense />
      <TransactionList />
      <AddTransaction />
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
  return (
    <div className="font-bold">
      <h2>Your Balance</h2>
      <h2 className="text-2xl">$2000.00</h2>
    </div>
  );
}
function IncomeExpense() {
  return (
    <div className="text-center flex justify-between py-4 px-16 shadow-sm">
      <div className="text-xl font-semibold">
        <h3>Income</h3>
        <h2 className="text-green-600">$500</h2>
      </div>
      <div className="h-8 w-px bg-gray-300"></div>
      <div className="text-xl font-semibold">
        <h3>Expense</h3>
        <h2 className="text-red-600">$200</h2>
      </div>
    </div>
  );
}
function TransactionList() {
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold">History</h2>
      <div className="max-w-md h-px bg-gray-300"></div>
      <Transaction />
    </div>
  );
}
function Transaction() {
  return (
    <div className="flex justify-between p-4 text-base font-medium">
      <p>cash</p>
      <p>+100</p>
    </div>
  );
}
function AddTransaction() {
  return (
    <div className="mt-4 ">
      <h2 className="text-xl font-bold">Add Transaction</h2>
      <div className="max-w-md h-px bg-gray-300"></div>
      <TransactionInput />
      <Button />
    </div>
  );
}
function TransactionInput() {
  return (
    <>
      <h3 className="mt-4 text-lg font-semibold">Text</h3>
      <input
        type="text"
        placeholder="Enter tex..."
        className="shadow-sm w-full p-3 outline-none"
      />
      <h3 className="mt-4 text-lg font-semibold">Amount</h3>
      <h3 className="text-lg font-semibold">
        (negative-expense,positive-income )
      </h3>
      <input
        type="number"
        placeholder="Enter amount"
        className="shadow-sm w-full p-3 outline-none"
      />
    </>
  );
}
function Button() {
  return (
    <button className="w-full bg-blue-600 text-white mt-4 p-2 cursor-pointer">
      Add Transaction
    </button>
  );
}
