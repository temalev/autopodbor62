<script setup lang="ts">
import { CASES } from '../utils/cases'
import { sendLead } from '../utils/lead'
import {
  SITE_URL,
  breadcrumbJsonLd,
  jsonLdScript,
} from '../utils/schema'

const relatedServices = [
  {
    to: '/podbor',
    title: 'Подбор под ключ',
    description: 'Найдём, проверим и оформим машину под ваш бюджет — как в кейсах выше.',
  },
  {
    to: '/import',
    title: 'Импорт из Кореи, Китая и Японии',
    description: 'Когда в России за эти деньги только старше и с пробегом — везём из-за рубежа.',
  },
  {
    to: '/proverka',
    title: 'Разовая проверка',
    description: 'Уже нашли вариант сами? Проверим перед сделкой и дадим заключение эксперта.',
  },
]

const { app: { baseURL } } = useRuntimeConfig()
const base = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL

const PAGE_URL = `${SITE_URL}/kejsy/`
const PAGE_TITLE = 'Кейсы автоподбора в Рязани — Автоподбор 62'
const PAGE_DESCRIPTION =
  'Реальные подборы Автоподбор 62: Tucson, Jetta, X-Trail и Octavia с рынка РФ, Audi A3 и BMW X4 из Китая и Кореи — задача, срок поиска и цена покупки.'
const PAGE_OG_IMAGE = `${SITE_URL}/images/cases/hyundai-tucson-2020.webp`

useHead({
  title: PAGE_TITLE,
  meta: [
    { name: 'description', content: PAGE_DESCRIPTION },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: PAGE_TITLE },
    { property: 'og:description', content: PAGE_DESCRIPTION },
    { property: 'og:image', content: PAGE_OG_IMAGE },
    { property: 'og:image:type', content: 'image/webp' },
    { name: 'twitter:image', content: PAGE_OG_IMAGE },
  ],
  link: [{ rel: 'canonical', href: PAGE_URL }],
  script: [
    jsonLdScript(
      breadcrumbJsonLd([
        { name: 'Главная', url: `${SITE_URL}/` },
        { name: 'Кейсы', url: PAGE_URL },
      ]),
      'ld-kejsy-breadcrumbs',
    ),
  ],
})

const phoneRaw = ref('')
const leadStatus = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const leadError = ref('')

function phoneDisplay(raw: string): string {
  if (!raw) return ''
  let r = '+7'
  if (raw.length > 0) r += ' (' + raw.slice(0, 3)
  if (raw.length > 3) r += ') ' + raw.slice(3, 6)
  if (raw.length > 6) r += '-' + raw.slice(6, 8)
  if (raw.length > 8) r += '-' + raw.slice(8, 10)
  return r
}

function handlePhoneInput(e: Event) {
  const input = e.target as HTMLInputElement
  let digits = input.value.replace(/\D/g, '')
  if (digits.startsWith('7') || digits.startsWith('8')) digits = digits.slice(1)
  phoneRaw.value = digits.slice(0, 10)
  input.value = phoneDisplay(phoneRaw.value)
}

function handlePhoneKeydown(e: KeyboardEvent) {
  if (e.key === 'Backspace') {
    e.preventDefault()
    phoneRaw.value = phoneRaw.value.slice(0, -1)
    const input = e.target as HTMLInputElement
    input.value = phoneDisplay(phoneRaw.value)
  }
}

async function submitLead(e: Event) {
  const form = e.target as HTMLFormElement | null
  if (!form) return

  leadStatus.value = 'sending'
  leadError.value = ''

  const fd = new FormData(form)
  const name = String(fd.get('name') || '').trim()
  const phone = String(fd.get('phone') || '').trim()

  const res = await sendLead({ name, phone, source: 'kejsy' })
  if (res.ok) {
    leadStatus.value = 'sent'
    form.reset()
    phoneRaw.value = ''
    return
  }

  leadStatus.value = 'error'
  leadError.value = 'error' in res ? res.error : 'Ошибка отправки'
}
</script>

