function SummaryCard({title, amount, description}){
    return(
        <div>
            <h3>{title}</h3>
            <p>${amount.toFixed(2)}</p>
            <p>{description}</p>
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