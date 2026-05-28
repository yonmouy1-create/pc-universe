<template>
  <div :class="['contact-page-wrapper transition-colors duration-300', isDarkMode ? 'dark' : '']">
    <div class="contact-page">

      <section class="hero">
        <span class="badge">Get in touch</span>
        <h1>Contact us</h1>
        <p>Have a question or want to book a service? We're here to help — reach out any way you like.</p>
      </section>

      <div class="main-grid">

        <div class="left-col">

          <div class="card">
            <div class="brand-name">PC Universe</div>
            <div class="brand-sub">Premium computer components & gaming accessories</div>

            <div v-for="info in contactInfo" :key="info.label" class="info-row">
              <div class="info-icon">
                <i :class="`ti ${info.icon}`" aria-hidden="true"></i>
              </div>
              <div>
                <div class="info-label">{{ info.label }}</div>
                <div class="info-val">{{ info.value }}</div>
              </div>
            </div>

            <div class="social-row">
              <a v-for="s in socials" :key="s.label" :href="s.href" class="social-btn" :title="s.label" target="_blank" rel="noopener">
                <i :class="`ti ${s.icon}`" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <div class="map-card">
            <div class="map-header">
              <i class="ti ti-map" aria-hidden="true"></i>
              Find us in Phnom Penh
            </div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62602.78084850895!2d104.87585!3d11.56245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525bb!2sPhnom%20Penh%2C%20Cambodia!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="220"
              style="display:block;border:none"
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="PC Universe location in Phnom Penh, Cambodia"
            />
          </div>

        </div>

        <div class="card form-card">

          <template v-if="!submitted">
            <div class="form-title">Send us a message</div>
            <div class="form-sub">We'll get back to you within 24 hours.</div>

            <div class="form-row-2">
              <div class="form-field">
                <label>First name</label>
                <input v-model="form.fname" type="text" placeholder="Dara" />
              </div>
              <div class="form-field">
                <label>Last name</label>
                <input v-model="form.lname" type="text" placeholder="Chan" />
              </div>
            </div>

            <div class="form-field">
              <label>Email address</label>
              <input v-model="form.email" type="email" placeholder="dara@email.com" />
            </div>

            <div class="form-field">
              <label>Phone (optional)</label>
              <input v-model="form.phone" type="tel" placeholder="+855 12 345 678" />
            </div>

            <div class="form-field">
              <label>Topic</label>
              <select v-model="form.topic">
                <option value="">Select a topic</option>
                <option v-for="t in topics" :key="t" :value="t">{{ t }}</option>
              </select>
            </div>

            <div class="form-field">
              <label>Message</label>
              <textarea v-model="form.message" placeholder="Describe your question or issue..."></textarea>
            </div>

            <p v-if="formError" class="form-error">{{ formError }}</p>
            <button class="submit-btn" @click="submitForm">
              Send message
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </template>

          <div v-else class="success-screen">
            <div class="success-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div class="success-title">Message sent!</div>
            <div class="success-sub">Thanks for reaching out. Our team will reply within 24 hours.</div>
            <button class="reset-btn" @click="resetForm">Send another</button>
          </div>

        </div>
      </div>

      <div class="footer-divider"></div>
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-name">PC Universe</div>
          <p class="footer-brand-desc">Cambodia's go-to destination for premium computer components and gaming accessories.</p>
          <div class="footer-badges">
            <span class="f-badge">2-yr warranty</span>
            <span class="f-badge">Fast delivery</span>
          </div>
        </div>
        <div v-for="col in footerCols" :key="col.title" class="footer-col">
          <div class="footer-col-title">{{ col.title }}</div>
          <RouterLink
            v-for="link in col.links"
            :key="link.name"
            :to="link.to"
            class="footer-link"
          >{{ link.name }}</RouterLink>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="footer-copy">© 2026 PC Universe. All rights reserved.</div>
        <div class="footer-tags">
          <span class="f-badge">🇰🇭 Phnom Penh, Cambodia</span>
          <span class="f-badge">KHR · USD accepted</span>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import { defineComponent, ref, reactive } from 'vue'
import { useDarkMode } from '../composables/useDarkMode'

