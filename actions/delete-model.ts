"use server";

import db from "@/lib/db"

export const deleteModel=async (id: number)=>{
    await db.model.delete({
        where:{
            id,
        }
    })
}