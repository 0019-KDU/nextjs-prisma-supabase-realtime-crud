"use server";

import db from "@/lib/db"

export const update = async({id, name}: {id:number, name:string})=>{
    await db.model.update({
        where:{
            id,
        },
        data:{
            name,
        }
    })
}