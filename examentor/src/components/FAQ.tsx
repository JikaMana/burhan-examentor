import { useState } from "react";
import { FAQ as ITEMS } from "../data/faq";
import { stagger } from "../lib/motion";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section section--tint" id="faq">
      <div className="container container--narrow">
        <div className="section__head" data-reveal>
          <p className="eyebrow">FAQ</p>
          <h2>Frequently asked questions</h2>
          <p className="lead">
            Still unsure? Message us on WhatsApp and we’ll answer.
          </p>
        </div>
        <div className="faq">
          {ITEMS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                className={`faq__item${open ? " is-open" : ""}`}
                key={item.q}
                data-reveal
                style={stagger(Math.min(i, 3))}
              >
                <h3 className="faq__heading">
                  <button
                    type="button"
                    className="faq__q"
                    id={`faq-q-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="faq__a"
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                >
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
