import { useState } from "react";

const HeroForm = ({ title = "Get Started", subtitle = "Tell us about your project" }) => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [charCount, setCharCount] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Our team will contact you within 24 hours.");
    setForm({ name: "", email: "", phone: "", message: "" });
    setCharCount(0);
  };

  const inputCls =
    "w-full px-5 py-3.5 bg-white border border-gray-200 rounded-xl text-brand-dark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red transition-all text-[15px] shadow-sm";

  return (
    <div className="glass rounded-[24px] shadow-premium p-8 md:p-10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-brand-dark mb-1">{title}</h3>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">
            First Name <span className="text-brand-red">*</span>
          </label>
          <input 
            type="text" 
            required 
            value={form.name} 
            onChange={(e) => setForm({ ...form, name: e.target.value })} 
            className={inputCls} 
            placeholder="John Doe"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">
            Email Address <span className="text-brand-red">*</span>
          </label>
          <input 
            type="email" 
            required 
            value={form.email} 
            onChange={(e) => setForm({ ...form, email: e.target.value })} 
            className={inputCls} 
            placeholder="john@company.com"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-brand-dark mb-1.5">Phone Number</label>
          <input 
            type="tel" 
            value={form.phone} 
            onChange={(e) => setForm({ ...form, phone: e.target.value })} 
            className={inputCls} 
            placeholder="+91 XXXXX XXXXX"
          />
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-brand-dark">Message</label>
            <span className="text-xs text-gray-400 font-medium">{charCount} / 180</span>
          </div>
          <textarea 
            rows={4} 
            maxLength={180} 
            value={form.message} 
            onChange={(e) => { 
              setForm({ ...form, message: e.target.value }); 
              setCharCount(e.target.value.length); 
            }} 
            className={`${inputCls} resize-none`} 
            placeholder="How can we help you grow?"
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full py-4 bg-brand-red text-white font-bold rounded-xl text-base btn-premium shadow-md"
        >
          Submit Request
        </button>
      </form>
    </div>
  );
};

export default HeroForm;
