<script setup lang="ts">
import { casesBySlug } from '../utils/cases'
import { sendLead } from '../utils/lead'
import { SITE_ADDRESS } from '../utils/site'
import {
  SITE_URL,
  breadcrumbJsonLd,
  faqPageJsonLd,
  jsonLdScript,
  serviceJsonLd,
} from '../utils/schema'

const relatedServices = [
  {
    to: '/proverka',
    title: 'Разовая проверка',
    description: 'Уже нашли авто сами? Проверим перед сделкой и дадим заключение эксперта.',
  },
  {
    to: '/vykup',
    title: 'Выкуп и комиссионная продажа',
    description: 'Поможем продать ваше старое авто, пока подбираем новое.',
  },
  {
    to: '/registraciya-gibdd',
    title: 'Регистрация в ГИБДД',
    description: 'Поставим машину на учёт без очередей — входит в стоимость подбора под ключ.',
  },
]

const podborCases = casesBySlug(['hyundai-tucson-2020', 'volkswagen-jetta-2021', 'nissan-x-trail-2019'])

const { app: { baseURL } } = useRuntimeConfig()
const base = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL

const PAGE_URL = `${SITE_URL}/podbor/`
const PAGE_TITLE = 'Автоподбор в Рязани под ключ — сроки и примеры с ценами'
const PAGE_DESCRIPTION =
  'Подбор авто с пробегом по России за 2–60 дней. Проверим историю и состояние, поторгуемся и поставим машину на учёт в Рязани. Цену согласуем до начала поиска.'
const PAGE_OG_IMAGE = `${SITE_URL}/images/services/1.webp`

const questions = [
  {
    question: 'Сколько стоит автоподбор в Рязани?',
    answer: 'Стоимость услуги зависит от ценовой категории автомобиля. Назовите бюджет, подходящие модели и желаемый год выпуска. Мы оценим варианты на рынке и зафиксируем стоимость подбора до начала поиска.',
  },
  {
    question: 'Как быстро можно найти машину?',
    answer: 'Обычный подбор занимает от 2 до 60 дней. При экспресс-подборе предложим до трёх вариантов за срок до 10 дней. Срок зависит от бюджета и требований к состоянию и комплектации.',
  },
  {
    question: 'За что я вношу предоплату?',
    answer: 'Предоплата покрывает анализ рынка, поиск вариантов и организацию осмотров. Если вы решите остановить поиск, она компенсирует расходы на уже выполненную работу.',
  },
  {
    question: 'Какие гарантии вы даёте?',
    answer: 'Гарантируем актуальность сведений о состоянии и юридической чистоте автомобиля на момент проверки и сделки. В течение 90 дней действует гарантия выкупа на сумму до 100% цены покупки. Уточните условия выкупа до заключения договора.',
  },
]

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
      serviceJsonLd({
        name: 'Автоподбор в Рязани под ключ',
        description: PAGE_DESCRIPTION,
        url: PAGE_URL,
        serviceType: 'Подбор автомобиля с пробегом',
        image: PAGE_OG_IMAGE,
      }),
      'ld-podbor-service',
    ),
    jsonLdScript(faqPageJsonLd(questions), 'ld-podbor-faq'),
    jsonLdScript(
      breadcrumbJsonLd([
        { name: 'Главная', url: `${SITE_URL}/` },
        { name: 'Подбор автомобиля под ключ', url: PAGE_URL },
      ]),
      'ld-podbor-breadcrumbs',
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

  const res = await sendLead({ name, phone, source: 'podbor' })
  if (res.ok) {
    leadStatus.value = 'sent'
    form.reset()
    phoneRaw.value = ''
    return
  }

  leadStatus.value = 'error'
  leadError.value = 'error' in res ? res.error : 'Ошибка отправки'
}

