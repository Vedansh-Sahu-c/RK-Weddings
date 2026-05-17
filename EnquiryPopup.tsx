"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";

interface EnquiryPopupProps {
  onDismiss: () => void;
}

export default function EnquiryPopup({ onDismiss }: EnquiryPopupProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    event_type: "Wedding",
    event_date: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase.from("enquiries").insert([
        {
          name: formData.name,
          phone: formData.phone,
          event_type: formData.event_type,
          event_date: formData.event_date ? formData.event_date : null,
        },
      ]);

      if (error) throw error;
      
      setIsSuccess(true);
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("Something went wrong. Please try again or contact us via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="bg-background border border-rosePink rounded-[20px] p-8 w-full max-w-[420px] shadow-2xl relative"
      >
        {!isSuccess ? (
          <>
            <div className="text-center mb-6">
              <span className="text-[11px] uppercase tracking-wider text-accent font-poppins font-medium">
                ✦ Enquire About Your Event
              </span>
              <h2 className="font-playfair italic text-[22px] mt-2 mb-1 text-deepMaroon">
                Tell Us About Your Special Day
              </h2>
              <div className="h-[1px] w-12 bg-gold mx-auto my-2 opacity-50"></div>
              <p className="font-poppins font-light text-[13px] text-text/70">
                Let's begin your forever story with RK Weddings.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your good name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-[10px] border border-rosePink/50 font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
                />
              </div>
              
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-[10px] border border-rosePink/50 font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white"
                />
              </div>

              <div>
                <select
                  name="event_type"
                  value={formData.event_type}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-[10px] border border-rosePink/50 font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white appearance-none text-text"
                >
                  <option value="Wedding">💍 Wedding</option>
                  <option value="Pre-Wedding Shoot">💛 Pre-Wedding Shoot</option>
                  <option value="Birthday">🎂 Birthday</option>
                  <option value="Sangeet / Mehendi">💃 Sangeet / Mehendi</option>
                  <option value="Corporate Event">🏢 Corporate Event</option>
                  <option value="Other">🎉 Other</option>
                </select>
              </div>

              <div>
                <input
                  type="date"
                  name="event_date"
                  value={formData.event_date}
                  onChange={handleChange}
                  className="w-full h-12 px-4 rounded-[10px] border border-rosePink/50 font-poppins text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 bg-white text-text/80"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-accent text-white font-poppins font-medium rounded-[10px] transition-all hover:bg-deepMaroon hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? "Submitting..." : "Register My Event ✦"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={onDismiss}
                className="text-[11px] font-poppins text-text/40 hover:text-text/70 transition-colors"
              >
                Skip for now →
              </button>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-6"
          >
            <div className="w-16 h-16 bg-softPink text-deepMaroon rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              ✨
            </div>
            <h2 className="font-playfair italic text-[24px] mb-2 text-deepMaroon">
              You're Registered!
            </h2>
            <p className="font-poppins text-sm text-text/80 mb-6 leading-relaxed">
              We'll reach out within 2 hours.<br />
              WhatsApp us anytime: <br />
              <span className="font-medium text-accent">+91 98276 87105</span>
            </p>
            <button
              onClick={onDismiss}
              className="px-6 py-3 bg-accent text-white font-poppins font-medium rounded-[10px] transition-all hover:bg-deepMaroon hover:scale-[1.02]"
            >
              Explore RK Weddings →
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
