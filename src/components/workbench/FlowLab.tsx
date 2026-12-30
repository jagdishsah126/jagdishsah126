"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const trades = [
  { from: 0, to: 1, quantity: 120 },
  { from: 1, to: 2, quantity: 90 },
  { from: 2, to: 0, quantity: 60 },
];
const brokers = ["A", "B", "C"];

export default function FlowLab() {
  const [count, show] = useState(1);
  const net = brokers.map(() => 0);
  for (const { from, to, quantity } of trades.slice(0, count)) {
    net[from] -= quantity;
    net[to] += quantity;
  }
  const scale = Math.max(...trades.map((t) => t.quantity));
  return (
    <section className="flowLab" aria-labelledby="lab-title">
      <div>
        <small>Interactive example / fictional trades</small>
        <h2 id="lab-title">Follow the shares.</h2>
        <p>
          These trades are all for one stock. Select a row to see the running
          total for each broker.
        </p>
        <div role="group" aria-label="Trades included">
          {trades.map(({ from, to, quantity }, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={count === i + 1}
              onClick={() => show(i + 1)}
              aria-label={
                "Through trade " +
                (i + 1) +
                ": " +
                quantity +
                " shares from " +
                brokers[from] +
                " to " +
                brokers[to]
              }
            >
              <span>0{i + 1}</span>
              {brokers[from]}
              <ArrowRight size={16} />
              {brokers[to]}
              <b>{quantity} shares</b>
            </button>
          ))}
        </div>
      </div>
      <div className="flowPlot" aria-live="polite" aria-atomic="true">
        <small>
          Net shares after {count} {count === 1 ? "trade" : "trades"}
        </small>
        <div className="axis">
          <span>Sold</span>
          <span>Bought</span>
        </div>
        {net.map((value, i) => (
          <div className="flowRow" key={i}>
            <strong>{brokers[i]}</strong>
            <div aria-hidden="true">
              <i
                style={{
                  left: 50 + (Math.min(0, value) / scale) * 50 + "%",
                  width: (Math.abs(value) / scale) * 50 + "%",
                }}
                data-positive={value > 0}
              />
            </div>
            <b>
              {value > 0 ? "+" : ""}
              {value}
            </b>
          </div>
        ))}
        <p>
          Broker B bought 120 shares
          {count === 1 ? "." : " and sold 90, leaving a net purchase of 30."}{" "}
          The trades could be for different clients.
        </p>
      </div>
    </section>
  );
}
