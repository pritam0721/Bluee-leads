import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '@/features/contact/components/contact-form';
import { FadeIn } from '@/components/ui/fade-in';

export default function ContactPage() {
  return (
    <div className='pt-20'>
      {/* Hero */}
      <section
        className='py-24 text-center text-white relative overflow-hidden'
        style={{
          background:
            'linear-gradient(135deg, #050d1f 0%, #041233 60%, #0a1f5c 100%)',
        }}
      >
        <div className='absolute inset-0 grid-dot-pattern opacity-20' />
        <div className='container-xl relative z-10'>
          <FadeIn>
            <span
              className='section-eyebrow'
              style={{ background: 'rgba(0,87,255,0.2)', color: '#93c5fd' }}
            >
              Contact Us
            </span>
            <h1 className='display-xl text-white mt-4 mb-6'>
              Let&apos;s Start a Conversation
            </h1>
            <p className='text-gray-300 text-xl max-w-xl mx-auto'>
              Get a free consultation and find out how Bluee Leads can
              accelerate your business growth.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className='section-py bg-[#f8faff]'>
        <div className='container-xl'>
          <div className='grid lg:grid-cols-5 gap-12'>
            {/* Contact Info */}
            <div className='lg:col-span-2 space-y-6'>
              <FadeIn direction='left'>
                <h2 className='text-2xl font-bold text-gray-900 mb-6'>
                  Get in Touch
                </h2>
                {[
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '907-382-8784',
                    href: 'tel:9073828784',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'dilip@blueelead.com',
                    href: 'mailto:dilip@blueelead.com',
                  },
                  {
                    icon: MapPin,
                    label: 'Address',
                    value:
                      '71-75 Shelton Street, Covent Garden, London WC2H 9JQ',
                    href: '#',
                  },
                  {
                    icon: Clock,
                    label: 'Hours',
                    value: 'Mon–Fri 8am–6pm GMT',
                    href: '#',
                  },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className='flex items-start gap-4 p-5 rounded-2xl bg-white border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all duration-200 group'
                  >
                    <div className='w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors'>
                      <c.icon
                        size={18}
                        className='text-blue-600 group-hover:text-white transition-colors'
                      />
                    </div>
                    <div>
                      <div className='text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5'>
                        {c.label}
                      </div>
                      <div className='text-gray-800 font-medium text-sm'>
                        {c.value}
                      </div>
                    </div>
                  </a>
                ))}
              </FadeIn>
            </div>

            {/* Form */}
            <div className='lg:col-span-3'>
              <FadeIn direction='right' delay={0.2}>
                <ContactForm />
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
