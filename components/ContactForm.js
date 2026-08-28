'use client';

import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Button from './Button';

const serviceOptions = [
  'Full-Stack Web Development',
  'Modern UI/UX Frontend Engineering',
  'MVP for Startups & Businesses',
  'API & Backend Integration',
  'General Inquiry / Consultation',
];

const budgetOptions = [
  'Flexible / Not Sure',
  '< $1,000 (Small Project / Task)',
  '$1,000 - $3,000 (MVP / Standard App)',
  '$3,000 - $5,000+ (Full-Scale Platform)',
  'Hourly / Retainer Collaboration',
];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: serviceOptions[0],
    budget: budgetOptions[0],
    message: '',
    _gotcha: '', // Honeypot field for bot protection
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [responseMessage, setResponseMessage] = useState('');

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please provide at least 10 characters describing your inquiry.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error on user edit
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setStatus('submitting');
    setResponseMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setResponseMessage(
          data.message || 'Your message has been sent successfully!'
        );
        setFormData({
          name: '',
          email: '',
          service: serviceOptions[0],
          budget: budgetOptions[0],
          message: '',
          _gotcha: '',
        });
      } else {
        setStatus('error');
        setResponseMessage(
          data.error || 'Failed to submit the form. Please try again or email directly.'
        );
      }
    } catch (err) {
      console.error('Contact Form Submit Error:', err);
      setStatus('error');
      setResponseMessage(
        'Unable to connect to the server. Please check your internet or send an email directly.'
      );
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setResponseMessage('');
    setErrors({});
  };

  if (status === 'success') {
    return (
      <div className="bg-[#11141c] border border-emerald-500/30 rounded-2xl p-8 sm:p-10 text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold text-white">Message Received!</h3>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
          {responseMessage}
        </p>
        <div className="pt-3">
          <Button onClick={handleReset} variant="outline" size="md">
            Send Another Message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#11141c] border border-[#1e2536] rounded-2xl p-6 sm:p-8 space-y-5"
    >
      {/* Honeypot hidden input for spam bots */}
      <input
        type="text"
        name="_gotcha"
        value={formData._gotcha}
        onChange={handleChange}
        tabIndex="-1"
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {status === 'error' && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-rose-300 text-xs sm:text-sm">
          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <span>{responseMessage}</span>
        </div>
      )}

      {/* Name and Email Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1.5">
          <label htmlFor="name" className="block text-xs font-semibold text-slate-300">
            Your Name <span className="text-rose-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Usman Rasheed"
            className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border ${
              errors.name ? 'border-rose-500' : 'border-slate-800'
            } text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors`}
          />
          {errors.name && <p className="text-xs text-rose-400">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label htmlFor="email" className="block text-xs font-semibold text-slate-300">
            Email Address <span className="text-rose-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="client@example.com"
            className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border ${
              errors.email ? 'border-rose-500' : 'border-slate-800'
            } text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors`}
          />
          {errors.email && <p className="text-xs text-rose-400">{errors.email}</p>}
        </div>
      </div>

      {/* Service & Budget Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Service Needed */}
        <div className="space-y-1.5">
          <label htmlFor="service" className="block text-xs font-semibold text-slate-300">
            Service Required
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            {serviceOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-slate-900 text-slate-100">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Estimated Budget */}
        <div className="space-y-1.5">
          <label htmlFor="budget" className="block text-xs font-semibold text-slate-300">
            Estimated Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          >
            {budgetOptions.map((b) => (
              <option key={b} value={b} className="bg-slate-900 text-slate-100">
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message Textarea */}
      <div className="space-y-1.5">
        <label htmlFor="message" className="block text-xs font-semibold text-slate-300">
          Project Details / Message <span className="text-rose-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your product goals, timeline, key features, and requirements..."
          className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border ${
            errors.message ? 'border-rose-500' : 'border-slate-800'
          } text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors resize-y`}
        />
        {errors.message && <p className="text-xs text-rose-400">{errors.message}</p>}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full justify-center"
          disabled={status === 'submitting'}
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Send Inquiry
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

