<template>
  <div :class="['service-page transition-colors duration-300', isDarkMode ? 'dark-mode' : '']">

    <section class="hero">
      <span class="badge">Our Services</span>
      <h1>What We Offer</h1>
      <p>From custom PC builds to tech support and repairs — PC Universe has you covered at every step.</p>
    </section>

    <section class="services-grid">
      <div
        v-for="service in services"
        :key="service.title"
        class="service-card"
      >
        <div class="icon-wrap" v-html="isDarkMode ? service.iconDark : service.icon"></div>
        <div class="card-title">{{ service.title }}</div>
        <div class="card-desc">{{ service.desc }}</div>
        <button class="card-link">
          Learn more
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </button>
      </div>
    </section>

    <section class="how-it-works">
      <div class="section-header">
        <span class="badge">Process</span>
        <h2>How it works</h2>
      </div>
      <div class="steps-row">
        <template v-for="(step, i) in steps" :key="step.title">
          <div class="step">
            <div class="step-num">{{ i + 1 }}</div>
            <div>
              <div class="step-title">{{ step.title }}</div>
              <div class="step-desc">{{ step.desc }}</div>
            </div>
          </div>
          <div v-if="i < steps.length - 1" class="step-divider" />
        </template>
      </div>
    </section>

    <section class="faq">
      <div class="section-header">
        <span class="badge">FAQ</span>
        <h2>Common questions</h2>
      </div>
      <div class="faq-list">
        <div
          v-for="(faq, i) in faqs"
          :key="i"
          class="faq-item"
          :class="{ open: openFaq === i }"
          @click="toggleFaq(i)"
        >
          <div class="faq-q">
            <span>{{ faq.q }}</span>
            <div class="faq-right">
              <span class="faq-tag">{{ faq.tag }}</span>
              <svg class="faq-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
            </div>
          </div>
          <div class="faq-a" v-show="openFaq === i">{{ faq.a }}</div>
        </div>
      </div>
    </section>

    <section class="cta-strip">
      <div class="cta-text">
        <div class="cta-title">Ready to power up?</div>
        <div class="cta-sub">Talk to an advisor or book a service today.</div>
      </div>
      <div class="cta-actions">
        <button class="cta-primary" @click="showBooking = true">Book a service →</button>
        <button class="cta-secondary">Contact us</button>
      </div>
    </section>

    <div class="modal-backdrop" v-if="showBooking" @click.self="showBooking = false">
      <div class="modal">
        <button class="modal-close" @click="showBooking = false">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <div v-if="!bookingConfirmed">
          <div class="modal-header">
            <div class="modal-icon-wrap">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" :stroke="isDarkMode ? '#60a5fa' : '#2563eb'" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            </div>
            <div>
              <div class="modal-title">Book a service</div>
              <div class="modal-sub">PC Universe — fill in the details below</div>
            </div>
          </div>

          <div class="form-section-label">1. Select a service</div>
          <div class="service-opts">
            <div
              v-for="opt in serviceOpts"
              :key="opt.name"
              class="service-opt"
              :class="{ selected: selectedService === opt.name }"
              @click="selectedService = opt.name; selectedPrice = opt.price"
            >
              <div class="opt-icon" v-html="isDarkMode ? opt.iconDark : opt.icon"></div>
              <div class="opt-name">{{ opt.name }}</div>
              <div class="opt-price">{{ opt.price }}</div>
            </div>
          </div>

          <div class="form-section-label">2. Pick a date & time</div>
          <div class="form-field">
            <label class="form-label">Date</label>
            <input v-model="bookingDate" type="text" placeholder="e.g. June 3, 2026" class="form-input" />
          </div>
          <div class="time-grid">
            <div
              v-for="slot in timeSlots"
              :key="slot.time"
              class="time-slot"
              :class="{ selected: selectedTime === slot.time, unavail: !slot.available }"
              @click="slot.available && (selectedTime = slot.time)"
            >{{ slot.time }}</div>
          </div>

          <div class="form-section-label">3. Your details</div>
          <div class="form-row">
            <div class="form-field">
              <label class="form-label">Full name</label>
              <input v-model="bookingName" type="text" placeholder="Your name" class="form-input" />
            </div>
            <div class="form-field">
              <label class="form-label">Phone</label>
              <input v-model="bookingPhone" type="tel" placeholder="+1 555 000 0000" class="form-input" />
            </div>
          </div>
          <div class="form-field">
            <label class="form-label">Email</label>
            <input v-model="bookingEmail" type="email" placeholder="you@email.com" class="form-input" />
          </div>
          <div class="form-field">
            <label class="form-label">Notes (optional)</label>
            <textarea v-model="bookingNotes" placeholder="Describe your issue or requirements..." class="form-input form-textarea"></textarea>
          </div>

          <div class="form-section-label">Summary</div>
          <div class="summary">
            <div class="summary-row"><span>Service</span><span>{{ selectedService }}</span></div>
            <div class="summary-row"><span>Time</span><span>{{ selectedTime }}</span></div>
            <div class="summary-row"><span>Starting price</span><span>{{ selectedPrice }}</span></div>
          </div>

          <p v-if="formError" class="form-error">{{ formError }}</p>
          <button class="submit-btn" @click="confirmBooking">Confirm booking</button>
        </div>

        <div v-else class="confirm-screen">
          <div class="confirm-icon">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" :stroke="isDarkMode ? '#60a5fa' : '#2563eb'" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <div class="confirm-title">Booking confirmed!</div>
          <div class="confirm-sub">We'll send a confirmation to your email. A technician will be in touch shortly.</div>
          <button class="submit-btn" style="max-width:200px;margin:0 auto;" @click="showBooking = false; bookingConfirmed = false">Done</button>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import { defineComponent, ref } from 'vue'
