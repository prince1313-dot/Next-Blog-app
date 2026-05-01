"use client";
import axios from "axios";
import { useState } from "react";
import {useRouter} from "next/navigation";
import { toast } from "react-toastify";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async(e) => {
        e.preventDefault();

        const res = await axios.post("/api/auth/login",{
            email,
            password
        });

        if(res.data.success) {
            toast.success("Login Success");
            router.push("/admin");
        } else {
            toast.error(res.data.msg);
        }
    };

    return (
        <div className="flex h-screen justify-center items-center">
            <form onSubmit={handleLogin} className="border p-8 rounded-lg">
                <h2 className="text-2xl mb-4"> Admin Login</h2>
                <input 
                className="border p-2 w-full mb-4"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                />

                <input 
                type="password" 
                className="border p-2 w-full mb-4"
                placeholder="password"
                onChange={(e) => setPassword(e.target.value)}
                />

                <button className="bg-black text-white px-6 py-2 w-full"> login </button> 
            </form>
        </div>
    );
}
