"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import CreateModelDialog from "@/components/createModelDialog";

interface NavbarProps {
    searchQuery: string;
    setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const Navbar = ({ searchQuery, setSearchQuery }: NavbarProps) => {
    return (
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-700">
            <div className="text-white text-2xl font-semibold shrink-0">Models</div>
            <div className="flex items-center gap-3 flex-1 justify-end">
                <div className="border border-neutral-700 rounded-md flex items-center gap-2 px-3 py-1.5 max-w-xs w-full bg-neutral-800/50">
                    <Search color="gray" size={16} />
                    <Input
                        type="text"
                        className="border-none bg-transparent text-white text-sm placeholder:text-neutral-500 p-0 h-auto focus-visible:ring-0 w-full"
                        placeholder="Search model..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <CreateModelDialog />
            </div>
        </div>
    );
};

export default Navbar;