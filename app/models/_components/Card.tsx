"use client";
import { Model } from "@/lib/generated/prisma/client";
import { File } from "lucide-react";
import React, { useState } from "react";
import MenuDropdown from "./MenuDropdown";
import { Input } from "@/components/ui/input";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { update } from "@/actions/update-models";
import { toast } from "sonner";

interface CardProps {
    model: Model;
}

const Card = ({ model }: CardProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [input, setInput] = useState<string>(model.name);
    const queryClient= useQueryClient();

    const {mutateAsync: updateModelMutation} = useMutation({
        mutationFn: update,
        onSuccess:()=>{
            queryClient.invalidateQueries({
                queryKey: ["models"]
            });
            setIsEditing(false);
            toast.success("Model updated successfully!")
        },
        onError: (error) => {
            toast.error(error.message);
        }
    })

    const updateModel = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!input) return;
        await updateModelMutation({ id: model.id, name: input });
    };
    return (
        <div className="text-white flex items-center gap-3 border border-neutral-700 rounded-lg p-3 w-full cursor-pointer justify-between bg-neutral-800 hover:bg-neutral-700/50 transition-colors">
            <div className="flex items-center gap-3 min-w-0">
                <div className="border border-neutral-700 p-1.5 rounded-md text-neutral-400 bg-neutral-400/10 shrink-0">
                    <File size={18} />
                </div>
                <div className="min-w-0">
                    {isEditing ? (
                        <form onSubmit={updateModel}>
                            <Input type="text" name="name" className="h-6 text-sm selection:bg-white/15" value={input} onChange={e => setInput(e.target.value)}/>
                        </form>
                    ) : (
                        <div className="text-sm font-medium truncate">{model.name}</div>
                    )}
                    <div className="text-neutral-500 text-xs mt-0.5">
                        {model.updatedAt.toLocaleString()}
                    </div>
                </div>
            </div>
            <MenuDropdown modelId={model.id} setIsEditing={setIsEditing} />
        </div>
    );
};

export default Card;
