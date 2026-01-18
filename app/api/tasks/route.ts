import { NextRequest, NextResponse } from 'next/server';
import { getAllTask, insertUpdateTask } from "@/app/lib/TaskLib";

export async function GET(request :NextRequest){
    const tasks =  await getAllTask();
    return NextResponse.json(tasks);
}

export async function POST(request :NextRequest){
    const body = await request.json();
    console.log("from Route : ",body);
    const updatedtask = insertUpdateTask(body);
    return NextResponse.json(updatedtask);
}