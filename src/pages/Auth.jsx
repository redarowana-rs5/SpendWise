import { useState } from "react";
import { supabase } from "../lib/supabase";

function Auth(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isRegistering, setIsRegistering] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleAuth(e){
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            if(isRegistering){
                const {data, error} = await supabase.auth.signUp({
                    email,
                    password
                });

                if (error) throw error;

                if (!data.session) {
                    setMessage("Check your email to confirm your account.");
                }
            } else {
                const {error} = await supabase.auth.signInWithPassword({
                    email,
                    password
                });
                if (error) throw error;
            }
        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-sm p-8 w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-2">
                    SpendWise
                </h1>
                <h2 className="text-gray-500 text-center mb-6">
                    {isRegistering ? "Create an account" : "Welcome back"}
                </h2>

                <form onSubmit={handleAuth} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="border border-gray-300 rounded-lg p-3 w-full"
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="border border-gray-300 rounded-lg p-3 w-full"
                        required
                    />

                    <button 
                        type="submit" 
                        disabled={loading} 
                        className="bg-emerald-600 text-white rounded-lg p-3 w-full hover:bg-emerald-700 disabled:opacity-50"
                    >
                        {loading ? "Please wait ..." : isRegistering ? "Register" : "Sign In"}
                    </button>
                </form>

                {message && (
                    <p className="text-center text-sm mt-4 text-gray-700">
                        {message}
                    </p>
                )}

                <button 
                    className="text-emerald-600 mt-4 w-full"
                    onClick={() => {
                        setIsRegistering(!isRegistering);
                        setMessage("");
                    }}
                >
                    {isRegistering
                        ? "Already have an account? Sign in"
                        : "Don't have an account? Register"
                    }
                </button>
            </div>
        </div>
    )
}
export default Auth;