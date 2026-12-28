import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function IncomeExpenseCharts({ income, expense}){
    const data = [{
        name: "Total",
        income: income,
        expense: expense
    }];

    return(
        <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">
                Income vs Expenses
            </h3>

            <ResponsiveContainer width="100%" height={300} >
                <BarChart data={data} barGap={50}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name"/>
                    <YAxis/>
                    <Tooltip/>
                    <Legend/>
                    <Bar
                        radius={[6,6,0,0]}
                        barSize={100}
                        dataKey="income"
                        fill="#059669"
                        name="Income"
                    />
                    <Bar
                        radius={[6,6,0,0]}
                        barSize={100}
                        dataKey="expense"
                        fill="#ef4444"
                        name="Expenses"
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default IncomeExpenseCharts;