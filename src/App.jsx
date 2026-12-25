import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SummaryCard from './components/SummaryCard';
import { useState } from 'react';

function App() {
  const username = "Galvin";
  //State Variables
  const [income, setIncome] = useState(3000);
  const [expenses, setExpenses] = useState(1200);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  
  function resetValues(){
    setIncome(3000);
    setExpenses(1200);
  }

  function addTransaction(){
    const value = Number(amount); //Number because type conversion
    if(!Number.isFinite(value) || value <= 0){ //valid finite number or value less than equal 0
      return;
    }

    if (type === "expense"){
      setExpenses(prev => prev + value);
    } else {
      setIncome(prev => prev + value);
    }

    setAmount("");
  }

  return (
    <div>
      <Navbar/>
      <Sidebar/>
      <h1>SpendWise</h1>
      <p>Welcome, {username}!</p>
      <p>Manage your expenses in one place.</p>
      <p>Remaining balance: ${income - expenses}</p> 

      <SummaryCard title = "Total Income" amount = {income} description="This month's earnings"/>
      <SummaryCard title = "Total Expenses" amount = {expenses} description="This month's spending"/>
      <SummaryCard title = "Remaining Balance" amount = {income - expenses} description="Available to spend"/>
      <br/>

      <h3>Add Transaction</h3>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="expenses">Expenses</option>
        <option value="income">Income</option>
      </select><br/>
      <h4>Amount (S$)</h4>
      <input type="number" placeholder="Enter Amount" value={amount} onChange={(e) => setAmount(e.target.value)}/>{/*retrieve the current input value*/}<br/>
      <h4>Description</h4>
      <input type="text" placeholder="e.g. Lunch at NTU"/><br/>
      <button onClick={addTransaction}>
        Add Transaction
      </button>

    </div>
  );
}

export default App;
