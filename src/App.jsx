import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SummaryCard from './components/SummaryCard';
import { useState } from 'react';
import TransactionTable from './components/TransactionTable';

function App() {
  const username = "Galvin";
  
  //State Variables
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [description, setDescription] = useState("");
  const [transactions, setTransactions] = useState([]); //array
  const [editingId, setEditingId] = useState(null); //null -> Add a new transaction
  
  //Calculated values
  const income = transactions.filter(t=> t.type === "income").reduce((sum, t)=> sum + t.amount, 0)
  const expense = transactions.filter(t=> t.type === "expense").reduce((sum,t)=> sum+t.amount, 0)
  
  function resetValues(){
    setAmount("");
    setDescription("");
    setType("expense");
    setTransactions([]);
    setEditingId(null);
  }

  function addTransaction(){
    const value = Number(amount); //Number because type conversion

    if (!Number.isFinite(value) || value <= 0) { return;}
    if (description.trim()=== ""){ return;}

    if(editingId !== null){
      setTransactions(prev =>
        prev.map(t=>
          t.id === editingId
            ? {...t, description, type, amount: value}
            : t
        )
      );
    } else {
      const newTransaction = {
        id: crypto.randomUUID(), description, type, amount:value
      };
      setTransactions(prev => [...prev, newTransaction]);
    }

    setEditingId(null);
    setAmount(""); //clear input box
    setDescription(""); //clear input box
  }

  function deleteTransaction(id){
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
    if(editingId === id){ 
      cancelEdit();
    }
  }

  function editTransaction(transaction){
    setEditingId(transaction.id);
    setDescription(transaction.description);
    setAmount(transaction.amount);
    setType(transaction.type);
  }

  function cancelEdit(){
    setEditingId(null);
    setAmount("");
    setDescription("");
    setType("expense");
  }

  return (
    <div className="flex min-h-screen bg-gray-100"> 
      <Sidebar/>

      <div className="flex-1 min-w-0">
        <Navbar/>

        <main className="p-6">
          <h1 className="text-2xl font-bold">
            Dashboard
          </h1>
          <p className="text-gray-500 mb-6">
            Welcome, {username}!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SummaryCard title = "Total Income" amount = {income} description="This month's earnings"/>
            <SummaryCard title = "Total Expenses" amount = {expense} description="This month's spending"/>
            <SummaryCard title = "Remaining Balance" amount = {income - expense} description="Available to spend"/>
          </div>

          <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">
              {editingId !== null ? "Edit Transaction" : "Add Transaction"}
            </h3>

            <select 
              className="border border-gray-300 rounded-lg p-3 w-full"
              value={type} 
              onChange={(e) => setType(e.target.value)}
            >
              <option value="expense">Expenses</option>
              <option value="income">Income</option>
            </select>
            
            <h4 className="text-base font-semibold mb-2">
              Amount (S$)
            </h4>

            <input /*retrieve the current input value*/
              className="border border-gray-300 rounded-lg p-3 w-full"
              type="number" 
              placeholder="Enter Amount" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)}
            />
            
            <h4 className="text-base font-semibold mb-2">
              Description
            </h4>

            <input 
              className="border border-gray-300 rounded-lg p-3 w-full"
              type="text" 
              placeholder="e.g. Lunch at NTU" 
              value={description} 
              onChange={(e) => setDescription(e.target.value)}
            />
          
            <button 
              className="bg-emerald-600 text-white px-4 py-2 mt-2 rounded-lg hover:bg-emerald-700"
              onClick={addTransaction}
            >
              {editingId !== null ? "Save Changes" : "Add Transaction"}
            </button>
          
            {editingId !== null && (
              <button onClick={cancelEdit}>Cancel</button>
            )}
          </div>
          
          <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
            <TransactionTable 
              transactions={transactions}
              onDelete={deleteTransaction}
              onEdit={editTransaction}
            />

            <button 
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg"
              onClick={resetValues}
            >
              Reset
            </button>
          </div>         
        </main>
      </div>


    </div>
  );
}

export default App;
