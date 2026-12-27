import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SummaryCard from './components/SummaryCard';
import { useState } from 'react';
import TransactionTable from './components/TransactionTable';

function App() {
  const username = "Galvin";
  //State Variables
  const [income, setIncome] = useState(3000);
  const [expense, setExpense] = useState(1200);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [description, setDescription] = useState("");
  const [transactions, setTransactions] = useState([]); //array
  
  function resetValues(){
    setIncome(3000);
    setExpense(1200);
    setAmount("");
    setDescription("");
    setType("expense");
    setTransactions([]);
  }

  function addTransaction(){
    const value = Number(amount); //Number because type conversion
    if(!Number.isFinite(value) || value <= 0){ //valid finite number or value less than equal 0
      return;
    }
    if(description.trim() === ""){ //return if no description.
      return;
    }

    if (type === "expense"){
      setExpense(prev => prev + value);
    } else {
      setIncome(prev => prev + value);
    }

    const newTransaction = {
      id: crypto.randomUUID(),  //unique identifier ID
      description: description, //transaction name
      type: type,               //income or expense
      amount: value             //transaction amount
    };

    setTransactions(prev => [...prev, newTransaction]); // append object to array
    setAmount(""); //clear input box
    setDescription(""); //clear input box
  }

  function deleteTransaction(id){
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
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

      <h3>Add Transaction</h3>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="expense">Expenses</option>
        <option value="income">Income</option>
      </select><br/>
      <h4>Amount (S$)</h4>
      <input type="number" placeholder="Enter Amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>{/*retrieve the current input value*/}<br/>
      <h4>Description</h4>
      <input type="text" placeholder="e.g. Lunch at NTU" value={description} onChange={(e) => setDescription(e.target.value)}/><br/><br/>
      <button onClick={addTransaction}>
        Add Transaction
      </button>

      <TransactionTable 
        transactions={transactions}
        onDelete={deleteTransaction}
      />

      <button onclick={resetValues}>Reset</button>


    </div>
  );
}

export default App;
