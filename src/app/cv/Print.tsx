"use client";
import { Printer } from "lucide-react";
export default function Print(){
  return <button className="pill" onClick={()=>window.print()}><Printer size={18}/> Print or save PDF</button>
}
