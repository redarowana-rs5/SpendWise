import { useState } from "react";

function Budgets({ budget, setBudget, expense}){
    const [budgetInput, setBudgetInput] = useState(String(budget));

    const remaining = budget - expense;
    const percentage = (expense/budget)*100;

    return(
        <div>
            <h1 className="text-2xl font-bold">
                Budgets
            </h1>

            <p>Budget: ${budget.toFixed(2)}</p>
            <p>Expense: ${expense.toFixed(2)}</p>
            <p>Remaining: ${remaining.toFixed(2)}</p>
            <p>Budget used: {percentage.toFixed(2)}%</p>
        </div>
    );
}

export default Budgets;