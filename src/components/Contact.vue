<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const sent = ref(false)

const handleSubmit = () => {
  sent.value = true
  setTimeout(() => { sent.value = false }, 3500)
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="container">
      <div class="contact-grid">
        <!-- Info -->
        <div class="contact-info">
          <h2>{{ t.contact.title }}</h2>
          <div class="accent-line"></div>
          <p class="contact-sub">{{ t.contact.subtitle }}</p>

          <div class="contact-details">
            <div class="contact-item">
              <span class="contact-icon">✉</span>
              <div>
                <div class="contact-label">{{ t.contact.emailLabel }}</div>
                <a href="mailto:info@auraminerals.com">info@auraminerals.com</a>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">☎</span>
              <div>
                <div class="contact-label">{{ t.contact.phoneLabel }}</div>
                <a href="tel:+18005554646">+1 (800) 555-MINING</a>
              </div>
            </div>
            <div class="contact-item">
              <span class="contact-icon">◎</span>
              <div>
                <div class="contact-label">{{ t.contact.emailLabel.includes('Email') ? 'Headquarters' : 'Kantor Pusat' }}</div>
                <span style="color: var(--text-secondary); font-size: 0.92rem;">Perth, Western Australia</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="contact-form">
          <Transition name="fade-msg" mode="out-in">
            <div v-if="sent" class="success-msg" key="success">
              <span class="success-icon">✓</span>
              {{ t.contact.emailLabel.includes('Email') 
                ? 'Thank you! We\'ll be in touch shortly.'
                : 'Terima kasih! Kami akan segera menghubungi Anda.' }}
            </div>

            <form v-else key="form" @submit.prevent="handleSubmit" novalidate>
              <div class="form-group">
                <input
                  type="text"
                  :placeholder="t.contact.namePlaceholder"
                  class="form-input"
                  required
                  autocomplete="name"
                />
              </div>
              <div class="form-group">
                <input
                  type="email"
                  :placeholder="t.contact.emailPlaceholder"
                  class="form-input"
                  required
                  autocomplete="email"
                />
              </div>
              <div class="form-group">
                <textarea
                  :placeholder="t.contact.messagePlaceholder"
                  rows="5"
                  class="form-input"
                  required
                ></textarea>
              </div>
              <button type="submit" class="btn submit-btn">{{ t.contact.sendBtn }}</button>
            </form>
          </Transition>
        </div>
      </div>
    </div>
  </section>

  <footer class="footer">
    <div class="container footer-inner">
      <p>© 2026 AuraMinerals Group. {{ t.footer.rights }}</p>
      <div class="footer-links">
        <a href="#">{{ t.contact.emailLabel.includes('Email') ? 'Privacy Policy' : 'Kebijakan Privasi' }}</a>
        <a href="#">{{ t.contact.emailLabel.includes('Email') ? 'Terms of Use' : 'Syarat Penggunaan' }}</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.contact {
  background-color: var(--bg-primary);
  padding-bottom: 3rem;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.accent-line {
  width: 60px;
  height: 4px;
  background-color: var(--accent-gold);
  margin-bottom: 1.5rem;
}

.contact-sub {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
}

/* Contact detail items */
.contact-details {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.contact-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.contact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 8px;
  background: rgba(255, 179, 0, 0.1);
  border: 1px solid rgba(255, 179, 0, 0.25);
  color: var(--accent-gold);
  font-size: 1rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.contact-label {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-secondary);
  margin-bottom: 0.2rem;
}

/* Form */
.contact-form {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 2rem;
}

.form-group { margin-bottom: 1rem; }

.form-input {
  width: 100%;
  padding: 0.9rem 1rem;
  background-color: var(--input-bg);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  font-family: var(--font-main);
  font-size: 0.95rem;
  border-radius: 6px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  resize: vertical;
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-gold);
  box-shadow: 0 0 0 3px rgba(255, 179, 0, 0.1);
}

.form-input::placeholder { color: var(--text-secondary); opacity: 0.7; }

.submit-btn { width: 100%; margin-top: 0.5rem; }

/* Success message */
.success-msg {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  background: rgba(76, 175, 80, 0.1);
  border: 1px solid rgba(76, 175, 80, 0.3);
  border-radius: 8px;
  color: #4caf50;
  font-weight: 600;
  font-size: 1rem;
  min-height: 160px;
  justify-content: center;
  text-align: center;
}

.success-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(76, 175, 80, 0.2);
  border: 2px solid #4caf50;
  font-size: 1rem;
  flex-shrink: 0;
}

.fade-msg-enter-active, .fade-msg-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; }
.fade-msg-enter-from, .fade-msg-leave-to { opacity: 0; transform: translateY(8px); }

/* Footer */
.footer {
  background-color: var(--bg-secondary);
  padding: 1.75rem 0;
  border-top: 1px solid var(--border-color);
}

.footer-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer p {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-links a {
  color: var(--text-secondary);
  font-size: 0.85rem;
  transition: color 0.2s ease;
}

.footer-links a:hover { color: var(--accent-gold); }

@media (max-width: 768px) {
  .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
  .footer-inner { flex-direction: column; text-align: center; }
}
</style>
