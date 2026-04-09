import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqData = [
    {
      question: "What services does Oracle Eye Hospital provide?",
      answer:
        "We specialize in comprehensive eye care, including general eye check-ups, cataract surgery, LASIK & refractive procedures, glaucoma management, corneal treatments, pediatric ophthalmology, retina care, and advanced diagnostic testing.",
    },
    {
      question: "Do I need an appointment before visiting?",
      answer:
        "Walk-ins are welcome, but we recommend booking an appointment to minimize waiting time and ensure you get personalized care from our specialists.",
    },
    {
      question: "How do I book an appointment?",
      answer:
        "You can book online through our website, call our hospital helpline, or visit our reception desk directly.",
    },
    {
      question: "What should I bring for my first consultation?",
      answer:
        "Please bring a valid ID, your previous medical/eye reports (if any), current prescription glasses or contact lenses, and a list of medications you are taking.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-4xl mx-auto py-10 px-4 bg-white">
      
      {/* Header */}
      <div className="mb-10 border-b border-gray-200 pb-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 uppercase tracking-wide">
          <span className="text-rose-800">Frequently</span> Asked Questions
        </h2>
      </div>

      {/* FAQ List */}
      <div className="space-y-3">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className="border border-gray-200 hover:border-rose-800 transition-colors duration-200"
          >
            {/* Question */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-4 py-4 flex items-center justify-between text-left"
            >
              <span className="text-sm md:text-base font-medium text-gray-800 pr-4">
                {index + 1}. {faq.question}
              </span>

              {openIndex === index ? (
                <ChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </button>

            {/* Answer */}
            {openIndex === index && (
              <div className="px-4 pb-4 border-t border-gray-100">
                <p className="text-sm text-gray-600 leading-relaxed pt-3">
                  {faq.answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}