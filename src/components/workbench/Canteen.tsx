"use client";

import { useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";

const items = [
  { label: "Lunch + dinner", price: 144 },
  { label: "Masu", price: 75 },
  { label: "Omelette", price: 30 },
];
const start = [1, 0, 0];

export default function Canteen() {
  const [counts, setCounts] = useState(start);
  const total = items.reduce((sum, item, i) => sum + counts[i] * item.price, 0);
  function adjust(index: number, delta: number) {
    setCounts((prev) =>
      prev.map((n, i) =>
        i === index ? Math.min(9, Math.max(0, n + delta)) : n,
      ),
    );
  }
  return (
    <section className="receipt" aria-label="Canteen demo">
      <div className="line">
        <small>Sample bill / NPR</small>
        <button type="button" onClick={() => setCounts(start)}>
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      {items.map(({ label, price }, i) => (
        <div key={label} className="meal">
          <span>
            {label}
            <small>Rs. {price} each</small>
          </span>
          <button
            type="button"
            disabled={!counts[i]}
            aria-label={"Remove " + label}
            onClick={() => adjust(i, -1)}
          >
            <Minus size={16} />
          </button>
          <b>{counts[i]}</b>
          <button
            type="button"
            disabled={counts[i] === 9}
            aria-label={"Add " + label}
            onClick={() => adjust(i, 1)}
          >
            <Plus size={16} />
          </button>
        </div>
      ))}
      <div className="line total">
        <span>Total</span>
        <output aria-live="polite">Rs. {total}</output>
      </div>
    </section>
  );
}
