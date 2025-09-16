import React, { useState } from 'react';
import './../assets/Contact.css';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ email: '', message: '' });
  };

  return (
    <section id='contact'>
      <div className='contact-container'>
        <h2 className='contact-title'>
          {t('contact')} <span>{t('me')}</span>
        </h2>
        <p className='contact-subtitle'>
          {t('contact_subtitle')}
        </p>

        <form onSubmit={handleSubmit} className='contact-form'>
          {/* Email Field */}
          <div className='form-group'>
            <label htmlFor='email'>{t('email')}</label>
            <input
              type='email'
              id='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              placeholder={t('email_placeholder')}
              required
            />
          </div>

          {/* Message Field */}
          <div className='form-group'>
            <label htmlFor='message'>{t('message')}</label>
            <textarea
              rows='5'
              id='message'
              name='message'
              value={formData.message}
              onChange={handleChange}
              placeholder={t('message_placeholder')}
              required
            />
          </div>

          {/* Submit Button */}
          <div className='form-btn-container'>
            <button type='submit'>{t('send_message')}</button>
          </div>
        </form>
      </div>
    </section>
  );
}
