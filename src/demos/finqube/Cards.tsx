import type { ReactNode } from "react";

const lime = "#8bd62a";
const muted = "#768374";
const border = "#e9eee6";

export function Card({
  children,
  width,
  height,
}: {
  children: ReactNode;
  width: number;
  height: number;
}) {
  return (
    <div
      style={{
        width,
        height,
        boxSizing: "border-box",
        padding: 28,
        borderRadius: 23,
        background: "#fcfdf8",
        border: "1px solid #ffffff",
        color: "#183024",
        boxShadow: "0 2px 0 #dfe8d9, 0 15px 45px #00190f55",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {children}
    </div>
  );
}

function CardHeader({
  children,
  detail,
}: {
  children: ReactNode;
  detail: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        marginBottom: 25,
      }}
    >
      <strong style={{ fontSize: 20, letterSpacing: -0.4 }}>{children}</strong>
      <span style={{ fontSize: 13, color: muted }}>{detail}</span>
    </div>
  );
}

const income = [
  { name: "Northline Studio", amount: "$48,450", share: 100 },
  { name: "Fieldwork Co.", amount: "$36,200", share: 75 },
  { name: "Form & Function", amount: "$29,080", share: 60 },
];

export function Income() {
  return (
    <>
      <CardHeader detail="This quarter ⌄">Income by client</CardHeader>
      {income.map(({ name, amount, share }) => (
        <div key={name} style={{ marginBottom: 18 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 17,
              marginBottom: 9,
            }}
          >
            <span>{name}</span>
            <strong>{amount}</strong>
          </div>
          <div style={{ height: 7, background: border, borderRadius: 7 }}>
            <div
              style={{
                width: `${share}%`,
                height: "100%",
                background: lime,
                borderRadius: 7,
              }}
            />
          </div>
          <div style={{ marginTop: 5, fontSize: 10, color: muted }}>
            Payments received
          </div>
        </div>
      ))}
    </>
  );
}

export function Invoice() {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "start",
          marginBottom: 26,
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                borderRadius: "50% 50% 50% 2px",
                background: lime,
              }}
            />
            Fieldwork Studio
          </div>
          <div style={{ color: muted, marginTop: 8, fontSize: 12 }}>
            Design &amp; direction
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <strong style={{ fontSize: 24 }}>Invoice</strong>
          <div style={{ color: muted, marginTop: 8, fontSize: 12 }}>
            FW-024 · Awaiting payment
          </div>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1fr",
          gap: 20,
          background: "#eff3eb",
          padding: 17,
          borderRadius: 10,
          lineHeight: 1.65,
          fontSize: 13,
        }}
      >
        <div>
          <span style={{ color: muted }}>Billed to</span>
          <br />
          <b>Northline Studio</b>
          <br />
          Brooklyn, NY
        </div>
        <div>
          <span style={{ color: muted }}>Issued</span>
          <br />
          <b>June 4, 2025</b>
        </div>
        <div>
          <span style={{ color: muted }}>Due</span>
          <br />
          <b>June 30, 2025</b>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 50px 90px 90px",
          gap: "16px 8px",
          alignItems: "baseline",
          marginTop: 26,
          paddingBottom: 18,
          borderBottom: `1px solid ${border}`,
          fontSize: 14,
        }}
      >
        <span style={{ color: muted }}>Service</span>
        <span style={{ color: muted }}>Qty</span>
        <span style={{ color: muted }}>Rate</span>
        <span style={{ color: muted }}>Amount</span>
        <strong>Visual identity</strong>
        <span>1</span>
        <span>$3,600.00</span>
        <span>$3,600.00</span>
        <strong>Design system</strong>
        <span>1</span>
        <span>$800.00</span>
        <span>$800.00</span>
      </div>
      <div style={{ margin: "16px 0 0 auto", width: 196, fontSize: 13 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "6px 0",
          }}
        >
          <span>Subtotal</span>
          <span>$4,400.00</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "6px 0",
          }}
        >
          <span>Tax</span>
          <span>$0.00</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 8,
            paddingTop: 10,
            borderTop: `1px solid ${border}`,
            fontSize: 17,
          }}
        >
          <strong>Total</strong>
          <strong>$4,400.00</strong>
        </div>
      </div>
    </>
  );
}

