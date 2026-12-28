import { NavLink } from "react-router";

function Sidebar(){
    return(

        <aside className="hidden md:block w-56 shrink-0 bg-slate-900 text-white p-6">
            <h2 className="text-xl font-bold mb-8">
                SpendWise
            </h2>

            <nav>
                <ul className="space-y-2"> 
                    <li>
                        <NavLink 
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "block rounded-lg bg-slate-800 p-3"
                                    : "block rounded-lg p-3 hover:bg-slate-800"
                        }>
                            Dashboard
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/transactions"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "block rounded-lg bg-slate-800 p-3"
                                    : "block rounded-lg p-3 hover:bg-slate-800"
                        }>
                            Transactions
                        </NavLink>
                    </li>
                    <li>
                        <NavLink 
                            to="/budgets"
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "block rounded-lg bg-slate-800 p-3"
                                    : "block rounded-lg p-3 hover:bg-slate-800"
                        }>
                            Budgets
                        </NavLink>
                    </li>
                </ul>
            </nav>

        </aside>

        
    );
}
export default Sidebar;