import './App.css'
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { useState, useEffect } from 'react';
import { Routes, Route } from "react-router";
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import { getToday } from './utils/date';
import Auth from './pages/Auth';
import { supabase } from './lib/supabase';

function SpendWise({ session }) {
  const username = session.user.email?.split("@")[0] || "User";
  
  //State Variables
  const [transactions, setTransactions] = useState([]); 
  const [loadingTransactions, setLoadingTransactions] = useState(true);
  const [transactionError, setTransactionError] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(
    () => getToday().slice(0,7)
  );
  useEffect(() => {
    let ignore = false;

    async function fetchTransactions(){
      try{
        const {data, error} = await supabase
          .from("transactions")
          .select("*") //receive all columns
          .eq("user_id", session.user.id) //filter transactions belonging to that user.id
          .order("date", {ascending: false}) //Newest first
          .order("created_at", {ascending: true});

        if (error) throw error;

        if(!ignore){
          setTransactions(data);
        }
      } catch (error) {
        if (!ignore) {
          setTransactionError(error.message);
        }
      } finally {
        if (!ignore){
          setLoadingTransactions(false);
        }
      }
    }

    fetchTransactions();

    return () => {ignore = true;};
  }, [session.user.id]); 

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

  if(loadingTransactions){
    return (
      <div className='flex min-h-screen items-center justify-center'>
        <p className='text-gray-500'>
          Loading transactions...
        </p>
      </div>
    )
  }

  if(transactionError){
    return(
      <div className='flex min-h-screen flex-col items-center justify-center'>
        <p className='text-red-500'>
          {transactionError}
        </p>
        <button 
          onClick={() => window.location.reload()}
          className='mt-4 bg-emerald-600 text-white px-4 py-2 rounded-lg'
        >
          Retry
        </button>
      </div>
    )
  }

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
                  key = {selectedMonth}
                  selectedMonth={selectedMonth}
                  userId={session.user.id}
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

function App(){
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange( //listens for authentication event from supabase
      (_event, session) => {
        setSession(session);
        setLoading(false);
      }
    );

    return () => {
      data.subscription.unsubscribe();
    };
  },[]);

  if (loading) {
    return <p>Loading ...</p>;
  }

  if (!session) {
    return <Auth />;
  }

  return <SpendWise key={session.user.id} session={session}/>;
}

export default App;
