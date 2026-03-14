"use client";
import { Model } from "@/lib/generated/prisma/client";
import React from "react";
import Card from "./Card";

interface ModelListProps {
    models: Model[];
    searchQuery: string;
}

const ModelList=({models, searchQuery}:ModelListProps) => {
    const filtered = models?.filter((model) =>
        model.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered?.map((model: Model)=>(
                <Card key={model.id} model={model} />
        ))}
    </div>
}

export default ModelList;