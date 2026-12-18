<script setup lang="ts">
import { casesBySlug } from '../utils/cases'
import { sendLead } from '../utils/lead'
import {
  SITE_URL,
  breadcrumbJsonLd,
  faqPageJsonLd,
  jsonLdScript,
  productJsonLd,
  serviceJsonLd,
} from '../utils/schema'
import type { FaqItem } from '../utils/schema'

export interface HighlightItem {
  title: string
  text: string
}

export interface ModelCard {
  brand: string
  models: string
  note: string
}

export interface StepItem {
  num: string
  title: string
  text: string
}

export interface RelatedItem {
  to: string
  title: string
  description: string
}

const props = defineProps<{
  slug: string
  countryName: string
  label: string
  title: string
  description: string
  h1: string
  lead: string
  heroImage: string
  heroAlt: string
  heroWidth: number
  heroHeight: number
  heroSrcset?: string
  serviceName: string
  serviceType: string
  offerDescription: string
  highlightsHeading: string
  highlightsIntro: string
  highlights: HighlightItem[]
  modelsHeading: string
  modelsIntro: string
  models: ModelCard[]
  stepsHeading: string
  stepsIntro: string
  steps: StepItem[]
  priceHeading: string
  priceIntro: string
  priceCaption: string
  priceNote: string
  customsNote: string
  caseSlugs?: string[]
  casesHeading?: string
  casesSubheading?: string
  ctaTitle: string
  ctaPlaceholder?: string
  leadSource: string
  faqItems: FaqItem[]
  relatedServices: RelatedItem[]
  relatedSubheading: string
}>()

const { app: { baseURL } } = useRuntimeConfig()
const base = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL

const SERVICE_PRICE = 150_000
const PAGE_URL = `${SITE_URL}/import/${props.slug}/`
const PAGE_OG_IMAGE = `${SITE_URL}${props.heroImage}`

const matchedCases = computed(() =>
  props.caseSlugs?.length ? casesBySlug(props.caseSlugs) : [],
)

