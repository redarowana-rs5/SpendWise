function TransactionTable({transactions, onDelete}){

    if(transactions.length === 0){
        return(
            <div>
                <h3>Transaction History</h3>
                <p>No Transactions Yet</p>
            </div>
        );
    }

    return(
        <div>
            <h3>Transaction History</h3>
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
                {transactions.map(transaction=>(
                    <tr key = {transaction.id}>
                        <td>{transaction.type}</td>
                        <td>{transaction.amount.toFixed(2)}</td>
                        <td>{transaction.description}</td>
                        <td>
                            <button onClick={()=>onDelete(transaction.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
            
        </div>
    );
}
export default TransactionTable;