'use client'

import { FaHome } from "react-icons/fa";
import { MdOutlineReportProblem } from "react-icons/md";
import { MdGroups } from "react-icons/md";
import { TbMessageReport } from "react-icons/tb";
import { IoSettingsOutline } from "react-icons/io5";
import { FiLogOut } from "react-icons/fi";
import { NavItem } from "@/lib/types";
import React from "react";
import Link from 'next/link';
import { usePathname } from "next/navigation";
import { Footer } from "@/components/footer";

// top sidenav items
const top_sidenav_items: NavItem[] = [
    { label: "Home", href: "/", Logo: FaHome },
    { label: "Incidents", href: "/incidents", Logo: MdOutlineReportProblem },
    { label: "Team", href: "/team", Logo: MdGroups },
    { label: "Reporting", href: "/reporting", Logo: TbMessageReport },
];

// bottom sidenav items
const bottom_sidenav_items: NavItem[] = [
    { label: "Account Settings", href: "/settings", Logo: IoSettingsOutline },
    { label: "Logout", href: "/logout", Logo: FiLogOut },
];

export function SideNav({ children }: { children: React.ReactNode }) {

    const pathname = usePathname();

    return (
        <div className="flex h-screen w-full overflow-hidden">
            <div className="flex items-center w-3/12 h-screen p-4">
                <div className="flex flex-col items-center justify-between bg-black h-full p-6 w-full rounded-2xl">
                    <div className="flex flex-col items-center justify-start space-y-2 w-full">

                        {/* logo */}
                        <h1 className="text-white text-2xl font-extrabold py-2 px-2 self-start">SemaFacts</h1>

                        {/* top header items */}
                        {top_sidenav_items.map(({ label, href, Logo }) => {
                            const isActive = pathname === href;

                            return (<Link href={href} className={`flex items-center ${isActive ? `bg-white text-black` : `bg-neutral-600 text-white`}  rounded-3xl px-6 py-3 w-full`} key={href}>
                                <Logo size={20} className={`${isActive ? `text-black` : `text-white`}  mr-2`} /> {label}
                            </Link>);
                        })}
                    </div>
                    <div className="flex flex-col items-start justify-start space-y-2 w-full">

                        {/* bottom sidenav items */}
                        {bottom_sidenav_items.map(({ label, href, Logo }) => (
                            <Link href={href} className="flex items-center text-white w-full px-4 py-2" key={href}>
                                <Logo size={20} className="text-white mr-2" /> {label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex-1 w-full overflow-y-auto">
                {children}
                <Footer />
            </div>
        </div>
    );
}