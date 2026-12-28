function Sidebar(){
    return(

        <aside className="hidden md:block w-56 shrink-0 bg-slate-900 text-white p-6">
            <h2 className="text-xl font-bold mb-8">
                SpendWise
            </h2>

            <nav>
                <ul className="space-y-2"> 
                    <li className="rounded-lg bg-slate-800 p-3">
                        <a href="">Dashboard</a>
                    </li>
                    <li className="rounded-lg p-3 hover:bg-slate-800 cursor-pointer">
                        <a href="">Transactions</a>
                    </li>
                    <li className="rounded-lg p-3 hover:bg-slate-800 cursor-pointer">
                        <a href="">Budgets</a>
                    </li>
                </ul>
            </nav>

        </aside>

        
    );
}
export default Sidebar;