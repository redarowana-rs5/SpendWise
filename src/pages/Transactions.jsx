import { useState } from "react";
import TransactionTable from "../components/TransactionTable";
import { getToday } from "../utils/date";
import { supabase } from "../lib/supabase";

function Transactions({ transactions, setTransactions}){
        
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("expense");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null); //null -> Add a new transaction
    const [category, setCategory] = useState("Food");
    const [date, setDate] = useState(getToday);
    const [saving, setSaving] = useState(false);

    function resetValues(){
        setAmount("");
        setDescription("");
        setType("expense");
        setEditingId(null);
        setCategory("Other");
        setDate(getToday());
    }

    async function addTransaction(){
        const value = Number(amount); //Number because type conversion

        if (!Number.isFinite(value) || value <= 0) { return;}
        if (description.trim()=== ""){ return;}
        if (!date){ return;}

        if(editingId !== null){
            setSaving(true);

            try{
                const{data, error} = await supabase
                    .from("transactions")
                    .update({ //update these column in database
                        description:description.trim(),
                        type,
                        category,
                        amount:value,
                        date
                    })
                    .eq("id", editingId) //updates this id
                    .select() //retrieve updated from supabase
                    .single()
                
                if (error) throw error;

                //update react state
                setTransactions(prev => 
                    prev.map(t =>
                        t.id === editingId ? data : t
                    )
                );
            } catch (error) {
                alert(error.message);
                return;   
            } finally {
                setSaving(false);
            }
            
        } else {
            setSaving(true);

            try{
                const {data, error} = await supabase
                    .from("transactions") //table
                    .insert({
                        description:description.trim(),
                        type,
                        amount: value,
                        category,
                        date
                    })
                    .select() //requests the newly inserted record
                    .single(); //return as single JS object
                
                if (error) throw error;

                setTransactions(prev => [data, ...prev]); //update react with the data (add one entry)
            } catch (error) {
                alert(error.message);
                return;
            } finally {
                setSaving(false);
            }
        }

        setEditingId(null);
        setAmount(""); //clear input box
        setDescription(""); //clear input box
    }

    async function deleteTransaction(id){
        if (saving) return;

        const confirmed = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if(!confirmed) return;

        try{
            const {error} = await supabase
                .from("transactions")
                .delete()
                .eq("id", id)
                .select("id")
                .single();

            if (error) throw error;

            setTransactions(prev => //Remove deleted transaction from react state
                prev.filter(transaction => transaction.id !== id)
            );

            if(editingId === id){
                cancelEdit();
            }
        } catch (error){
            alert(error.message);
        }
    }

    function editTransaction(transaction){
        setEditingId(transaction.id);
        setDescription(transaction.description);
        setAmount(transaction.amount);
        setType(transaction.type);
        setCategory(transaction.category || "Other");
        setDate(transaction.date || getToday());
    }

    function cancelEdit(){
        setEditingId(null);
        setAmount("");
        setDescription("");
        setType("expense");
        setCategory("Other");
        setDate(getToday());
    }


    return(
        <div>
            <h1 className="text-2xl font-bold">
                Transactions
            </h1>
            <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">
                {editingId !== null ? "Edit Transaction" : "Add Transaction"}
                </h3>
                
                <h4 className="text-base font-semibold mb-2 mt-3">
                    Type
                </h4>
                <select 
                className="border border-gray-300 rounded-lg p-3 w-full"
                value={type} 
                onChange={(e) => setType(e.target.value)}
                >
                <option value="expense">Expenses</option>
                <option value="income">Income</option>
                </select>

                <h4 className="text-base font-semibold mb-2 mt-3">
                    Category
                </h4>
                <select 
                    className="border border-gray-300 rounded-lg p-3 w-full"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                >
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Bills">Bills</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Salary">Salary</option>
                    <option value="Other">Other</option>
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

                <h4 className="text-base font-semibold mb-2 mt-3">
                    Transaction Date
                </h4>
                <input
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    className="border border-gray-300 rounded-lg p-3 w-full"
                />
                <div className="flex flex-row items-center gap-3 mt-4">
                    <button 
                        className="bg-emerald-600 text-white px-4 py-2 
                            mr-2 rounded-lg hover:bg-emerald-700"
                        onClick={addTransaction}
                        disabled={saving}
                    >
                        {saving
                            ? "Saving..."
                            : editingId !== null
                            ? "Save Changes"
                            : "Add Transaction"
                        }
                    </button>
                
                    {editingId !== null && (
                        <button 
                            className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300"
                            onClick={cancelEdit}
                        >
                            Cancel
                        </button>
                    )}
                    
                    <button
                        type="button"
                        className="ml-auto bg-slate-600 text-white px-4 py-2 rounded-lg
                                hover:bg-slate-700 cursor-pointer "
                        onClick={resetValues}
                    >
                        Reset
                    </button>
                </div>

                
            </div>
            
            <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
                <TransactionTable 
                    transactions={transactions}
                    onDelete={deleteTransaction}
                    onEdit={editTransaction}
                />

                
            </div>         
        </div>
    )
}
export default Transactions;