
import React from 'react';

const faqs = [
  {
    question: "What are your processing fees?",
    answer: "We charge a simple flat rate of 1.5% per transaction. No hidden fees, no surprise charges, and no monthly maintenance costs."
  },
  {
    question: "How fast are settlements?",
    answer: "Standard settlements are processed in D+2, meaning you receive your funds two business days after the transaction. Accelerated settlement plans are available for verified merchants."
  },
  {
    question: "Do you charge any setup or monthly fees?",
    answer: "No. There are zero setup fees, monthly fees, or minimum transaction requirements. You only pay when you make a sale."
  },
  {
    question: "How do I get started?",
    answer: "The onboarding process is streamlined to get you processing live transactions as soon as possible after account verification and technical integration."
  },
  {
    question: "What payment methods do you support?",
    answer: "We support all major global credit and debit cards, including Visa, Mastercard, American Express, and Discover, along with popular local payment methods in major regions."
  },
  {
    question: "Is your platform secure?",
    answer: "Absolutely. Gateway Solutions is PCI-DSS Level 1 compliant, which is the highest security standard in the payments industry. We use advanced end-to-end encryption for all data transmission."
  }
];

const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-24 bg-[#0B1120] scroll-mt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Frequently Asked Questions</h2>
        <div className="grid gap-8">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className="p-8 border border-white/5 rounded-3xl bg-white/5"
            >
              <h3 className="text-xl font-bold text-white mb-4">{faq.question}</h3>
              <p className="text-gray-400 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