import { useDarkMode } from '../composables/useDarkMode'

const svgCpu = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`
const svgCpuDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`

const svgTool = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
const svgToolDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`

const svgHeadset = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`
const svgHeadsetDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`

const svgTruck = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`
const svgTruckDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`

const svgShield = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`
const svgShieldDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`

const svgTag = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`
const svgTagDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`

const svgRefresh = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" stroke-width="1.8"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`
const svgRefreshDark = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" stroke-width="1.8"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`

export default defineComponent({
  name: 'ServicePage',

  setup() {
    const { isDarkMode } = useDarkMode()
    const openFaq = ref(null)
    const showBooking = ref(false)
    const bookingConfirmed = ref(false)
    const formError = ref('')

    const selectedService = ref('Custom PC Build')
    const selectedPrice = ref('From $149')
    const selectedTime = ref('9:00 AM')
    const bookingDate = ref('')
    const bookingName = ref('')
    const bookingPhone = ref('')
    const bookingEmail = ref('')
    const bookingNotes = ref('')

    const services = [
      { title: 'Custom PC Builds', desc: 'Hand-assembled gaming and workstation rigs tailored to your specs and budget.', icon: svgCpu, iconDark: svgCpuDark },
      { title: 'PC Repair & Upgrade', desc: 'Hardware diagnostics, component upgrades, and fast turnaround repairs.', icon: svgTool, iconDark: svgToolDark },
      { title: 'Tech Support', desc: 'Remote and in-store support for software issues, drivers, and OS troubleshooting.', icon: svgHeadset, iconDark: svgHeadsetDark },
      { title: 'Fast Delivery', desc: 'Same-day and next-day delivery available on all in-stock products nationwide.', icon: svgTruck, iconDark: svgTruckDark },
      { title: 'Warranty & Returns', desc: '2-year warranty on builds. Hassle-free returns within 30 days on any product.', icon: svgShield, iconDark: svgShieldDark },
      { title: 'Trade-In Program', desc: 'Trade in your old components or full rig for credit towards your next upgrade.', icon: svgTag, iconDark: svgTagDark },
    ]

    const serviceOpts = [
      { name: 'Custom PC Build', price: 'From $149', icon: svgCpu, iconDark: svgCpuDark },
      { name: 'PC Repair',       price: 'From $49',  icon: svgTool, iconDark: svgToolDark },
      { name: 'Tech Support',    price: 'From $29',  icon: svgHeadset, iconDark: svgHeadsetDark },
      { name: 'Upgrade',           price: 'From $39',  icon: svgRefresh, iconDark: svgRefreshDark },
    ]

    const timeSlots = [
      { time: '9:00 AM',  available: true  },
      { time: '10:00 AM', available: true  },
      { time: '11:00 AM', available: true  },
      { time: '12:00 PM', available: false },
      { time: '1:00 PM',  available: true  },
      { time: '2:00 PM',  available: true  },
      { time: '3:00 PM',  available: false },
      { time: '4:00 PM',  available: true  },
    ]

    const steps = [
      { title: 'Choose a service', desc: 'Browse our offerings or talk to an advisor to find the right fit.' },
      { title: 'Book or order',    desc: 'Schedule a repair, configure a build, or place your product order online.' },
      { title: 'We get to work',   desc: 'Our technicians handle everything with real-time status updates.' },
      { title: 'Delivered or picked up', desc: 'Receive your gear or collect in-store — fully tested and ready to go.' },
    ]

    const faqs = [
      { q: 'How long does a custom PC build take?', tag: 'Builds',   a: 'Most custom builds are completed within 3–5 business days depending on parts availability. Rush builds can be arranged for an additional fee.' },
      { q: 'Do you offer remote tech support?',     tag: 'Support',  a: 'Yes — remote support sessions are available Monday to Saturday, 9am–6pm. Book a slot on the Contact page.' },
      { q: 'What does the warranty cover?',         tag: 'Warranty', a: 'Our 2-year warranty covers manufacturing defects and hardware failures. Accidental damage is not included but can be added via our protection plan.' },
    ]

    function toggleFaq(i) {
      openFaq.value = openFaq.value === i ? null : i
    }

    function confirmBooking() {
      if (!bookingName.value || !bookingEmail.value || !bookingDate.value) {
        formError.value = 'Please fill in your name, email, and preferred date.'
        return
      }
      formError.value = ''
      bookingConfirmed.value = true
    }

    return {
      isDarkMode, openFaq, toggleFaq,
      showBooking, bookingConfirmed, formError,
      services, serviceOpts, steps, faqs, timeSlots,
      selectedService, selectedPrice, selectedTime,
      bookingDate, bookingName, bookingPhone, bookingEmail, bookingNotes,
      confirmBooking,
    }
  },
})
</script>

