import { useState } from "react";

function TransactionTable({transactions, onDelete, onEdit}){

    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");


    if(transactions.length === 0){
        return(
            <div>
                <h3 className="text-base font-semibold my-4">Transaction History</h3>
                <p>No Transactions Yet</p>
            </div>
        );
    }

    const filteredTransactions = transactions
        .filter(t=> 
            t.description.toLowerCase().includes(search.toLowerCase())
        )
        .filter(t=>
            filterType==="all" || t.type ===filterType
        );
    

    return(
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
            <h3 className="text-base font-semibold my-4">
                Transaction History
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
                <input 
                    className="border border-gray-300 rounded-lg p-2 flex-1"
                    type = "text"
                    placeholder = "Search Transactions"
                    value={search}
                    onChange={e=> setSearch(e.target.value)}
                />
                <select 
                    className="border border-gray-300 rounded-lg p-2"
                    value={filterType} 
                    onChange={e=>setFilterType(e.target.value)}
                >
                    <option value="all">All transactions</option>
                    <option value="income">Income</option>
                    <option value="expense">Expenses</option>
                </select>
            </div>
            <div className="overflow-x-auto"> 
                <table className="w-full text-sm text-left whitespace-nowrap">
                    <thead className="bg-gray-50 text-gray-500">
                    <tr>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Type</th>
                        <th className="px-4 py-3 font-medium">Category</th>
                        <th className="px-4 py-3 font-medium">Amount</th>
                        <th className="px-4 py-3 font-medium">Description</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                    </tr>
                    </thead>

                    <tbody> 
                        {filteredTransactions.length === 0 ? ( //Condition ? ValueifTrue : ValueifFalse
                            <tr>
                                <td className="px-4 py-3" colSpan={6}>
                                    No matching transactions found
                                </td>
                            </tr>        
                            ) : ( 
                                filteredTransactions.map(transaction=>(
                                    <tr
                                        className="border-b border-gray-100 hover:bg-gray-50" 
                                        key = {transaction.id}
                                    >
                                        <td className="px-4 py-3">
                                            {transaction.date || "-"}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={
                                                transaction.type ==="income"
                                                    ? "px-2 py-1 rounded-full bg-green-100 text-green-700"
                                                    : "px-2 py-1 rounded-full bg-red-100 text-red-700"
                                            }>
                                                {transaction.type}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            {transaction.category || "Other"}
                                        </td>
                                        <td className={
                                            transaction.type === "income"
                                                ? "px-4 py-3 text-green-600 font-semibold"
                                                : "px-4 py-3 text-red-600 font-semibold"
                                        }
                                        >
                                            {transaction.type === "income" ? "+ " : "- "}
                                            ${transaction.amount.toFixed(2)}
                                        </td>
                                        <td className="px-4 py-3 max-w-48 truncate" title={transaction.description}>
                                            {transaction.description}
                                        </td>
                                        <td className="px-4 py-3">
                                            <button 
                                                className="text-blue-400 hover:text-blue-800 mr-3"
                                                onClick={()=>onEdit(transaction)}
                                            >
                                                Edit
                                            </button>
                                            <button 
                                                className="text-red-400 hover:text-red-800"
                                                onClick={()=>onDelete(transaction.id)}
                                            >
                                                Delete
                                            </button>                    
                                        </td>
                                    </tr>
                                ))
                            )
                        }
                    
                    </tbody>
                </table>
            </div>
        </div>
    );
}
export default TransactionTable;