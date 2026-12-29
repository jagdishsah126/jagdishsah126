"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button className="pill no-print" onClick={() => window.print()}>
      <Printer size={17} /> Print or save PDF
    </button>
  );
}
