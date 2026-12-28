import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { useState } from 'react';
import { Routes, Route } from "react-router";
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import { getToday } from './utils/date';


function App() {
  const username = "USER";
  
  //State Variables
  const [transactions, setTransactions] = useState([]); //array
  const [budget, setBudget] = useState(1500);
  const [selectedMonth, setSelectedMonth] = useState(
    () => getToday().slice(0,7)
  );
  const monthlyTransactions = transactions.filter(
    t => t.date?.startsWith(selectedMonth)
  );

  //Calculated values
  const income = monthlyTransactions
    .filter(t=> t.type === "income")
    .reduce((sum, t)=> sum + t.amount, 0);

  const expense = monthlyTransactions
    .filter(t=> t.type === "expense")
    .reduce((sum,t)=> sum+t.amount, 0);
  
  

  return (
    <div className="flex min-h-screen bg-gray-100"> 
      <Sidebar/>

      <div className="flex-1 min-w-0">
        <Navbar/>

        <main className="p-6">
          <div className='flex justify-end items-center gap-3 mb-6'>
            <label className='text-sm font-medium'>
                Reporting Month
            </label>
            <input
              type="month"
              value={selectedMonth}
              onChange={e => {
                if(e.target.value) {
                  setSelectedMonth(e.target.value);
                }
              }}
              className='border border-gray-300 bg-white rounded-lg p-2'
            />
          </div>
          <Routes>
            <Route 
              path="/" 
              element={
                <Dashboard
                  username={username}
                  income={income}
                  expense={expense}
                  transactions={monthlyTransactions}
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
