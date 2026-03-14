"use client";

import { Files, Heart, Trash } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import React from "react";

const SidebarItem = [
    { id: 1, item: "Model", path: "/model", icon: <Files size={20} /> },
    { id: 2, item: "Favourites", path: "/favourites", icon: <Heart size={20} /> },
    { id: 3, item: "Trash", path: "/trash", icon: <Trash size={20} /> },
];

interface SidebarProps {
    visible?: boolean;
}

const Sidebar = ({ visible = true }: SidebarProps) => {

    const pathname= usePathname();
    const router= useRouter();
    return (
        <div className={`text-white ${visible ? "w-[300px]" : "w-20"} space-y-5 transition-all duration-500`}>
            {visible && (
                <div>
                    <div className="text-4xl tracking-widest">CRUD</div>
                    <div className="text-xs text-neutral-400">
                        Prisma with Supabase Realtime
                    </div>
                </div>
            )}
            <div className="space-y-2">
                {SidebarItem.map(item=>{
                    const isActive = pathname === item.path;
                    return(
                        <div
                        onClick={()=>router.push(item.path)}
                         key={item.id} className={`p-2 rounded-md flex cursor-pointer ${
                            visible ? "flex-row text-sm items-center gap-3" : "flex-col text-xs items-center gap-1"
                        } ${isActive ? "bg-neutral-800" : "hover:bg-neutral-300/10"}`}>
                            {item.icon}
                            {item.item}
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default Sidebar;