useHead({
  title: props.title,
  meta: [
    { name: 'description', content: props.description },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: props.title },
    { property: 'og:description', content: props.description },
    { property: 'og:image', content: PAGE_OG_IMAGE },
    { property: 'og:image:type', content: 'image/webp' },
    { name: 'twitter:image', content: PAGE_OG_IMAGE },
  ],
  link: [{ rel: 'canonical', href: PAGE_URL }],
  script: [
    jsonLdScript(
      serviceJsonLd({
        name: props.serviceName,
        description: props.description,
        url: PAGE_URL,
        serviceType: props.serviceType,
        image: PAGE_OG_IMAGE,
        offer: {
          price: SERVICE_PRICE,
          description: props.offerDescription,
        },
      }),
      `ld-import-${props.slug}-service`,
    ),
    jsonLdScript(
      productJsonLd({
        name: props.serviceName,
        description: props.description,
        url: PAGE_URL,
        image: PAGE_OG_IMAGE,
        price: SERVICE_PRICE,
        offerDescription: props.offerDescription,
      }),
      `ld-import-${props.slug}-product`,
    ),
    jsonLdScript(
      breadcrumbJsonLd([
        { name: 'Главная', url: `${SITE_URL}/` },
        { name: 'Импорт из-за рубежа', url: `${SITE_URL}/import/` },
        { name: props.countryName, url: PAGE_URL },
      ]),
      `ld-import-${props.slug}-breadcrumbs`,
    ),
    jsonLdScript(faqPageJsonLd(props.faqItems), `ld-import-${props.slug}-faq`),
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
  const car = String(fd.get('car') || '').trim()

  const res = await sendLead({
    name,
    phone,
    car: car || undefined,
    source: props.leadSource,
  })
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
  <div class="country-page">
    <div class="country-page__hero">
      <div class="country-page__hero-bg">
        <img
          :src="`${base}${heroImage}`"
          :srcset="heroSrcset"
          :sizes="heroSrcset ? '100vw' : undefined"
          :alt="heroAlt"
          :width="heroWidth"
          :height="heroHeight"
          fetchpriority="high"
          decoding="async"
          class="country-page__hero-img"
        >
        <div class="country-page__hero-overlay" />
      </div>
      <div class="country-page__hero-content">
        <NuxtLink to="/import" class="country-page__back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Импорт из-за рубежа
        </NuxtLink>
        <p class="country-page__label">{{ label }}</p>
        <h1 class="country-page__title">{{ h1 }}</h1>
        <p class="country-page__lead">{{ lead }}</p>
      </div>
    </div>

    <section class="country-page__section">
      <div class="country-page__container">
        <h2 class="country-page__h2">{{ highlightsHeading }}</h2>
        <p class="country-page__intro">{{ highlightsIntro }}</p>
        <ul class="country-page__features">
          <li v-for="item in highlights" :key="item.title" class="country-page__feature">
            <span class="country-page__feature-icon" aria-hidden="true">✓</span>
            <div>
              <strong>{{ item.title }}</strong> — {{ item.text }}
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="country-page__section country-page__section--alt">
      <div class="country-page__container">
        <h2 class="country-page__h2">{{ modelsHeading }}</h2>
        <p class="country-page__intro">{{ modelsIntro }}</p>
        <div class="country-page__models">
          <article v-for="item in models" :key="item.brand" class="country-page__model-card">
            <h3 class="country-page__model-brand">{{ item.brand }}</h3>
            <p class="country-page__model-list">{{ item.models }}</p>
            <p class="country-page__model-note">{{ item.note }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="country-page__section country-page__section--dark">
      <div class="country-page__container">
        <h2 class="country-page__h2 country-page__h2--light">{{ stepsHeading }}</h2>
        <p class="country-page__intro country-page__intro--light">{{ stepsIntro }}</p>
        <ol class="country-page__steps">
          <li v-for="step in steps" :key="step.num" class="country-page__step">
            <span class="country-page__step-num" aria-hidden="true">{{ step.num }}</span>
            <div class="country-page__step-body">
              <h3 class="country-page__step-title">{{ step.title }}</h3>
              <p class="country-page__step-text">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="country-page__section country-page__section--price">
      <div class="country-page__container">
        <h2 class="country-page__h2">{{ priceHeading }}</h2>
        <p class="country-page__intro">{{ priceIntro }}</p>

        <ServicePrice
          :price="SERVICE_PRICE"
          :caption="priceCaption"
          :excluded="[
            'Стоимость самого автомобиля за рубежом',
            'Таможенные пошлины и утилизационный сбор',
            'Перевозка, фрахт и доставка автовозом до Рязани',
            'Госпошлины при регистрации в ГИБДД',
          ]"
        >
          <template #note>{{ priceNote }}</template>
          <template #hint>{{ customsNote }}</template>
        </ServicePrice>

        <p class="country-page__calc-link">
          Посчитать пошлину, утильсбор и сбор за оформление можно заранее —
          <NuxtLink to="/import/kalkulyator">откройте калькулятор растаможки 2026</NuxtLink>.
        </p>
      </div>
    </section>

    <CaseCards
      v-if="matchedCases.length"
      :items="matchedCases"
      :heading="casesHeading || 'Реальный пример поставки'"
      :subheading="casesSubheading || 'Задача клиента, срок поставки и итоговая цена под ключ'"
      all-link
    />

    <section class="country-page__section">
      <div class="country-page__container">
        <div class="country-page__cta">
          <h2 class="country-page__cta-heading">{{ ctaTitle }}</h2>
          <p class="country-page__cta-text">Посчитаем итоговый бюджет «под ключ» в Рязань и покажем актуальные варианты до заключения договора.</p>
          <form class="country-page__form" @submit.prevent="submitLead">
            <div class="country-page__form-fields">
              <input
                type="text"
                class="country-page__form-input"
                name="name"
                placeholder="Ваше имя"
                autocomplete="name"
                required
                minlength="2"
              >
              <input
                type="tel"
                class="country-page__form-input"
                name="phone"
                placeholder="+7 (___) ___-__-__"
                autocomplete="tel"
                required
                pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}"
                title="Введите телефон полностью: +7 (999) 999-99-99"
                @input="handlePhoneInput"
                @keydown="handlePhoneKeydown"
              >
            </div>
            <input
              type="text"
              class="country-page__form-input country-page__form-input--wide"
              name="car"
              :placeholder="ctaPlaceholder || 'Желаемая модель, год или бюджет'"
            >
            <button type="submit" class="country-page__form-btn" :disabled="leadStatus === 'sending'">
              {{ leadStatus === 'sending' ? 'Отправляем…' : 'Получить расчёт под ключ' }}
            </button>
            <p v-if="leadStatus === 'sent'" class="country-page__form-hint">Заявка отправлена. Перезвоним в ближайшее время.</p>
            <p v-else-if="leadStatus === 'error'" class="country-page__form-hint country-page__form-hint--error">Не удалось отправить заявку. {{ leadError }}</p>
          </form>
          <QuickContacts />
        </div>
      </div>
    </section>

    <section class="country-page__section country-page__section--alt">
      <div class="country-page__container">
        <h2 class="country-page__h2">Частые вопросы</h2>
        <div class="country-page__faq">
          <details v-for="item in faqItems" :key="item.question" class="country-page__faq-item">
            <summary class="country-page__faq-q">{{ item.question }}</summary>
            <p class="country-page__faq-a">{{ item.answer }}</p>
          </details>
        </div>
      </div>
    </section>

    <RelatedServices :items="relatedServices" :subheading="relatedSubheading" />
  </div>
</template>

<style scoped lang="scss">
.country-page {
  padding-top: 0;
  min-height: 100vh;
}

.country-page__hero {
  position: relative;
  min-height: min(70vh, 760px);
  display: flex;
  align-items: flex-end;
  padding: 120px 24px 64px;

  @media (max-width: 768px) {
    min-height: min(60vh, 560px);
    padding: 100px 20px 48px;
  }
}

.country-page__hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.country-page__hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.country-page__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.72) 60%, rgba(0, 0, 0, 0.94) 100%);
}

