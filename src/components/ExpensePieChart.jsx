import {
    PieChart,
    Pie,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

function ExpensePieChart({transactions = [] }) {

    const groupedExpenses = transactions
        .filter(t => t.type === "expense")
        .reduce((acc, t) =>{
            const category = t.category || "Other";
            acc[category] = (acc[category] || 0) + t.amount;

            return acc;
        }, {}); //initialise with empty object []
        
    const colours = [
        "#059669",
        "#3b82f6",
        "#f59e0b",
        "#ef4444",
        "#8b5cf6",
        "#64748b"
    ];  

    const data = Object.entries(groupedExpenses).map(
        ([name, value], index) => ({
            name: name,
            value: value,
            fill: colours[index % colours.length]
        })
    );
    

    return(
        <div className="bg-white rounded-xl p-6 mt-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">
                Spending Breakdown
            </h3>

            {data.length === 0 ?(
                <p className="text-gray-500">
                    No expenses recorded yet.
                </p>
            ) : (
                <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey={"value"}
                            nameKey={"name"}
                            outerRadius={100}
                            label
                        />
                        <Tooltip />
                        <Legend />
                    </PieChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
export default ExpensePieChart