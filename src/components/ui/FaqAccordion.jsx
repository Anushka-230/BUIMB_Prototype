import { useState } from "react";

const FaqAccordion = ({ faqs }) => {
  return (
    <div className="space-y-4">
      {faqs.map((faq, i) => (
        <FaqItem key={i} q={faq.question} a={faq.answer} />
      ))}
    </div>
  );
};

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div 
      className={`bg-white rounded-2xl border transition-all duration-300 ${
        open ? "border-brand-red/30 shadow-md shadow-brand-red/5" : "border-gray-100 hover:shadow-sm hover:border-gray-200"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 md:px-8 md:py-6 text-left focus:outline-none"
      >
        <span className={`text-[15px] md:text-base font-bold pr-4 transition-colors duration-300 ${open ? "text-brand-red" : "text-brand-dark"}`}>
          {q}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ${open ? "bg-brand-red/10" : "bg-gray-50"}`}>
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${
              open ? "rotate-180 text-brand-red" : "text-gray-500"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          open ? "max-h-96 opacity-100 pb-6" : "max-h-0 opacity-0 pb-0"
        }`}
      >
        <p className="px-6 md:px-8 text-gray-500 leading-relaxed text-[14px] md:text-[15px]">{a}</p>
      </div>
    </div>
  );
};

export default FaqAccordion;
