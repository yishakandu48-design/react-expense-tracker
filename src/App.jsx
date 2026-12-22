function App() {
  return (
    <div className="mx-auto max-w-md mt-32">
      <Header />
      <Balance />
      <IncomeExpense />
      <TransactionList />
      {/*   <NewTransaction /> */}
    </div>
  );
}

export default App;
function Header() {
  return (
    <div className="text-center">
      <h1>Expense Tracker</h1>
    </div>
  );
}
function Balance() {
  return (
    <div>
      <h2>Your Balance</h2>
      <h1>$2000.00</h1>
    </div>
  );
}
function IncomeExpense() {
  return (
    <div className="text-center flex gap-16 py-4 px-8 shadow-sm">
      <div>
        <h3>Income</h3>
        <h2 className="text-blue-600">$500</h2>
      </div>
      <div className="h-8 w-px bg-gray-300"></div>
      <div>
        <h3>Expense</h3>
        <h2 className="text-red-600">$200</h2>
      </div>
    </div>
  );
}
function TransactionList() {
  return (
    <>
      <h2>History</h2>;
    </>
  );
}
