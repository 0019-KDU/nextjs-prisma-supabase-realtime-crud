"use client";

import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const ContentLayout = ({ children }: { children: React.ReactNode }) => {
    const [visible, setVisible] = React.useState(true);
    return (
         <div className="flex h-screen p-5 gap-5">
          <Sidebar visible={visible} />
          <div className="border border-neutral-700 w-full h-full rounded-lg bg-neutral-900 flex flex-col overflow-hidden">
            <Navbar visible={visible} setVisible={setVisible} />
            <main className="flex-1 overflow-auto p-4">
              {children}
            </main>
          </div>
        </div>
    );
}

export default ContentLayout;