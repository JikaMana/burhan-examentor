import { useState } from "react";
import { FAQ as ITEMS } from "../data/faq";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section section--tint">
      <div className="container container--narrow">
        <div className="section__head">
          <h2>Frequently asked questions</h2>
          <p className="lead">
            Still unsure? Message us on WhatsApp and we’ll answer.
          </p>
        </div>
        <div className="faq">
          {ITEMS.map((item, i) => (
            <details className="faq__item" key={item.q} open={openIndex === i}>
              <summary
                onClick={(e) => {
                  e.preventDefault();
                  setOpenIndex(openIndex === i ? null : i);
                }}
              >
                {item.q}
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
