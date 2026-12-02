"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle, Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className='bg-white rounded-3xl p-5 sm:p-8 lg:p-10 shadow-lg border border-gray-100'>
      {submitted ? (
        <div className='text-center py-12'>
          <CheckCircle size={60} className='text-green-500 mx-auto mb-5' />
          <h3 className='text-2xl font-bold text-gray-900 mb-3'>
            Message Sent!
          </h3>
          <p className='text-gray-500'>
            Thanks {form.name}. Our team will respond within 1 business day.
          </p>
        </div>
      ) : (
        <>
          <h2 className='text-2xl font-bold text-gray-900 mb-2'>
            Request a Free Quote
          </h2>
          <p className='text-gray-400 text-sm mb-8'>
            Fill in the form and we&apos;ll get back to you within 24 hours.
          </p>
          <form onSubmit={handleSubmit} className='space-y-5' id='contact-form'>
            <div className='grid grid-cols-2 gap-4'>
              <input
                className='form-input-light col-span-2 md:col-span-1'
                placeholder='Full Name *'
                required
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
              />
              <input
                className='form-input-light col-span-2 md:col-span-1'
                type='email'
                placeholder='Work Email *'
                required
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
              />
              <input
                className='form-input-light col-span-2 md:col-span-1'
                type='tel'
                placeholder='Phone Number *'
                required
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: event.target.value })
                }
              />
              <input
                className='form-input-light col-span-2 md:col-span-1'
                placeholder='Company Name'
                value={form.company}
                onChange={(event) =>
                  setForm({ ...form, company: event.target.value })
                }
              />
            </div>
            <select
              className='form-input-light'
              value={form.service}
              onChange={(event) =>
                setForm({ ...form, service: event.target.value })
              }
            >
              <option value=''>Select a Service</option>
              {[
                'B2B Telemarketing',
                'Lead Generation',
                'Appointment Setting',
                'Inbound Call Handling',
                'Market Research',
                'Data Cleansing',
                'B2C Telemarketing',
              ].map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            <textarea
              className='form-input-light resize-none'
              rows={4}
              placeholder='Tell us about your campaign goals...'
              value={form.message}
              onChange={(event) =>
                setForm({ ...form, message: event.target.value })
              }
            />
            <button
              type='submit'
              disabled={loading}
              className='btn-primary w-full justify-center py-4 text-base rounded-xl disabled:opacity-70'
            >
              {loading ? (
                'Sending...'
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </button>
            <p className='text-xs text-gray-400 text-center'>
              GDPR Compliant. We never share your data.{' '}
              <a href='/privacy-policy' className='text-blue-600 hover:underline'>
                Privacy Policy
              </a>
              .
            </p>
          </form>
        </>
      )}
    </div>
  );
}
