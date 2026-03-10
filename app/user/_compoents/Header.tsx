"use client";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
    const { logout, user } = useAuth();

    return (
        <header
            className="sticky top-0 z-50 border-b"
            style={{
                background: "rgba(4,4,6,0.95)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderColor: "rgba(255,255,255,0.07)",
                fontFamily: "'Barlow Condensed', sans-serif",
            }}
        >
            <div className="flex h-14 items-center justify-between px-6">

                {/* Left: Logo */}
                <Link href="/admin" className="flex items-center gap-3 group">
                    <div
                        className="flex items-center justify-center w-8 h-8 rounded-sm font-black text-xs"
                        style={{
                            background: "linear-gradient(135deg, #ff9f57, #ffd657)",
                            color: "#040406",
                            letterSpacing: "0.05em",
                        }}
                    >
                        A
                    </div>
                    <span
                        className="font-bold tracking-widest uppercase text-sm hidden sm:block"
                        style={{ color: "rgba(240,240,242,0.7)", letterSpacing: "0.16em" }}
                    >
                        Admin Panel
                    </span>
                </Link>

                {/* Right: user + logout */}
                <div className="flex items-center gap-3">
                    <div
                        className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-sm"
                        style={{
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.08)",
                        }}
                    >
                        <div
                            className="w-5 h-5 rounded-sm flex items-center justify-center text-xs font-black"
                            style={{
                                background: "linear-gradient(135deg, #ff9f57, #ffd657)",
                                color: "#040406",
                            }}
                        >
                            {user?.email?.[0]?.toUpperCase() || "A"}
                        </div>
                        <span
                            className="text-xs font-semibold tracking-wide"
                            style={{ color: "rgba(240,240,242,0.5)" }}
                        >
                            {user?.email || "Admin"}
                        </span>
                    </div>

                    <button
                        onClick={logout}
                        className="px-3 h-8 text-xs font-black tracking-widest uppercase rounded-sm transition-all"
                        style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            letterSpacing: "0.12em",
                            background: "rgba(255,60,60,0.08)",
                            border: "1px solid rgba(255,60,60,0.15)",
                            color: "#ff6b6b",
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}