<template>
  <div class="kejsy-page">
    <div class="kejsy-page__hero">
      <div class="kejsy-page__hero-bg">
        <img :src="`${base}/images/office.webp`" alt="Офис Автоподбор 62 на Грибоедова, 8Б в Рязани" width="1050" height="1400" fetchpriority="high" decoding="async" class="kejsy-page__hero-img" />
        <div class="kejsy-page__hero-overlay" />
      </div>
      <div class="kejsy-page__hero-content">
        <NuxtLink to="/" class="kejsy-page__back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          На главную
        </NuxtLink>
        <p class="kejsy-page__label">Кейсы</p>
        <h1 class="kejsy-page__title">Кейсы автоподбора: что нашли и за сколько</h1>
        <p class="kejsy-page__lead">Последние подборы и привозы — с задачей клиента, найденной машиной, сроком поиска и ценой покупки. Все цифры — по итогам реальных сделок.</p>
      </div>
    </div>

    <CaseCards :items="CASES" />

    <section class="kejsy-page__section">
      <div class="kejsy-page__container">
        <div class="kejsy-page__cta">
          <h2 class="kejsy-page__h2">Подберём автомобиль под ваш бюджет</h2>
          <p class="kejsy-page__cta-text">Оставьте номер — обсудим задачу, сроки и реальные варианты на рынке РФ или под заказ из Кореи, Китая и Японии.</p>
          <form class="kejsy-page__form" @submit.prevent="submitLead">
            <div class="kejsy-page__form-fields">
              <input type="text" class="kejsy-page__form-input" name="name" placeholder="Ваше имя" autocomplete="name" required minlength="2" />
              <input type="tel" class="kejsy-page__form-input" name="phone" placeholder="+7 (___) ___-__-__" autocomplete="tel" required pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}" title="Введите телефон полностью: +7 (999) 999-99-99" @input="handlePhoneInput" @keydown="handlePhoneKeydown" />
            </div>
            <button type="submit" class="kejsy-page__form-btn" :disabled="leadStatus === 'sending'">
              {{ leadStatus === 'sending' ? 'Отправляем…' : 'Оставить заявку на подбор' }}
            </button>
            <p v-if="leadStatus === 'sent'" class="kejsy-page__form-hint">Заявка отправлена. Перезвоним в ближайшее время.</p>
            <p v-else-if="leadStatus === 'error'" class="kejsy-page__form-hint kejsy-page__form-hint--error">Не удалось отправить заявку. {{ leadError }}</p>
          </form>
          <QuickContacts />
        </div>
      </div>
    </section>

    <RelatedServices :items="relatedServices" heading="Хотите так же?" subheading="Расскажите о бюджете и задаче — подберём под вас" />
  </div>
</template>

<style scoped lang="scss">
.kejsy-page {
  padding-top: 0;
  min-height: 100vh;
}

.kejsy-page__hero {
  position: relative;
  // Потолок в px — см. комментарий у hero на главной (Googlebot и vh).
  min-height: min(60vh, 640px);
  display: flex;
  align-items: flex-end;
  padding: 120px 24px 64px;

  @media (max-width: 768px) {
    min-height: min(55vh, 520px);
    padding: 100px 20px 48px;
  }
}

.kejsy-page__hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.kejsy-page__hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.kejsy-page__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.95) 100%);
}

.kejsy-page__hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  color: #fff;
}

.kejsy-page__back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  margin-bottom: 24px;
  transition: color 0.2s ease;

  &:hover {
    color: var(--color-accent);
  }
}

.kejsy-page__label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  margin: 0 0 12px;
}

.kejsy-page__title {
  font-size: clamp(28px, 4.5vw, 42px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin: 0 0 16px;
}

.kejsy-page__lead {
  font-size: 17px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.55;
  margin: 0;
}

.kejsy-page__section {
  padding: 56px 24px 72px;

  @media (max-width: 720px) {
    padding: 40px 20px 56px;
  }
}

.kejsy-page__container {
  max-width: 800px;
  margin: 0 auto;
}

.kejsy-page__cta {
  padding: 36px;
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);

  @media (max-width: 560px) {
    padding: 24px 20px;
  }
}

.kejsy-page__h2 {
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 800;
  color: var(--color-dark);
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0 0 10px;
}

.kejsy-page__cta-text {
  font-size: 16px;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0 0 24px;
}

.kejsy-page__form-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
}

.kejsy-page__form-input {
  width: 100%;
  padding: 14px 18px;
  font-size: 15px;
  font-family: inherit;
  color: var(--color-dark);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &::placeholder {
    color: var(--color-text-muted);
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent-soft);
  }
}

.kejsy-page__form-btn {
  width: 100%;
  padding: 16px 24px;
  font-size: 16px;
  font-weight: 700;
  font-family: inherit;
  color: #fff;
  background: var(--color-accent);
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  box-shadow: 0 4px 16px rgba(249, 115, 22, 0.35);

  &:hover {
    background: var(--color-accent-hover);
    box-shadow: 0 6px 24px rgba(249, 115, 22, 0.45);
    transform: translateY(-2px);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.72;
    transform: none;
  }
}

.kejsy-page__form-hint {
  margin: 10px 0 0;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.8);
}

.kejsy-page__form-hint--error {
  color: #b42318;
}
</style>
