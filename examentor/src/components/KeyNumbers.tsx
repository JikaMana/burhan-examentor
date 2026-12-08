const NUMBERS = [
  { value: "3", label: "months intensive prep" },
  { value: "9", label: "subjects offered" },
  { value: "10", label: "students max per class" },
  { value: "2", label: "classes every week" },
];

export default function KeyNumbers() {
  return (
    <section className="numbers" aria-label="ExaMentor at a glance">
      <div className="container">
        <dl className="numbers__grid">
          {NUMBERS.map((n) => (
            <div className="number" key={n.label}>
              <dt className="number__label">{n.label}</dt>
              <dd className="number__value">{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
