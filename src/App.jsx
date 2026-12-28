import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { useState } from 'react';
import { Routes, Route } from "react-router";
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';

function App() {
  const username = "USER";
  
  //State Variables
  const [transactions, setTransactions] = useState([]); //array
  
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
            <Route path="/budgets" element={<h1>Budgets Page</h1>}/>
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