.country-page__hero-content {
  position: relative;
  z-index: 1;
  max-width: 820px;
  width: 100%;
  margin: 0 auto;
  color: #fff;
}

.country-page__back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  margin-bottom: 24px;
  transition: color 0.2s ease;

  &:hover {
    color: var(--color-accent);
  }
}

.country-page__label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  margin: 0 0 12px;
}

.country-page__title {
  font-size: clamp(28px, 4.5vw, 44px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin: 0 0 16px;
}

.country-page__lead {
  font-size: 17px;
  color: rgba(255, 255, 255, 0.86);
  line-height: 1.55;
  margin: 0;
  max-width: 66ch;
}

.country-page__section {
  padding: 64px 24px;

  &--alt {
    background: var(--color-bg-alt);
  }

  &--dark {
    background: var(--color-dark);
    color: #fff;
  }

  &--price {
    background: var(--color-surface);
  }

  @media (max-width: 720px) {
    padding: 48px 20px;
  }
}

.country-page__container {
  max-width: 900px;
  margin: 0 auto;
}

.country-page__h2 {
  font-size: clamp(22px, 3vw, 28px);
  font-weight: 800;
  color: var(--color-dark);
  letter-spacing: -0.02em;
  line-height: 1.25;
  margin: 0 0 14px;

  &--light {
    color: #fff;
  }
}

.country-page__intro {
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text-muted);
  margin: 0 0 28px;
  max-width: 72ch;

  &--light {
    color: rgba(255, 255, 255, 0.72);
  }
}

.country-page__features {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
}

.country-page__feature {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 20px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-text);

  strong {
    color: var(--color-dark);
  }
}

.country-page__feature-icon {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--color-accent-bg);
  color: var(--color-accent);
  font-weight: 800;
  font-size: 14px;
}

.country-page__models {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
}

.country-page__model-card {
  padding: 22px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.country-page__model-brand {
  font-size: 17px;
  font-weight: 700;
  color: var(--color-dark);
  margin: 0 0 8px;
}

.country-page__model-list {
  font-size: 15px;
  font-weight: 500;
  color: var(--color-accent-dark);
  line-height: 1.5;
  margin: 0 0 8px;
}

.country-page__model-note {
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--color-text-muted);
  margin: 0;
}

.country-page__steps {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.country-page__step {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 20px 22px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-lg);

  @media (max-width: 560px) {
    gap: 12px;
    padding: 16px;
  }
}

.country-page__step-num {
  flex-shrink: 0;
  font-size: 20px;
  font-weight: 800;
  color: var(--color-accent);
  line-height: 1.2;
}

.country-page__step-title {
  font-size: 16.5px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 6px;
}

.country-page__step-text {
  font-size: 15px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
  margin: 0;
}

.country-page__calc-link {
  max-width: 68ch;
  margin: 24px auto 0;
  font-size: 16px;
  line-height: 1.7;
  color: var(--color-text);
  text-align: center;

  a {
    color: var(--color-accent-dark);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}

.country-page__cta {
  padding: 36px;
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);

  @media (max-width: 560px) {
    padding: 24px 20px;
  }
}

.country-page__cta-heading {
  font-size: clamp(20px, 2.8vw, 26px);
  font-weight: 800;
  color: var(--color-dark);
  letter-spacing: -0.02em;
  margin: 0 0 8px;
}

.country-page__cta-text {
  font-size: 15.5px;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0 0 22px;
}

.country-page__form-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 14px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
}

.country-page__form-input {
  width: 100%;
  padding: 14px 18px;
  font-size: 15px;
  font-family: inherit;
  color: var(--color-dark);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &--wide {
    margin-bottom: 14px;
  }

  &::placeholder {
    color: var(--color-text-muted);
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-accent-soft);
  }
}

.country-page__form-btn {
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

.country-page__form-hint {
  margin: 10px 0 0;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.8);

  &--error {
    color: #b42318;
  }
}

.country-page__faq {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.country-page__faq-item {
  border: 1px solid var(--color-border);
  border-radius: var(--radius);
  background: var(--color-surface);
  overflow: hidden;

  &[open] .country-page__faq-q {
    border-bottom: 1px solid var(--color-border);

    &::after {
      transform: rotate(-135deg);
    }
  }
}

.country-page__faq-q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  color: var(--color-dark);
  cursor: pointer;
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  &:hover {
    background: var(--color-accent-bg);
  }

  &::after {
    content: '';
    flex-shrink: 0;
    width: 8px;
    height: 8px;
    border-right: 2px solid var(--color-accent);
    border-bottom: 2px solid var(--color-accent);
    transform: rotate(45deg);
    transition: transform 0.2s ease;
  }
}

.country-page__faq-a {
  padding: 16px 22px 20px;
  margin: 0;
  font-size: 15.5px;
  line-height: 1.7;
  color: var(--color-text);
}
</style>
