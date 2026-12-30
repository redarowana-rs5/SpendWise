import { supabase } from "../lib/supabase";

function Navbar(){

    async function handLogout() {
        const { error } = await supabase.auth.signOut({
            scope : "local"
        });
        if (error) {
            alert(error.message);
        }
    }

    return(
        <header className="bg-white border-b border-gray-200 p-4 flex justify-between items-center">
            <h2 className="text-lg font-semibold">
                Personal Finance
            </h2>
            <div className="bg-slate-900 text-white rounded-full w-10 h-10 flex items-center justify-center">
                G
            </div>            
            <button 
                onClick={handLogout}
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
                Logout
            </button>
        </header>
    );
}
export default Navbar;