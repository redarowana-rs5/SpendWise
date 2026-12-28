function SummaryCard({title, amount, description}){
    return(
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-sm font-medium text-gray-500">
                {title}
            </h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">
                ${amount.toFixed(2)}
            </p>
            <p className="text-sm text-gray-400 mt-2">
                {description}
            </p>
        </div>
    );
}
export default SummaryCard;

/* This format uses properties, above one is object destructuring.
function SummaryCard(props){
    return(
        <div>
            <h3>{props.title}</h3>
            <p>${props.amount}</p>
        </div>
    );
}
*/