export default defineComponent({
  name: 'ContactPage',

  setup() {
    const { isDarkMode } = useDarkMode()
    const submitted = ref(false)
    const formError = ref('')

    const form = reactive({
      fname: '', lname: '', email: '', phone: '', topic: '', message: ''
    })

    const contactInfo = [
      { label: 'Address', value: 'St. 136, Phnom Penh, Cambodia', icon: 'ti-map-pin' },
      { label: 'Phone',   value: '+855 23 456 789',               icon: 'ti-phone' },
      { label: 'Email',   value: 'hello@pcuniverse.kh',           icon: 'ti-mail' },
      { label: 'Hours',   value: 'Mon – Sat, 9:00 AM – 6:00 PM',  icon: 'ti-clock' },
    ]

    const socials = [
      { label: 'Facebook',  icon: 'ti-brand-facebook',  href: '#' },
      { label: 'Telegram',  icon: 'ti-brand-telegram',  href: '#' },
      { label: 'Instagram', icon: 'ti-brand-instagram', href: '#' },
      { label: 'YouTube',   icon: 'ti-brand-youtube',   href: '#' },
    ]

    const topics = [
      'Custom PC Build', 'PC Repair & Upgrade', 'Tech Support',
      'Order & Delivery', 'Warranty & Returns', 'Other'
    ]

    const footerCols = [
      {
        title: 'Services',
        links: [
          { name: 'Custom PC builds', to: '/service' },
          { name: 'PC repair',        to: '/service' },
          { name: 'Tech support',     to: '/service' },
          { name: 'Trade-in',         to: '/service' },
        ]
      },
      {
        title: 'Shop',
        links: [
          { name: 'Gaming PCs',   to: '/' },
          { name: 'Monitors',     to: '/' },
          { name: 'Keyboards',    to: '/' },
          { name: 'Mice',         to: '/' },
          { name: 'Best sellers', to: '/' },
        ]
      },
      {
        title: 'Company',
        links: [
          { name: 'About us',      to: '/about' },
          { name: 'Contact',       to: '/contact' },
          { name: 'Promotions',    to: '/' },
          { name: 'Privacy policy',to: '/' },
        ]
      },
    ]

    function submitForm() {
      if (!form.fname || !form.email || !form.message) {
        formError.value = 'Please fill in your name, email, and message.'
        return
      }
      formError.value = ''
      submitted.value = true
    }

    function resetForm() {
      Object.assign(form, { fname:'', lname:'', email:'', phone:'', topic:'', message:'' })
      submitted.value = false
    }

    return {
      isDarkMode,
      submitted, formError, form,
      contactInfo, socials, topics, footerCols,
      submitForm, resetForm,
    }
  }
})
</script>

<style scoped>
.contact-page-wrapper {
  background: #f9fafb;
  min-height: 100vh;
  transition: background-color 0.3s, color 0.3s;
}

.contact-page {
  font-family: 'Segoe UI', system-ui, sans-serif;
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  color: #111827;
}

