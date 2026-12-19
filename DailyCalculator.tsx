import { useState } from "react";

type Field = {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  type?: "date";
};

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

const calculators = {
  bill: {
    fields: [
      { label: "Total bill (₹)|कुल बिल (₹)", min: 0, max: 1e9 },
      { label: "Number of people|लोगों की संख्या", min: 1, max: 10000, step: 1 },
    ],
    calculate([total, people], t) {
      const paise = Math.round(total * 100);
      const share = Math.floor(paise / people);
      const remainder = paise % people;
      if (!remainder)
        return `${money.format(share / 100)} ${t("each|प्रति व्यक्ति")}`;
      return [
        `${remainder} × ${money.format((share + 1) / 100)}`,
        `${people - remainder} × ${money.format(share / 100)}`,
      ].join("\n");
    },
  },
  discount: {
    fields: [
      { label: "Original price (₹)|मूल कीमत (₹)", min: 0, max: 1e9 },
      { label: "Discount (%)|छूट (%)", min: 0, max: 100 },
    ],
    calculate([price, percent], t) {
      const paise = Math.round(price * 100);
      const saved = Math.round(paise * (percent / 100));
      return `${t("Final price|अंतिम कीमत")} ${money.format((paise - saved) / 100)}\n${t("You save|बचत")} ${money.format(saved / 100)}`;
    },
  },
  dates: {
    fields: [
      { label: "First date|पहली तारीख", type: "date" },
      { label: "Second date|दूसरी तारीख", type: "date" },
    ],
    calculate([first, second], t) {
      const days = Math.abs(second - first) / 86_400_000;
      return `${days.toLocaleString("en-IN")} ${t("days apart|दिन का अंतर")}`;
    },
  },
  fuel: {
    fields: [
      {
        label: "Total trip distance (km)|यात्रा की कुल दूरी (किमी)",
        min: 0,
        max: 1e6,
      },
      { label: "Mileage (km/L)|माइलेज (किमी/लीटर)", min: 0.01, max: 1000 },
      { label: "Fuel price (₹/L)|ईंधन की कीमत (₹/लीटर)", min: 0, max: 10000 },
    ],
    calculate([distance, mileage, price], t) {
      const litres = distance / mileage;
      return `${t("Estimated cost|अनुमानित खर्च")} ${money.format(litres * price)}\n${litres.toFixed(2)} ${t("litres|लीटर")}`;
    },
  },
} satisfies Record<
  string,
  {
    fields: Field[];
    calculate: (
      values: number[],
      translate: (text: string) => string,
    ) => string;
  }
>;

export type CalculatorKind = keyof typeof calculators;

export function DailyCalculator({
  kind,
  t,
}: {
  kind: CalculatorKind;
  t: (text: string) => string;
}) {
  const [result, setResult] = useState("");
  const calculator = calculators[kind];
  const fields: Field[] = calculator.fields;
  return (
    <form
      onChange={() => setResult("")}
      onSubmit={(event) => {
        event.preventDefault();
        const values = Array.from(
          event.currentTarget.querySelectorAll("input"),
          (input) => input.valueAsNumber,
        );
        setResult(calculator.calculate(values, t));
      }}
    >
      {fields.map((field) => (
        <label key={field.label}>
          {t(field.label)}
          <input
            required
            type={field.type ?? "number"}
            min={field.min}
            max={field.max}
            step={field.type === "date" ? undefined : (field.step ?? 0.01)}
          />
        </label>
      ))}
      <button className="active">{t("Calculate|हिसाब करें")}</button>
      {result && <output style={{ whiteSpace: "pre-wrap" }}>{result}</output>}
    </form>
  );
}
