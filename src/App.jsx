import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { useState } from 'react';
import { Routes, Route } from "react-router";
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';


function App() {
  const username = "USER";
  
  //State Variables
  const [transactions, setTransactions] = useState([]); //array
  const [budget, setBudget] = useState(1500);

  //Calculated values
  const income = transactions.filter(t=> t.type === "income").reduce((sum, t)=> sum + t.amount, 0)
  const expense = transactions.filter(t=> t.type === "expense").reduce((sum,t)=> sum+t.amount, 0)
  
  

  return (
    <div className="flex min-h-screen bg-gray-100"> 
      <Sidebar/>

      <div className="flex-1 min-w-0">
        <Navbar/>

        <main className="p-6">
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard
                  username={username}
                  income={income}
                  expense={expense}
                  transactions={transactions}
                />
              }
            />
            <Route 
              path="/transactions" 
              element={
                <Transactions
                  transactions={transactions}
                  setTransactions={setTransactions}
                />
              }
            />
            <Route 
              path="/budgets" 
              element={
                <Budgets
                  budget={budget}
                  setBudget={setBudget}
                  expense={expense}
                />    
              }
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
