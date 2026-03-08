import React, { FormEvent, useState } from 'react';
import { Mail, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    // Google Form submission URL
    const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfi7GnwXi-Da-DpfdcgKx3_cTI78vx5jWoxoDBu-S5iy_jeAQ/formResponse';
    
    // Map form fields to Google Form entry IDs
    const data = new URLSearchParams();
    data.append('entry.784762367', formData.get('firstName') as string);
    data.append('entry.463643023', formData.get('lastName') as string);
    data.append('entry.193569493', formData.get('email') as string);
    data.append('entry.193651113', formData.get('phone') as string);
    data.append('entry.1492609135', formData.get('message') as string);

    try {
      // Create a hidden iframe
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.name = 'hidden_iframe';
      document.body.appendChild(iframe);

      // Create and submit the form
      const form2 = document.createElement('form');
      form2.method = 'POST';
      form2.action = googleFormUrl;
      form2.target = 'hidden_iframe';
      
      for (const [key, value] of data.entries()) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value as string;
        form2.appendChild(input);
      }
      
      document.body.appendChild(form2);
      form2.submit();
      
      // Clean up
      setTimeout(() => {
        document.body.removeChild(form2);
        document.body.removeChild(iframe);
        form.reset();
        setSubmitSuccess(true);
        setIsSubmitting(false);
      }, 1000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setIsSubmitting(false);
      alert('There was an error submitting the form. Please try again.');
    }
  };

  if (submitSuccess) {
    return (
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Keep the image and contact info column */}
            <div className="lg:pr-8">
              <div className="relative pb-32">
                <div className="aspect-[1/1] rounded-2xl overflow-hidden">
                  <img
                    src="https://i.imgur.com/oXM1nTY.jpeg"
                    alt="Smruti Mirani"
                    className="w-full h-full object-cover object-[center_15%]"
                  />
                </div>
                
                {/* Contact Info Box */}
                <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl shadow-lg p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-brand-medium" />
                      </div>
                      <div>
                        <p className="text-lg text-brand-dark">Email</p>
                        <a 
                          href="mailto:hello@deepdivewithsmruti.com"
                          className="text-xl text-brand-darker font-medium hover:text-brand-medium transition-colors"
                        >
                          hello@deepdivewithsmruti.com
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center">
                        <Instagram className="w-5 h-5 text-brand-medium" />
                      </div>
                      <div>
                        <p className="text-lg text-brand-dark">Instagram</p>
                        <a 
                          href="https://www.instagram.com/smrutimirani/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xl text-brand-darker font-medium hover:text-brand-medium transition-colors"
                        >
                          @smrutimirani
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Success message and button */}
            <div className="lg:col-span-2 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-brand-darker mb-4">Thank You!</h2>
                <p className="text-xl text-brand-dark mb-8">
                  I've received your message and will get back to you within 48 hours.
                </p>
                <Link
                  to="/"
                  className="px-6 py-3 bg-brand-darker text-white rounded-lg text-xl font-medium hover:bg-brand-dark transition-colors"
                >
                  Go to Homepage
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-6 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-brand-darker">Let's Dive In Together</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="lg:pr-8">
            <div className="relative pb-32">
              <div className="aspect-[1/1] rounded-2xl overflow-hidden">
                <img
                  src="https://i.imgur.com/oXM1nTY.jpeg"
                  alt="Smruti Mirani"
                  className="w-full h-full object-cover object-[center_15%]"
                />
              </div>
              
              {/* Contact Info Box */}
              <div className="absolute -bottom-6 left-6 right-6 bg-white rounded-xl shadow-lg p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-brand-medium" />
                    </div>
                    <div>
                      <p className="text-lg text-brand-dark">Email</p>
                      <a 
                        href="mailto:hello@deepdivewithsmruti.com"
                        className="text-xl text-brand-darker font-medium hover:text-brand-medium transition-colors"
                      >
                        hello@deepdivewithsmruti.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-light/10 flex items-center justify-center">
                      <Instagram className="w-5 h-5 text-brand-medium" />
                    </div>
                    <div>
                      <p className="text-lg text-brand-dark">Instagram</p>
                      <a 
                        href="https://www.instagram.com/smrutimirani/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xl text-brand-darker font-medium hover:text-brand-medium transition-colors"
                      >
                        @smrutimirani
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <p className="text-xl text-brand-dark">
              Whether you're curious about joining a freediving expedition, wish to invite me for a speech, or want to ask me anything — I'd love to hear from you.
            </p>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-lg font-medium text-brand-darker mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-xl"
                    placeholder="First name"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-lg font-medium text-brand-darker mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-xl"
                    placeholder="Last name"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-lg font-medium text-brand-darker mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-xl"
                  placeholder="Email address"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-lg font-medium text-brand-darker mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all text-xl"
                  placeholder="+91 98765 43210"
                  disabled={isSubmitting}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-lg font-medium text-brand-darker mb-2">
                  How can I help you?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-brand-medium focus:ring-2 focus:ring-brand-light/20 transition-all resize-none text-xl"
                  placeholder="Tell me about what you're looking for..."
                  disabled={isSubmitting}
                />
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  id="privacy"
                  name="privacy"
                  required
                  className="mt-1 rounded border-gray-300 text-brand-medium focus:ring-brand-light/20"
                  disabled={isSubmitting}
                />
                <label htmlFor="privacy" className="ml-2 text-lg text-brand-dark">
                  I'm game to receive salty emails and updates.
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3 bg-brand-darker text-white rounded-lg font-medium hover:bg-brand-dark transition-colors text-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;