// =
// FAQ.js - THE FREQUENTLY ASKED QUESTIONS SECTION
// =
// Shows questions that expand/collapse when clicked.
// Only one question can be open at a time.

import { useState } from 'react';

// FAQ data - array of question/answer objects
const faqData = [
  {
    question: 'Are all your ceramics truly handmade?',
    answer: 'Yes, every piece in our collection is entirely handcrafted by master artisans in Shigaraki, Japan. No two pieces are exactly alike, making each item truly unique.',
  },
  {
    question: 'How should I care for my Shibumi ceramics?',
    answer: 'Our ceramics are dishwasher and microwave safe, though we recommend hand washing for pieces with delicate glazes. Avoid sudden temperature changes to prevent thermal shock.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for unused items in original packaging. If your piece arrives damaged, we will replace it at no cost under our lifetime guarantee.',
  },
  {
    question: 'Do you offer custom or commissioned pieces?',
    answer: 'Yes, we work with our artisans to create custom pieces for special occasions. Please contact us with your requirements, and we will discuss the possibilities and timeline.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Domestic orders typically arrive within 5-7 business days. International shipping takes 10-21 business days depending on the destination. Express shipping is available at checkout.',
  },
];

function FAQ() {
  // STATE// openIndex tracks which question is currently expanded.
  // null means nothing is open.
  const [openIndex, setOpenIndex] = useState(null);

  // Toggle function: if clicking already-open question, close it.
  // Otherwise, open the clicked question (and close any other).
  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-header">
          <span className="section-tag">Support</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
        </div>

        <div className="faq-list">
          {faqData.map((item, index) => (
            <div
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              key={index}
            >
              {/* Question button */}
              <button
                className="faq-question"
                onClick={() => toggleQuestion(index)}
              >
                {item.question}
                {/* Plus/minus icon */}
                <span className="faq-icon">
                  {openIndex === index ? '−' : '+'}
                </span>
              </button>

              {/* Answer - shows/hides based on openIndex */}
              <div
                className="faq-answer"
                style={{
                  maxHeight: openIndex === index ? '500px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease',
                }}
              >
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-cta">
          <a href="#contact" className="link-arrow">
            Still have questions? Contact us <span className="arrow-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQ;
