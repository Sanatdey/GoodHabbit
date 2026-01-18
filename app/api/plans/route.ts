import { NextRequest, NextResponse } from 'next/server';
import { getAllPlan, insertUpdatePlan } from "@/app/lib/PlanLib";
import { PlanT } from '@/app/Types/UiComponents';

export async function GET(request :NextRequest){
    const plans : PlanT[]=  await getAllPlan();
    return NextResponse.json(plans);
}

export async function POST(request :NextRequest){
    const body = await request.json();
    console.log("from Route : ",body);
    const updatedPlan = insertUpdatePlan(body);
    console.log("from Route : ",body);
    return NextResponse.json({status:200, message:"Plan created successfully"});
}