const includes = [
  { title: 'Согласуем бюджет и критерии', text: 'Уточним, где вы ездите, какой пробег допустим и какие опции обязательны. Сравним цены на подходящие модели в Рязани и других регионах.' },
  { title: 'Отберём объявления и поговорим с продавцами', text: 'Ищем у владельцев и дилеров, в закрытых чатах и через коллег в других городах. До выезда проверяем VIN, записи о ДТП, ремонтах и пробеге, залоги и ограничения.' },
  { title: 'Осмотрим машину и подготовим отчёт', text: 'Проверяем кузов толщиномером, осматриваем двигатель и ходовую, проводим компьютерную диагностику. Покажем найденные дефекты и объясним, стоит ли покупать автомобиль.' },
  { title: 'Поторгуемся и сопроводим сделку', text: 'Обсудим с продавцом цену с учётом состояния машины. Перед оплатой повторно проверим документы, подготовим договор купли-продажи и проконтролируем передачу денег.' },
  { title: 'Поставим автомобиль на учёт в Рязани', text: 'Подготовим документы, при необходимости организуем техосмотр и получим номера. Регистрация в ГИБДД входит в услугу подбора под ключ.' },
]
</script>

<template>
  <div class="podbor-page">
    <div class="podbor-page__hero">
      <div class="podbor-page__hero-bg">
        <img :src="`${base}/images/services/1.webp`" alt="Подбор автомобиля под ключ в Рязани — Автоподбор 62" width="1024" height="1024" fetchpriority="high" decoding="async" class="podbor-page__hero-img" />
        <div class="podbor-page__hero-overlay" />
      </div>
      <div class="podbor-page__hero-content">
        <NuxtLink to="/" class="podbor-page__back">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          На главную
        </NuxtLink>
        <p class="podbor-page__label">Автоподбор 62 · С 2014 года</p>
        <h1 class="podbor-page__title">Автоподбор в Рязани под ключ</h1>
        <p class="podbor-page__lead">Найдём автомобиль с пробегом по России, проверим его перед покупкой и поставим на учёт в Рязани. Поиск занимает от 2 до 60 дней. Стоимость подбора согласуем заранее.</p>
        <ServiceHeroActions action="Узнать стоимость подбора" details-href="#primery" details-label="Примеры покупок с ценами" />
      </div>
    </div>

    <section class="podbor-page__section">
      <div class="podbor-page__container">
        <h2 class="podbor-page__h2">Что входит в подбор под ключ</h2>
        <p class="podbor-page__intro">Если вы уже выбрали объявление, можно заказать <NuxtLink to="/proverka">разовую проверку авто перед покупкой</NuxtLink>. При подборе под ключ мы сами ищем машины и сравниваем их с учётом вашего бюджета.</p>
        <ol class="podbor-page__includes">
          <li v-for="(item, i) in includes" :key="i" class="podbor-page__include">
            <span class="podbor-page__include-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
            <div class="podbor-page__include-body">
              <h3 class="podbor-page__include-title">{{ item.title }}</h3>
              <p class="podbor-page__include-text">{{ item.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <section class="podbor-page__section">
      <div class="podbor-page__container">
        <h2 class="podbor-page__h2">Стоимость подбора, сроки и гарантии</h2>
        <details v-for="item in questions" :key="item.question" class="podbor-page__question">
          <summary>{{ item.question }}</summary>
          <p>{{ item.answer }}</p>
        </details>
        <p class="podbor-page__terms">Рассматриваете покупку за границей? Узнайте, <NuxtLink to="/import">сколько стоит привезти авто в Рязань из Кореи, Китая или Японии</NuxtLink>.</p>
        <div id="zayavka" class="podbor-page__cta">
          <h2 class="podbor-page__cta-text">Сколько будет стоить подбор вашего авто?</h2>
          <p class="podbor-page__office">Перезвоним, обсудим модель, год и пробег. Наш офис — {{ SITE_ADDRESS }}.</p>
          <form class="podbor-page__form" @submit.prevent="submitLead">
            <div class="podbor-page__form-fields">
              <input type="text" class="podbor-page__form-input" name="name" placeholder="Ваше имя" autocomplete="name" required minlength="2" />
              <input type="tel" class="podbor-page__form-input" name="phone" placeholder="+7 (___) ___-__-__" autocomplete="tel" required pattern="\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}" title="Введите телефон полностью: +7 (999) 999-99-99" @input="handlePhoneInput" @keydown="handlePhoneKeydown" />
            </div>
            <button type="submit" class="podbor-page__form-btn" :disabled="leadStatus === 'sending'">
              {{ leadStatus === 'sending' ? 'Отправляем…' : 'Оставить заявку на подбор' }}
            </button>
            <p v-if="leadStatus === 'sent'" class="podbor-page__form-hint">Заявка отправлена. Перезвоним в ближайшее время.</p>
            <p v-else-if="leadStatus === 'error'" class="podbor-page__form-hint podbor-page__form-hint--error">Не удалось отправить заявку. {{ leadError }}</p>
          </form>
          <QuickContacts />
        </div>
      </div>
    </section>

    <CaseCards
      id="primery"
      :items="podborCases"
      heading="Какие автомобили мы подобрали для клиентов"
      subheading="В каждом примере указаны срок поиска и цена самой машины. Стоимость услуги рассчитывается отдельно."
      all-link
    />

    <RelatedServices :items="relatedServices" subheading="Часто берут вместе с подбором" />
  </div>
</template>

<style scoped lang="scss">
.podbor-page {
  padding-top: 0;
  min-height: 100vh;
}

.podbor-page__hero {
  position: relative;
  // Потолок в px — см. комментарий у hero на главной (Googlebot и vh).
  min-height: min(70vh, 760px);
  display: flex;
  align-items: flex-end;
  padding: 120px 24px 64px;

  @media (max-width: 768px) {
    min-height: min(60vh, 560px);
    padding: 100px 20px 48px;
  }
}

.podbor-page__hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.podbor-page__hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.podbor-page__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.7) 60%, rgba(0,0,0,0.95) 100%);
}

