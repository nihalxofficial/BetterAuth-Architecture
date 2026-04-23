"use client"

import { signOut, useSession } from "@/app/lib/auth-client";
import {  Button } from "@heroui/react";
import Link from "next/link";

const Navbar = () => {
    const {data, isPending} = useSession()
    // if(isPending){
    //     return <p>Loading....</p>
    // }

    const user = data?.user
    console.log(user);
    
    

    return (
        <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
            <header className="flex h-16 items-center justify-between px-6">
                <div className="flex items-center gap-3">
                    <p className="font-bold">Hero</p>
                </div>
                <ul className="flex items-center gap-4">
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="#">Products</Link></li>
                </ul>
                {
                    user? <>
                    <h2>Hello, {user.name} <Button onClick={()=>signOut()}> Sign Out</Button></h2>
                    </>
                    : <Button><Link href="/auth/signin">Sign In</Link></Button>
                }
            </header>
        </nav>
    );
};

export default Navbar;