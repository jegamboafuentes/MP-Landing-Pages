import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Send, CheckCircle, Loader2, AlertCircle, ChevronRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { NeonIcon } from './NeonIcon';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Same public EmailJS values already shipped on the live site.
// Cloud Build can still override them with VITE_EMAILJS_* at build time.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'enriqueMP';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'nkOAn2ybavgjU20-Z';
const TEMPLATE_ADMIN = import.meta.env.VITE_EMAILJS_TEMPLATE_ADMIN || 'template_465tyv8';
const TEMPLATE_CUSTOMER = import.meta.env.VITE_EMAILJS_TEMPLATE_CUSTOMER || 'template_dixvl6s';
const NOTIFY = ['enrique@metaverseprofessional.tech', 'elias@metaverseprofessional.tech'];

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [interestIndex, setInterestIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [seenOpen, setSeenOpen] = useState(isOpen);
  const reduce = useReducedMotion();
  const lastStep = 5;

  useEffect(() => {
    if (!isOpen) return;
    const ids = ['walkthrough-name', 'walkthrough-business', 'walkthrough-email', 'walkthrough-interest', 'walkthrough-task', 'walkthrough-phone'];
    const field = document.getElementById(ids[step]);
    field?.focus();
  }, [isOpen, step]);

  const [formData, setFormData] = useState({
    user_name: '',
    user_company: '',
    user_email: '',
    user_phone: '',
    message: ''
  });

  if (isOpen !== seenOpen) {
    setSeenOpen(isOpen);
    if (isOpen) {
      setInterestIndex(0);
      setStep(0);
      setErrorMessage(null);
      setIsSuccess(false);
      setFormData({
        user_name: '',
        user_company: '',
        user_email: '',
        user_phone: '',
        message: ''
      });
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.user_email.trim());
  const stepReady = (index: number) => {
    if (index === 0) return formData.user_name.trim().length > 0;
    if (index === 1) return formData.user_company.trim().length > 0;
    if (index === 2) return emailReady;
    if (index === 4) return formData.message.trim().length > 0;
    return true;
  };

  const advance = () => {
    if (!stepReady(step)) return;
    setStep((current) => Math.min(current + 1, lastStep));
  };

  const onEnter = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    advance();
  };

  const fieldMotion = reduce ? { initial: false as const, animate: { opacity: 1, y: 0 } } : {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
  };

  const inputClass = 'w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-base text-white placeholder:text-slate-500 focus:border-cyan-300 focus:ring-1 focus:ring-cyan-300 outline-none';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    // Verify keys exist before sending
    if (!SERVICE_ID || !PUBLIC_KEY || !TEMPLATE_ADMIN || !TEMPLATE_CUSTOMER) {
      console.error("EmailJS environment variables are missing.");
      setErrorMessage(t.contact.configError);
      setIsSubmitting(false);
      return;
    }

    const templateParams = {
      user_name: formData.user_name,
      user_company: formData.user_company,
      user_email: formData.user_email,
      user_phone: formData.user_phone,
      interest: t.contact.options[interestIndex] ?? t.contact.options[0],
      message: formData.message,
      reply_to: formData.user_email,
      to_email: NOTIFY.join(', '),
      carbon_copy: NOTIFY[1],
    };

    try {
      // Send both emails in parallel
      await Promise.all([
        // 1. Send Notification to You
        emailjs.send(SERVICE_ID, TEMPLATE_ADMIN, templateParams, PUBLIC_KEY),
        // 2. Send Auto-Reply to Customer
        emailjs.send(SERVICE_ID, TEMPLATE_CUSTOMER, templateParams, PUBLIC_KEY)
      ]);

      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form
      setInterestIndex(0);
      setFormData({
        user_name: '',
        user_company: '',
        user_email: '',
        user_phone: '',
        message: ''
      });

      // Auto close modal after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);

    } catch (error) {
      console.error('EmailJS Error:', error);
      setIsSubmitting(false);
      setErrorMessage(t.contact.sendError);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg bg-[#0b1020]/95 border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(34,211,238,0.15)] backdrop-blur-xl overflow-hidden pointer-events-auto max-h-[90vh] flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
                <h3 className="text-xl font-semibold text-white leading-snug">
                  {t.contact.title}
                </h3>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={onClose}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Form Scrollable Area */}
              <div className="p-6 overflow-y-auto custom-scrollbar">
                    {isSuccess ? (
                  <div data-testid="walkthrough-success" className="flex flex-col items-center justify-center py-12 text-center h-full">
                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4 border border-green-500/20">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="text-2xl font-semibold text-white mb-2">{t.contact.successTitle}</h4>
                    <p className="text-slate-300">
                      {t.contact.successMessage}
                    </p>
                  </div>
                ) : (
                  <form id="walkthrough-form" onSubmit={handleSubmit} className="space-y-4">
                    <p className="text-sm text-slate-300 leading-relaxed">{t.contact.intro}</p>
                    <div className="flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={6} aria-valuenow={step + 1}>
                      {Array.from({ length: 6 }, (_, index) => (
                        <span
                          key={index}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                            index <= step
                              ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-400 shadow-[0_0_12px_rgba(34,211,238,0.7)]'
                              : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>

                    <motion.div {...fieldMotion} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <label className="flex items-center gap-2 text-sm font-medium text-slate-200" htmlFor="walkthrough-name">
                        <NeonIcon name="field-name" size="xs" active={step === 0} />
                        {t.contact.labels.name}
                      </label>
                      <input
                        id="walkthrough-name"
                        required
                        type="text"
                        name="user_name"
                        autoComplete="name"
                        value={formData.user_name}
                        onChange={handleChange}
                        onKeyDown={onEnter}
                        placeholder={t.contact.placeholders.name}
                        className={inputClass}
                      />
                    </motion.div>

                    {step >= 1 && (
                      <motion.div {...fieldMotion} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-200" htmlFor="walkthrough-business">
                          <NeonIcon name="field-company" size="xs" active={step === 1} />
                          {t.contact.labels.company}
                        </label>
                        <input
                          id="walkthrough-business"
                          required
                          type="text"
                          name="user_company"
                          autoComplete="organization"
                          value={formData.user_company}
                          onChange={handleChange}
                          onKeyDown={onEnter}
                          placeholder={t.contact.placeholders.company}
                          className={inputClass}
                        />
                      </motion.div>
                    )}

                    {step >= 2 && (
                      <motion.div {...fieldMotion} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-200" htmlFor="walkthrough-email">
                          <NeonIcon name="field-email" size="xs" active={step === 2} />
                          {t.contact.labels.email}
                        </label>
                        <input
                          id="walkthrough-email"
                          required
                          type="email"
                          name="user_email"
                          autoComplete="email"
                          value={formData.user_email}
                          onChange={handleChange}
                          onKeyDown={onEnter}
                          placeholder={t.contact.placeholders.email}
                          className={inputClass}
                        />
                      </motion.div>
                    )}

                    {step >= 3 && (
                      <motion.div {...fieldMotion} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-200" htmlFor="walkthrough-interest">
                          <NeonIcon name="field-interest" size="xs" active={step === 3} />
                          {t.contact.labels.interest}
                        </label>
                        <select
                          id="walkthrough-interest"
                          name="interest"
                          value={t.contact.options[interestIndex] ?? t.contact.options[0]}
                          onChange={(event) => {
                            const index = t.contact.options.indexOf(event.target.value);
                            setInterestIndex(index >= 0 ? index : 0);
                          }}
                          className={`${inputClass} bg-[#0b1020] cursor-pointer`}
                        >
                          {t.contact.options.map((option, i) => (
                            <option key={i} value={option}>{option}</option>
                          ))}
                        </select>
                      </motion.div>
                    )}

                    {step >= 4 && (
                      <motion.div {...fieldMotion} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-200" htmlFor="walkthrough-task">
                          <NeonIcon name="field-task" size="xs" active={step === 4} />
                          {t.contact.labels.details}
                        </label>
                        <textarea
                          id="walkthrough-task"
                          required
                          rows={3}
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder={t.contact.placeholders.details}
                          className={`${inputClass} resize-none`}
                        ></textarea>
                      </motion.div>
                    )}

                    {step >= 5 && (
                      <motion.div {...fieldMotion} className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <label className="flex items-center gap-2 text-sm font-medium text-slate-200" htmlFor="walkthrough-phone">
                          <NeonIcon name="field-phone" size="xs" active />
                          {t.contact.labels.phone}
                        </label>
                        <input
                          id="walkthrough-phone"
                          type="tel"
                          name="user_phone"
                          autoComplete="tel"
                          value={formData.user_phone}
                          onChange={handleChange}
                          placeholder={t.contact.placeholders.phone}
                          className={inputClass}
                        />
                      </motion.div>
                    )}

                    {errorMessage && (
                      <div data-testid="walkthrough-error" className="flex items-center gap-2 text-red-200 text-sm bg-red-500/10 p-3 rounded border border-red-400/40">
                        <AlertCircle size={16} />
                        {errorMessage}
                      </div>
                    )}

                    {step < lastStep && stepReady(step) && (
                      <motion.button
                        {...fieldMotion}
                        type="button"
                        onClick={advance}
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(34,211,238,0.35)] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                      >
                        {t.contact.next}
                        <ChevronRight size={18} />
                      </motion.button>
                    )}

                    {step === lastStep && (
                      <motion.button
                        {...fieldMotion}
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 hover:brightness-110 text-white font-semibold py-3 rounded-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="animate-spin" size={20} />
                            {t.contact.submitting}
                          </>
                        ) : (
                          <>
                            <Send size={20} />
                            {t.contact.submit}
                          </>
                        )}
                      </motion.button>
                    )}
                    <p className="text-xs text-center text-slate-500 mt-2">
                      {t.contact.privacy}
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};