<style scoped>
/* ==========================================================================
   Light Mode (Default Styles)
   ========================================================================== */
.service-page {
  font-family: 'Segoe UI', system-ui, sans-serif;
  max-width: 100%;
  margin: 0;
  padding: 3rem 1.5rem;
  color: #1e293b;
  background-color: #ffffff; 
}

.badge {
  display: inline-block;
  background: #eff6ff;
  color: #2563eb;
  font-size: 11px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero { text-align: center; margin-bottom: 2.5rem; }
.hero h1 { font-size: 32px; font-weight: 600; margin: 10px 0 8px; color: #0f172a; }
.hero p { font-size: 15px; color: #64748b; max-width: 480px; margin: 0 auto; line-height: 1.7; }

.services-grid { 
  display: grid; 
  grid-template-columns: repeat(3, 1fr); 
  gap: 20px; 
  margin: 0 auto 3rem auto;
  max-width: 1200px;
}

.service-card { 
  background: #ffffff; 
  border: 1px solid #e2e8f0; 
  border-radius: 12px; 
  padding: 1.75rem; 
  cursor: pointer; 
  transition: border-color 0.2s, box-shadow 0.2s; 
}
.service-card:hover { 
  border-color: #3b82f6; 
  box-shadow: 0 4px 20px rgba(0,0,0,0.05); 
}

.icon-wrap { 
  width: 44px; 
  height: 44px; 
  border-radius: 10px; 
  background: #eff6ff; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  margin-bottom: 20px; 
}

.card-title { font-size: 16px; font-weight: 600; color: #0f172a; margin-bottom: 8px; }
.card-desc { font-size: 13.5px; color: #64748b; line-height: 1.6; margin-bottom: 16px; }
.card-link { 
  background: none; 
  border: none; 
  padding: 0; 
  font-size: 13.5px; 
  font-weight: 600; 
  color: #2563eb; 
  display: flex; 
  align-items: center; 
  gap: 6px; 
  cursor: pointer; 
}

.section-header { text-align: center; margin-bottom: 1.5rem; }
.section-header h2 { font-size: 24px; font-weight: 600; margin-top: 8px; color: #0f172a; }

.how-it-works { margin-bottom: 3rem; }
.steps-row { display: flex; align-items: flex-start; gap: 12px; flex-wrap: wrap; max-width: 1200px; margin: 0 auto; }
.step { flex: 1; min-width: 130px; display: flex; gap: 12px; align-items: flex-start; }
.step-num { width: 32px; height: 32px; border-radius: 50%; background: #2563eb; color: #fff; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.step-title { font-size: 14px; font-weight: 600; color: #0f172a; }
.step-desc { font-size: 13px; color: #64748b; margin-top: 3px; line-height: 1.5; }
.step-divider { flex: 1; height: 1px; background: #e2e8f0; margin-top: 16px; min-width: 20px; }

.faq { max-width: 800px; margin: 0 auto 3rem auto; }
.faq-item { border-bottom: 1px solid #e2e8f0; padding: 14px 0; cursor: pointer; }
.faq-q { font-size: 14px; font-weight: 600; color: #1e293b; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.faq-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.faq-tag { font-size: 11px; background: #f1f5f9; color: #64748b; border-radius: 20px; padding: 3px 10px; }
.faq-chevron { transition: transform 0.2s; color: #64748b; }
.faq-a { font-size: 13px; color: #64748b; margin-top: 10px; line-height: 1.7; }

.cta-strip { background: #1e3a8a; border-radius: 14px; padding: 2rem 1.75rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; max-width: 1200px; margin: 0 auto; }
.cta-title { font-size: 18px; font-weight: 600; color: #fff; margin-bottom: 4px; }
.cta-sub { color: #93c5fd; font-size: 13px; }
.cta-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.cta-primary { background: #fff; color: #1e3a8a; font-size: 13px; font-weight: 600; padding: 10px 22px; border-radius: 20px; border: none; cursor: pointer; }
.cta-primary:hover { background: #e8f0fe; }
.cta-secondary { background: transparent; border: 1px solid rgba(255,255,255,0.4); color: #fff; font-size: 13px; font-weight: 500; padding: 10px 22px; border-radius: 20px; cursor: pointer; }
.cta-secondary:hover { background: rgba(255,255,255,0.1); }

.modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 999; padding: 1rem; }
.modal { background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 1.75rem; width: 100%; max-width: 520px; max-height: 90vh; overflow-y: auto; position: relative; }
.modal-close { position: absolute; top: 14px; right: 14px; background: #f1f5f9; border: none; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #64748b; }
.modal-close:hover { background: #e2e8f0; }
.modal-header { display: flex; align-items: center; gap: 12px; margin-bottom: 1.25rem; }
.modal-icon-wrap { width: 40px; height: 40px; border-radius: 50%; background: #eff6ff; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.modal-title { font-size: 16px; font-weight: 600; color: #0f172a; }
.modal-sub { font-size: 12px; color: #64748b; }

.form-section-label { font-size: 11px; font-weight: 600; color: #64748b; text-transform: uppercase; letter-spacing: 0.07em; margin: 16px 0 10px; }
.service-opts { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 4px; }
.service-opt { border-color: #e2e8f0; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; cursor: pointer; transition: border-color 0.15s, background 0.15s; }
.service-opt.selected { border-color: #2563eb; background: #f8fafc; }
.service-opt:hover:not(.selected) { border-color: #cbd5e1; }
.opt-name { font-size: 13px; font-weight: 600; color: #0f172a; }
.opt-price { font-size: 11px; color: #64748b; margin-top: 2px; }

.form-field { margin-bottom: 12px; }
.form-label { display: block; font-size: 12px; color: #64748b; margin-bottom: 5px; }
.form-input { width: 100%; font-size: 14px; padding: 9px 12px; border-radius: 8px; outline: none; background: #ffffff; border: 1px solid #cbd5e1; color: #0f172a; }
.form-input:focus { border-color: #2563eb; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

.time-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 4px; }
.time-slot { border: 1px solid #e2e8f0; color: #334155; border-radius: 8px; padding: 7px 4px; font-size: 12px; text-align: center; cursor: pointer; transition: border-color 0.15s; }
.time-slot.selected { border-color: #2563eb; background: #f1f5f9; color: #2563eb; font-weight: 600; }
.time-slot.unavail { background: #f8fafc; color: #cbd5e1; cursor: default; }

.summary { margin-bottom: 14px; }
.summary-row { display: flex; justify-content: space-between; font-size: 13px; padding: 6px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; }
.summary-row span:last-child { color: #0f172a; font-weight: 600; }

.form-error { font-size: 13px; color: #ef4444; margin-bottom: 10px; }
.submit-btn { width: 100%; background: #2563eb; color: #fff; border: none; border-radius: 20px; padding: 12px; font-size: 14px; font-weight: 600; cursor: pointer; display: block; }
.submit-btn:hover { background: #1d4ed8; }

.confirm-screen { text-align: center; padding: 1.5rem 1rem; display: flex; flex-direction: column; gap: 12px; }
.confirm-icon { width: 60px; height: 60px; border-radius: 50%; background: #f0fdf4; display: flex; align-items: center; justify-content: center; margin: 0 auto; }
.confirm-title { font-size: 20px; font-weight: 600; color: #16a34a; }
.confirm-sub { font-size: 14px; color: #64748b; line-height: 1.6; max-width: 300px; margin: 0 auto; }

/* ==========================================================================
   Dark Mode Specific Overrides (.dark-mode)
   ========================================================================== */
.service-page.dark-mode {
  color: #e2e8f0;
  background-color: #0b1329;
}
.service-page.dark-mode .badge {
  background: #1c2541;
  color: #60a5fa;
}
.service-page.dark-mode .hero h1 { color: #ffffff; }
.service-page.dark-mode .hero p { color: #94a3b8; }
.service-page.dark-mode .service-card {
  background: #131a31;
  border-color: #1c2541;
}
.service-page.dark-mode .service-card:hover {
  border-color: #3b82f6;
  box-shadow: 0 4px 20px rgba(0,0,0,0.35);
}
.service-page.dark-mode .icon-wrap {
  background: #1c2541;
}
.service-page.dark-mode .card-title { color: #ffffff; }
.service-page.dark-mode .card-desc { color: #94a3b8; }
.service-page.dark-mode .card-link { color: #3b82f6; }
.service-page.dark-mode .section-header h2 { color: #ffffff; }
.service-page.dark-mode .step-num { background: #3b82f6; color: #ffffff; }
.service-page.dark-mode .step-title { color: #f8fafc; }
.service-page.dark-mode .step-desc { color: #94a3b8; }
.service-page.dark-mode .step-divider { background: #1c2541; }
.service-page.dark-mode .faq-item { border-color: #1c2541; }
.service-page.dark-mode .faq-q { color: #f1f5f9; }
.service-page.dark-mode .faq-tag { background: #1c2541; color: #94a3b8; }
.service-page.dark-mode .faq-chevron { color: #9ca3af; }
.service-page.dark-mode .faq-a { color: #94a3b8; }
.service-page.dark-mode .cta-strip { background: #0b1329; border-color: rgba(255,255,255,0.1); }
.service-page.dark-mode .cta-title { color: #ffffff; }
.service-page.dark-mode .cta-sub { color: #93c5fd; }
.service-page.dark-mode .cta-primary { background: #ffffff; color: #1c2541; }
.service-page.dark-mode .cta-primary:hover { background: #e8f0fe; }
.service-page.dark-mode .cta-secondary { border-color: rgba(255,255,255,0.4); color: #ffffff; }
.service-page.dark-mode .cta-secondary:hover { background: rgba(255,255,255,0.1); }
.service-page.dark-mode .modal-backdrop { background: rgba(0,0,0,0.7); }
.service-page.dark-mode .modal { background: #131a31; border-color: #1c2541; }
.service-page.dark-mode .modal-close { background: #1c2541; color: #94a3b8; }
.service-page.dark-mode .modal-close:hover { background: #29324e; }
.service-page.dark-mode .modal-icon-wrap { background: #1c2541; }
.service-page.dark-mode .modal-title { color: #ffffff; }
.service-page.dark-mode .modal-sub { color: #94a3b8; }
.service-page.dark-mode .form-section-label { color: #9ca3af; }
.service-page.dark-mode .service-opt { border-color: #1c2541; background: #131a31; }
.service-page.dark-mode .service-opt.selected { border-color: #3b82f6; background: #1c2541; }
.service-page.dark-mode .service-opt:hover:not(.selected) { border-color: #29324e; }
.service-page.dark-mode .opt-name { color: #ffffff; }
.service-page.dark-mode .opt-price { color: #94a3b8; }
.service-page.dark-mode .form-label { color: #94a3b8; }
.service-page.dark-mode .form-input { background: #0b1329; border-color: #1c2541; color: #f1f5f9; }
.service-page.dark-mode .form-input:focus { border-color: #3b82f6; }
.service-page.dark-mode .time-slot { border-color: #1c2541; color: #e2e8f0; }
.service-page.dark-mode .time-slot.selected { border-color: #3b82f6; background: #1c2541; color: #60a5fa; }
.service-page.dark-mode .time-slot.unavail { background: #131a31; color: #475569; }
.service-page.dark-mode .summary-row { border-color: #1c2541; color: #94a3b8; }
.service-page.dark-mode .summary-row span:last-child { color: #ffffff; }
.service-page.dark-mode .form-error { color: #f87171; }
.service-page.dark-mode .submit-btn { background: #3b82f6; }
.service-page.dark-mode .submit-btn:hover { background: #2563eb; }
.service-page.dark-mode .confirm-icon { background: #1c2541; }
.service-page.dark-mode .confirm-title { color: #ffffff; }
.service-page.dark-mode .confirm-sub { color: #94a3b8; }

/* ==========================================================================
   Responsive Breakpoints
   ========================================================================== */
@media (max-width: 992px) {
  .services-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 640px) {
  .steps-row { flex-direction: column; }
  .step-divider { display: none; }
  .cta-strip { flex-direction: column; align-items: flex-start; }
  .services-grid { grid-template-columns: 1fr; }
  .service-opts { grid-template-columns: 1fr 1fr; }
  .form-row { grid-template-columns: 1fr; }
}
</style>