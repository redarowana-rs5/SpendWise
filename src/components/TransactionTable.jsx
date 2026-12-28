import { useState } from "react";

function TransactionTable({transactions, onDelete, onEdit}){

    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");


    if(transactions.length === 0){
        return(
            <div>
                <h3>Transaction History</h3>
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
        <div>
            <h3 className="text-base font-semibold my-4">
                Transaction History
            </h3>
            <input 
                type = "text"
                placeholder = "Search Transactions"
                value={search}
                onChange={e=> setSearch(e.target.value)}
            />
            <select value={filterType} onChange={e=>setFilterType(e.target.value)}>
                <option value="all">All transactions</option>
                <option value="income">Income</option>
                <option value="expense">Expenses</option>
            </select>
            <table>
                <thead>
                <tr>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Description</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody> 
                    {filteredTransactions.length === 0 ? ( //Condition ? ValueifTrue : ValueifFalse
                        <tr>
                            <td colSpan={4}>No matching transactions found</td>
                        </tr>        
                        ) : ( 
                            filteredTransactions.map(transaction=>(
                                <tr key = {transaction.id}>
                                    <td>{transaction.type}</td>
                                    <td>{transaction.amount.toFixed(2)}</td>
                                    <td>{transaction.description}</td>
                                    <td>
                                        <button onClick={()=>onEdit(transaction)}>
                                            Edit
                                        </button>
                                        <button onClick={()=>onDelete(transaction.id)}>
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
    );
}
export default TransactionTable;