const transactions = [
  {
    initials: "N",
    name: "Northline Studio",
    category: "Client payment",
    amount: "+$4,400",
    tint: "#eaf3d8",
  },
  {
    initials: "S",
    name: "Studio Tools",
    category: "Software",
    amount: "−$89",
    tint: "#e8effa",
  },
  {
    initials: "F",
    name: "Fieldwork Co.",
    category: "Client payment",
    amount: "+$2,750",
    tint: "#eaf3d8",
  },
  {
    initials: "P",
    name: "Print Room",
    category: "Production",
    amount: "−$246",
    tint: "#faeae3",
  },
  {
    initials: "M",
    name: "Market Lane",
    category: "Business expenses",
    amount: "−$118",
    tint: "#f4edd7",
  },
];

export function Transactions() {
  return (
    <>
      <CardHeader detail="June 2025 ⌄">Transaction activity</CardHeader>
      {transactions.map(({ initials, name, category, amount, tint }) => (
        <div
          key={name}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "13px 0",
            borderTop: `1px solid ${border}`,
          }}
        >
          <span
            style={{
              width: 35,
              height: 35,
              borderRadius: 10,
              display: "grid",
              placeItems: "center",
              background: tint,
              fontWeight: 700,
            }}
          >
            {initials}
          </span>
          <div style={{ flex: 1, fontSize: 16 }}>
            <strong>{name}</strong>
            <div style={{ fontSize: 11, color: muted, marginTop: 4 }}>
              {category}
            </div>
          </div>
          <span
            style={{
              fontSize: 16,
              color: amount.startsWith("+") ? "#477d27" : "#a15d6f",
            }}
          >
            {amount}
          </span>
        </div>
      ))}
    </>
  );
}

const spending = [
  { name: "Software", share: 47, color: "#4a7fee" },
  { name: "Equipment", share: 33, color: lime },
  { name: "Services", share: 20, color: "#f2a74c" },
];

export function Categories() {
  return (
    <>
      <CardHeader detail="May to June">Spending categories</CardHeader>
      <div
        style={{
          display: "flex",
          gap: 5,
          height: 60,
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        {spending.map(({ name, share, color }) => (
          <span key={name} style={{ flex: share, background: color }} />
        ))}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: 16,
          fontSize: 12,
          color: muted,
        }}
      >
        {spending.map(({ name, share, color }) => (
          <span key={name}>
            <span style={{ color }}>●</span> {name} {share}%
          </span>
        ))}
      </div>
    </>
  );
}

export function Breakdown() {
  return (
    <>
      <strong style={{ fontSize: 17 }}>Expenses overview</strong>
      <div
        style={{
          width: 165,
          height: 165,
          margin: "23px auto",
          display: "grid",
          placeItems: "center",
          borderRadius: "50%",
          background: `conic-gradient(from 38deg, ${spending[0].color} 0% 47%, ${lime} 47% 80%, ${spending[2].color} 80%)`,
        }}
      >
        <div
          style={{
            width: 133,
            height: 133,
            borderRadius: "50%",
            background: "#fcfdf8",
            display: "grid",
            alignContent: "center",
            justifyItems: "center",
            gap: 5,
          }}
        >
          <span style={{ color: muted, fontSize: 11 }}>Total expenses</span>
          <strong style={{ fontSize: 26 }}>$12,460</strong>
        </div>
      </div>
      {spending.map(({ name, share, color }) => (
        <div
          key={name}
          style={{
            display: "flex",
            gap: 10,
            alignItems: "center",
            fontSize: 13,
            marginBottom: 12,
          }}
        >
          <span
            style={{ width: 14, height: 7, borderRadius: 3, background: color }}
          />
          {name}
          <span style={{ marginLeft: "auto" }}>{share}%</span>
        </div>
      ))}
    </>
  );
}
