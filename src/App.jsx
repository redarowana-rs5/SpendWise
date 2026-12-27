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
    <div>
      <Navbar/>
      <Sidebar/>
      <h1>SpendWise</h1>
      <p>Welcome, {username}!</p>
      <p>Manage your expenses in one place.</p>
      <p>Remaining balance: ${income - expense}</p> 

      <SummaryCard title = "Total Income" amount = {income} description="This month's earnings"/>
      <SummaryCard title = "Total Expenses" amount = {expense} description="This month's spending"/>
      <SummaryCard title = "Remaining Balance" amount = {income - expense} description="Available to spend"/>
      <br/>

      <h3>
        {editingId !== null ? "Edit Transaction" : "Add Transaction"}
      </h3>

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="expense">Expenses</option>
        <option value="income">Income</option>
      </select><br/>
      
      <h4>Amount (S$)</h4>
      <input type="number" placeholder="Enter Amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>{/*retrieve the current input value*/}<br/>
      
      <h4>Description</h4>
      <input type="text" placeholder="e.g. Lunch at NTU" value={description} onChange={(e) => setDescription(e.target.value)}/><br/><br/>
      <button onClick={addTransaction}>
        {editingId !== null ? "Save Changes" : "Add Transaction"}
      </button>
      {editingId !== null && (
        <button onClick={cancelEdit}>Cancel</button>
      )}

      <TransactionTable 
        transactions={transactions}
        onDelete={deleteTransaction}
        onEdit={editTransaction}
      />

      <button onClick={resetValues}>Reset</button>


    </div>
  );
}

export default App;
