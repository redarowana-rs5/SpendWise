import { useState, useEffect } from "react";
import SummaryCard from "../components/SummaryCard";
import { supabase } from "../lib/supabase";

function Budgets({ selectedMonth, userId, expense }) {
    
    const [budget, setBudget] = useState(1500);
    const [budgetInput, setBudgetInput] = useState("1500");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [loadError, setLoadError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    
    useEffect(() => {
        let ignore = false;
        
        async function fetchBudget(){
            try{
                const {data,error} = await supabase
                .from("budgets")
                .select("amount")
                .eq("user_id", userId)
                .eq("month", selectedMonth)
                .maybeSingle();
                //.select() -> zero or more
                //.single() -> exactly one
                //.maybeSingle() -? Zero or one

                if (error) throw error;

                if(!ignore) {
                    const savedBudget = Number(data?.amount ?? 1500);
                    // ?. if data exist
                    // ?? fallback value if result is null
                    setBudget(savedBudget);
                    setBudgetInput(String(savedBudget));
                }
            } catch (error) {
                if(!ignore) {
                    setLoadError(error.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }
        
        fetchBudget();

        return() => {
            ignore = true;
        };
    }, [selectedMonth, userId]); 
    
    const remaining = budget - expense;
    const percentage = (expense/budget)*100;

    let progressColour;

    if(percentage >= 100) {
        progressColour = "bg-red-600";
    } else if (percentage >= 80) {
        progressColour = "bg-orange-500";
    } else {
        progressColour = "bg-emerald-600";
    }

    if(loading){
        return (
            <p className="text-gray-500">
                Loading budget...
            </p>
        );
    }

    if(loadError){
        return(
            <p className="text-red-500">
                {loadError}
            </p>
        );
    }

    async function saveBudget(){
        const value = Number(budgetInput);
        
        if(!Number.isFinite(value) || value <= 0){
            alert("Please enter a valid budget.")
            return;
        }

        setSaving(true);

        try{
            const{data,error} = await supabase
            .from("budgets")
            .upsert({
                user_id:userId,
                month:selectedMonth,
                amount:value
            },{
                onConflict:"user_id,month"
            })
            .select("amount")
            .single();
            
            if(error) throw error;

            setBudget(Number(data.amount));
            setBudgetInput(String(data.amount));

            const formattedAmount = Number(data.amount).toLocaleString("en-SG", {
                minimumFractionDigits:2,
                maximumFractionDigits:2
            });
            setSuccessMessage(`Budget of S$${formattedAmount} saved successfully!`);
            setTimeout(() => {
                setSuccessMessage("");
            },3000); //3 seconds

        } catch (error) {
            alert(error.message);
        } finally {
            setSaving(false);
        }
    }

    return(
        <div>
            <h1 className="text-2xl font-bold">
                Budgets
            </h1>
            <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">
                    Set Budget
                </h3>
                <input 
                    type="number"
                    value={budgetInput}
                    onChange={e => setBudgetInput(e.target.value)}
                    placeholder="Enter Budget"
                    className="border border-gray-300 rounded-lg p-3 w-full"
                />
                <button 
                    onClick={saveBudget}
                    disabled={saving}
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg mt-3 hover:bg-emerald-700 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                >    
                    {saving ? "Saving..." : "Save Budget"}
                </button>
                {successMessage && (
                    <p className="text-emerald-600 text-sm font-medium mt-3">
                        {successMessage}
                    </p>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <SummaryCard
                    title = "Total Budget"
                    amount={budget}
                    description="Your spending limit"
                />
                <SummaryCard
                    title = "Total spent"
                    amount={expense}
                    description="Recorded expenses"
                />
                <SummaryCard
                    title = "Remaining Budget"
                    amount={remaining}
                    description="Available budget"
                />
            </div>
            <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
                <h3 className="text-lg font-semibold mb-4">
                    Budget Usage
                </h3>
                <p className="mb-2">
                    {percentage.toFixed(1)}% used
                </p>
                <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                        className={"rounded-full h-4 " + progressColour}
                        style={{width: Math.min(percentage, 100) + "%"}}
                    />
                </div>
            </div>
        </div>
    );
}

export default Budgets;