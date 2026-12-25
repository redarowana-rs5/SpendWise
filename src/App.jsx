import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SummaryCard from './components/SummaryCard';
import { useState } from 'react';

function App() {
  const username = "Galvin";
  const [income, setIncome] = useState(3000);
  const [expenses, setExpenses] = useState(1200);
  
  return (
    <div>
      <Navbar />
      <Sidebar/>
      <h1>SpendWise</h1>
      <p>Welcome, {username}!</p>
      <p>Manage your expenses in one place.</p>
      <p>Remaining balance: ${income - expenses}</p> 

      <SummaryCard title = "Total Income" amount = {income} description="This month's earnings"/>
      <SummaryCard title = "Total Expenses" amount = {expenses} description="This month's spending"/>
      <SummaryCard title = "Remaining Balance" amount = {income - expenses} description="Available to spend"/>
      
      <button onClick={() => setIncome(income+100)}>
        + $100 Income
      </button>
      <button onClick={() => setExpenses(expenses+50)}>
        + $50 Expense
      </button>
      <button onClick={() => {setIncome(3000); setExpenses(1200);}}>
        Reset
      </button>
    </div>
  );
}

export default App;
