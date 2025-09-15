// src/components/admin/Sidebar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Shield, ClipboardList, CalendarCheck, AlertTriangle } from 'lucide-react'; // <-- Import AlertTriangle
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/admin", label: "Dashboard", icon: Home },
  { href: "/admin/results", label: "Screening Results", icon: ClipboardList },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/admin/high-risk", label: "High-Risk Cases", icon: AlertTriangle }, // <-- Add this new link
];

// ... (The rest of the component is unchanged) ...
export function Sidebar() {
    const pathname = usePathname();
    return (
        <aside className="w-64 flex-shrink-0 bg-white border-r flex flex-col">
            <div className="h-16 flex items-center justify-center border-b">
                <Link href="/" className="text-xl font-bold text-gray-900">Calmly</Link>
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 rounded-md px-3 py-2 text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-900",
                                isActive && "bg-gray-100 text-gray-900 font-semibold"
                            )}
                        >
                            <link.icon className="h-5 w-5" />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t">
                <p className="flex items-center gap-2 text-sm text-green-700 font-medium"><Shield className="h-5 w-5"/> Admin Access</p>
            </div>
        </aside>
    );
}