.badge {
  display: inline-block;
  background: #e8f0fe;
  color: #1a3fa8;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.hero { text-align: center; margin-bottom: 2.5rem; }
.hero h1 { font-size: 28px; font-weight: 600; margin: 10px 0 8px; color: #111827; }
.hero p { font-size: 15px; color: #6b7280; max-width: 420px; margin: 0 auto; line-height: 1.7; }

.main-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2.5rem; }
.left-col { display: flex; flex-direction: column; gap: 1rem; }

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 1.25rem;
  transition: background-color 0.3s, border-color 0.3s;
}
.brand-name { font-size: 15px; font-weight: 600; color: #111827; margin-bottom: 2px; }
.brand-sub { font-size: 12px; color: #6b7280; margin-bottom: 1rem; }

.info-row { display: flex; align-items: flex-start; gap: 10px; padding: 10px 0; border-bottom: 1px solid #f3f4f6; }
.info-row:last-of-type { border-bottom: none; }
.info-icon {
  width: 36px; height: 36px; border-radius: 8px;
  background: #e8f0fe; display: flex; align-items: center;
  justify-content: center; flex-shrink: 0; color: #2563eb; font-size: 18px;
}
.info-label { font-size: 12px; color: #6b7280; margin-bottom: 2px; }
.info-val { font-size: 14px; font-weight: 500; color: #111827; }

.social-row { display: flex; gap: 10px; margin-top: 1rem; }
.social-btn {
  width: 38px; height: 38px; border-radius: 50%;
  border: 1px solid #e5e7eb; display: flex; align-items: center;
  justify-content: center; color: #6b7280; font-size: 18px;
  text-decoration: none; transition: all 0.2s;
}
.social-btn:hover { border-color: #2563eb; color: #2563eb; }

.map-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden; transition: background-color 0.3s, border-color 0.3s; }
.map-header {
  font-size: 13px; font-weight: 600; color: #111827;
  padding: 12px 14px; border-bottom: 1px solid #f3f4f6;
  display: flex; align-items: center; gap: 6px;
}
.map-header .ti { color: #2563eb; font-size: 16px; }

.form-card { padding: 1.5rem; }
.form-title { font-size: 15px; font-weight: 600; color: #111827; margin-bottom: 4px; }
.form-sub { font-size: 13px; color: #6b7280; margin-bottom: 1.25rem; }

.form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.form-field { margin-bottom: 12px; }
.form-field label { display: block; font-size: 12px; color: #6b7280; margin-bottom: 5px; }
.form-field input,
.form-field select,
.form-field textarea {
  width: 100%; font-size: 14px; padding: 9px 12px;
  border: 1px solid #e5e7eb; border-radius: 8px;
  color: #111827; outline: none; background: #fff;
  transition: background-color 0.3s, border-color 0.3s;
}
.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus { border-color: #2563eb; }
.form-field textarea { resize: vertical; min-height: 100px; }

.form-error { font-size: 12px; color: #dc2626; margin-bottom: 8px; }
.submit-btn {
  width: 100%; background: #2563eb; color: #fff;
  border: none; border-radius: 20px; padding: 11px;
  font-size: 14px; font-weight: 600; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  transition: background-color 0.2s;
}
.submit-btn:hover { background: #1d4ed8; }

.success-screen { text-align: center; padding: 2rem 1rem; }
.success-icon {
  width: 56px; height: 56px; border-radius: 50%;
  background: #e8f0fe; display: flex; align-items: center;
  justify-content: center; margin: 0 auto 12px;
}
.success-title { font-size: 18px; font-weight: 600; color: #111827; margin-bottom: 6px; }
.success-sub { font-size: 13px; color: #6b7280; line-height: 1.6; }
.reset-btn {
  margin-top: 1rem; background: none;
  border: 1px solid #e5e7eb; border-radius: 20px;
  padding: 8px 20px; font-size: 13px; color: #111827; cursor: pointer;
  transition: all 0.2s;
}
.reset-btn:hover { border-color: #2563eb; color: #2563eb; }

/* Footer */
.footer-divider { border-top: 1px solid #f3f4f6; margin-bottom: 0; transition: border-color 0.3s; }
.footer-grid {
  display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 2rem; padding: 2.5rem 0 1.5rem;
}
.footer-brand-name { font-size: 16px; font-weight: 600; color: #111827; margin-bottom: 8px; }
.footer-brand-desc { font-size: 13px; color: #6b7280; line-height: 1.7; max-width: 220px; }
.footer-badges { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 1rem; }
.f-badge {
  font-size: 11px; background: #f9fafb; color: #6b7280;
  border: 1px solid #e5e7eb; border-radius: 20px; padding: 3px 10px;
  transition: all 0.3s;
}
.footer-col-title { font-size: 13px; font-weight: 600; color: #111827; margin-bottom: 12px; }
.footer-link { display: block; font-size: 13px; color: #6b7280; margin-bottom: 8px; text-decoration: none; transition: color 0.2s; }
.footer-link:hover { color: #2563eb; }
.footer-bottom {
  border-top: 1px solid #f3f4f6; padding: 1rem 0;
  display: flex; justify-content: space-between;
  align-items: center; flex-wrap: wrap; gap: 8px;
  transition: border-color 0.3s;
}
.footer-copy { font-size: 12px; color: #9ca3af; }
.footer-tags { display: flex; gap: 8px; }

/* ==========================================================================
   DARK MODE STYLES (Background Black, Text White)
   ========================================================================== */
.dark .contact-page-wrapper {
  background: #000000;
}

.dark .contact-page {
  color: #ffffff;
}

.dark .hero h1 { color: #ffffff; }
.dark .hero p { color: #9ca3af; }
.dark .badge { background: #111827; color: #60a5fa; border: 1px solid #1f2937; }

.dark .card, 
.dark .map-card {
  background: #0b0b0c; 
  border-color: #1f2937;
}
.dark .brand-name,
.dark .map-header,
.dark .form-title,
.dark .success-title {
  color: #ffffff;
}
.dark .brand-sub,
.dark .form-sub,
.dark .success-sub {
  color: #9ca3af;
}

.dark .info-row { border-color: #1f2937; }
.dark .info-icon { background: #111827; color: #60a5fa; }
.dark .info-label { color: #9ca3af; }
.dark .info-val { color: #ffffff; }

.dark .social-btn { border-color: #374151; color: #9ca3af; }
.dark .social-btn:hover { border-color: #60a5fa; color: #60a5fa; }
.dark .map-header { border-color: #1f2937; }
.dark .map-header .ti { color: #60a5fa; }

.dark .form-field label { color: #9ca3af; }
.dark .form-field input,
.dark .form-field select,
.dark .form-field textarea {
  background: #121214;
  border-color: #374151;
  color: #ffffff;
}
.dark .form-field input:focus,
.dark .form-field select:focus,
.dark .form-field textarea:focus {
  border-color: #60a5fa;
}
.dark .form-field select option {
  background: #121214;
  color: #ffffff;
}

.dark .submit-btn { background: #2563eb; color: #ffffff; }
.dark .submit-btn:hover { background: #3b82f6; }
.dark .success-icon { background: #111827; }
.dark .reset-btn { border-color: #374151; color: #ffffff; }
.dark .reset-btn:hover { border-color: #60a5fa; color: #60a5fa; }

.dark .footer-divider,
.dark .footer-bottom {
  border-color: #1f2937;
}
.dark .footer-brand-name,
.dark .footer-col-title {
  color: #ffffff;
}
.dark .footer-brand-desc,
.dark .footer-link {
  color: #9ca3af;
}
.dark .footer-link:hover {
  color: #60a5fa;
}
.dark .f-badge {
  background: #111827;
  color: #9ca3af;
  border-color: #1f2937;
}
.dark .footer-copy { color: #4b5563; }

@media (max-width: 768px) {
  .main-grid { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 480px) {
  .footer-grid { grid-template-columns: 1fr; }
  .form-row-2 { grid-template-columns: 1fr; }
}
</style>