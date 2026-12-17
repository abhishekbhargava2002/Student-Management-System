'use client';

import Link from "next/link";

export default function URL() {

    return (
        <div>
            <Link href="/login">Login</Link>
            <br />
            <Link href="/register">Register</Link>
            <br />
            <Link href="/profile">Profile</Link>
        </div>
    );
}