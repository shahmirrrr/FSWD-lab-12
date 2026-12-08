import { Children, useState } from 'react';

export default function Accordion({ children }) {
  const [openIndex, setOpenIndex] = useState(null);
  const items = Children.toArray(children);

  return (
    <div className="accordion">
      {items.map((child, index) => {
        const isOpen = openIndex === index;
        return (
          <div className="accordion-item" key={child.key}>
            <button
              type="button"
              className="accordion-header"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex((current) => current === index ? null : index)}
            >
              <span>{child.props.title}</span>
              <span className="accordion-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && child}
          </div>
        );
      })}
    </div>
  );
}
