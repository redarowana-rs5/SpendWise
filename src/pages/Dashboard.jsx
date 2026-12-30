import SummaryCard from "../components/SummaryCard";
import IncomeExpenseCharts from "../components/IncomeExpenseCharts";
import ExpensePieChart from "../components/ExpensePieChart";

function Dashboard({ username, income, expense, transactions }) {
    return(
        <div>
            <h1 className="text-2xl font-bold">
                Dashboard
            </h1>
            <p className="text-gray-500 mb-6" >
                Welcome, {username}!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SummaryCard 
                    title="Total Income"
                    amount={income}
                    description="This month's earnings"
                />
                <SummaryCard 
                    title="Total Expenses"
                    amount={expense}
                    description="This month's spending"
                />
                <SummaryCard
                    title="Rmaining Balance"
                    amount={income - expense}
                    description="Available to spend"
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                <IncomeExpenseCharts
                    income={income}
                    expense={expense}
                />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                <ExpensePieChart
                    transactions={transactions}
                />
            </div>
        </div>
    )
}
export default Dashboard;