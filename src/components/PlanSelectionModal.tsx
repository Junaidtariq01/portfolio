"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface PlanSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: {
    name: string;
    price: string;
  } | null;
}

const PlanSelectionModal = ({
  isOpen,
  onClose,
  selectedPlan,
}: PlanSelectionModalProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
      plan: selectedPlan?.name,
      price: selectedPlan?.price,
    };

    console.log("Form data:", data);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong rounded-2xl w-full max-w-md relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6">
              <h2 className="text-2xl font-bold text-[var(--text-heading)] mb-1">
                Select {selectedPlan?.name} Plan
              </h2>
              <p className="text-sm text-[var(--text-muted)] mb-6">
                Fill out the form below to get started with your{" "}
                {selectedPlan?.name} project.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="plan-name"
                    className="block text-sm font-medium text-[var(--text-body)] mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="plan-name"
                    name="name"
                    required
                    className="glass-input w-full px-4 py-2.5 rounded-xl text-sm"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label
                    htmlFor="plan-email"
                    className="block text-sm font-medium text-[var(--text-body)] mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="plan-email"
                    name="email"
                    required
                    className="glass-input w-full px-4 py-2.5 rounded-xl text-sm"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="plan-phone"
                    className="block text-sm font-medium text-[var(--text-body)] mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="plan-phone"
                    name="phone"
                    required
                    className="glass-input w-full px-4 py-2.5 rounded-xl text-sm"
                    placeholder="+91 555 000 0000"
                  />
                </div>

                <div>
                  <label
                    htmlFor="plan-message"
                    className="block text-sm font-medium text-[var(--text-body)] mb-1"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="plan-message"
                    name="message"
                    rows={4}
                    required
                    className="glass-input w-full px-4 py-2.5 rounded-xl text-sm"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <div className="pt-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="btn-gradient w-full py-3 px-6 font-semibold rounded-xl text-sm"
                  >
                    Submit Request
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PlanSelectionModal;
