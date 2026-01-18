import mongoose from "mongoose";

export async function getConection(){
    if(mongoose.connection.readyState >= 1) return;
    await mongoose.connect(process.env.DB_URL!);
}