.podbor-page__hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  width: 100%;
  margin: 0 auto;
  color: #fff;
}

.podbor-page__back {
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

.podbor-page__label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--color-accent);
  margin: 0 0 12px;
}

.podbor-page__title {
  font-size: clamp(28px, 4.5vw, 42px);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin: 0 0 16px;
}

.podbor-page__lead {
  font-size: 17px;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.55;
  margin: 0;
}

.podbor-page__section {
  padding: 64px 24px;

  @media (max-width: 720px) {
    padding: 48px 20px;
  }

  &--dark {
    background: var(--color-dark);
    color: #fff;
  }
}

.podbor-page__container {
  max-width: 800px;
  margin: 0 auto;
}

.podbor-page__h2 {
  font-size: clamp(24px, 3.5vw, 32px);
  font-weight: 800;
  color: var(--color-dark);
  letter-spacing: -0.02em;
  margin: 0 0 20px;
  line-height: 1.2;

  &--light {
    color: #fff;
  }
}

.podbor-page__intro {
  font-size: 17px;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin: 0 0 40px;

  &--light {
    color: rgba(255, 255, 255, 0.7);
    margin-bottom: 40px;
  }
}

.podbor-page__includes {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.podbor-page__include {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 20px;
  padding: 24px 0;
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 20px 0;
  }
}

.podbor-page__include-num {
  font-size: 14px;
  font-weight: 700;
  color: var(--color-accent);
  letter-spacing: 0.05em;
}

.podbor-page__include-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-dark);
  margin: 0 0 6px;
  line-height: 1.3;
}

.podbor-page__include-text {
  font-size: 15px;
  color: var(--color-text);
  line-height: 1.65;
  margin: 0;
}

.podbor-page__question {
  border-bottom: 1px solid var(--color-border);

  summary {
    padding: 18px 0;
    color: var(--color-dark);
    font-size: 17px;
    font-weight: 650;
    cursor: pointer;

    &::marker { color: var(--color-accent-dark); }
  }

  p { margin: 0 0 20px; }
}

.podbor-page__intro a,
.podbor-page__terms a {
  color: var(--color-accent-dark);
  text-underline-offset: 3px;
}

#primery,
.podbor-page__cta {
  scroll-margin-top: 100px;
}

.podbor-page__office {
  color: var(--color-text-muted);
  margin: 0 0 20px;
}

.podbor-page__terms {
  font-size: 15px;
  color: var(--color-text-muted);
  line-height: 1.65;
  margin: 24px 0 40px;
}

.podbor-page__cta {
  padding: clamp(16px, 5vw, 36px);
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
}

.podbor-page__cta-text {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-dark);
  margin: 0 0 8px;
}

.podbor-page__form-fields {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
}

.podbor-page__form-input {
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

.podbor-page__form-btn {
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

.podbor-page__form-hint {
  margin: 10px 0 0;
  font-size: 14px;
  color: rgba(17, 17, 17, 0.8);
}

.podbor-page__form-hint--error {
  color: #b42318;
}
</style>
