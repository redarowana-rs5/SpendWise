import { useState } from "react";
import SummaryCard from "../components/SummaryCard";

function Budgets({ budget, setBudget, expense}){
    const [budgetInput, setBudgetInput] = useState(String(budget));

    const remaining = budget - expense;
    const percentage = (expense/budget)*100;

    function saveBudget(){
        const value = Number(budgetInput);
        if(!Number.isFinite(value) || value <= 0){
            return;
        }
        setBudget(value);
    }

    let progressColour;

    if(percentage >= 100) {
        progressColour = "bg-red-600";
    } else if (percentage >= 80) {
        progressColour = "bg-orange-500";
    } else {
        progressColour = "bg-emerald-600";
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
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg mt-3"
                >    
                    Save Budget
                </button>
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