/**
 * Хелперы для генерации Schema.org JSON-LD разметки.
 * Используются в useHead() на страницах, чтобы выдать поисковикам структурированные данные.
 */

import { SITE_PHONE_RAW, SITE_TELEGRAM_URL } from './site'

/** Базовый URL сайта (для абсолютных ссылок в JSON-LD) */
export const SITE_URL = 'https://xn--62-6kceem3eacgpr.xn--p1ai'

/** Название компании. Используется и в карточке бизнеса, и в `brand` у Product. */
const ORG_NAME = 'Автоподбор 62'

/** Координаты офиса (Рязань, ул. Грибоедова, 8Б) — взяты с виджета Яндекс.Карт в Footer */
const GEO_LAT = 54.627751
const GEO_LON = 39.765055

/**
 * LocalBusiness / AutomotiveBusiness — основная карточка бизнеса.
 * Один и тот же объект подключаем на каждой странице сайта.
 */
export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'AutomotiveBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: ORG_NAME,
    alternateName: ['Autopodbor 62', 'Autopodbor_62', 'автоподбор62.рф'],
    foundingDate: '2014',
    description:
      'Профессиональный автоподбор и проверка автомобилей в Рязани. Подбор под ключ, разовая проверка, выкуп и продажа, регистрация в ГИБДД, импорт из Кореи, Китая и Японии.',
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: [
      `${SITE_URL}/images/office.webp`,
      `${SITE_URL}/images/logo.png`,
    ],
    telephone: `+${SITE_PHONE_RAW}`,
    email: 'info@autopodbor62.ru',
    priceRange: '₽₽',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Грибоедова, 8Б',
      addressLocality: 'Рязань',
      addressRegion: 'Рязанская область',
      postalCode: '390000',
      addressCountry: 'RU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: GEO_LAT,
      longitude: GEO_LON,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:00',
        closes: '19:00',
      },
    ],
    areaServed: [
      {
        '@type': 'City',
        name: 'Рязань',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Рязанская область',
      },
    ],
    sameAs: [
      SITE_TELEGRAM_URL,
      'https://www.avito.ru/brands/i17034625',
      'https://yandex.ru/maps/org/autopodbor_62/204442224583/',
      'https://2gis.ru/ryazan/firm/70000001064031748',
    ],
    knowsAbout: [
      'Автоподбор в Рязани',
      'Выездная диагностика автомобиля перед покупкой',
      'Эндоскопия двигателя',
      'Замер ЛКП толщиномером',
      'Импорт автомобилей из Кореи, Китая и Японии',
      'Растаможка автомобилей в РФ',
      'Регистрация автомобиля в ГИБДД',
      'Выкуп автомобилей в Рязани',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Услуги Автоподбор 62 в Рязани',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Подбор автомобиля под ключ',
            url: `${SITE_URL}/podbor/`,
          },
        },
        {
          '@type': 'Offer',
          price: 4000,
          priceCurrency: 'RUB',
          itemOffered: {
            '@type': 'Service',
            name: 'Выездная диагностика и проверка автомобиля перед покупкой',
            url: `${SITE_URL}/proverka/`,
          },
        },
        {
          '@type': 'Offer',
          price: 150000,
          priceCurrency: 'RUB',
          itemOffered: {
            '@type': 'Service',
            name: 'Импорт автомобиля из Кореи, Китая и Японии под ключ',
            url: `${SITE_URL}/import/`,
          },
        },
        {
          '@type': 'Offer',
          price: 4000,
          priceCurrency: 'RUB',
          itemOffered: {
            '@type': 'Service',
            name: 'Регистрация автомобиля в ГИБДД',
            url: `${SITE_URL}/registraciya-gibdd/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Выкуп и комиссионная продажа автомобиля',
            url: `${SITE_URL}/vykup/`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Приёмка автомобиля после кузовного ремонта',
            url: `${SITE_URL}/proverka-kuzova/`,
          },
        },
      ],
    },
    // Агрегат по отзывам с Авито — это тот же источник, из которого взяты
    // карточки отзывов в HTML главной страницы (массив `reviews` в index.vue),
    // поэтому разметка описывает именно то, что видно на странице.
    // Сверено с профилем 2026-07-27: 136 отзывов, все с оценкой 5.
    // Профиль указан в sameAs — значения проверяемы.
    // Виджет Яндекс.Карт на главной показывает вторую площадку (4,8 / 26)
    // и в этот агрегат намеренно не входит: смешивать источники в одном
    // AggregateRating нельзя.
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      bestRating: '5',
      reviewCount: '136',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${SITE_PHONE_RAW}`,
      contactType: 'customer service',
      areaServed: 'RU',
      availableLanguage: ['ru'],
    },
  }
}

/**
 * Service — карточка отдельной услуги.
 * Подключается на каждой странице услуги.
 */
export interface ServiceJsonLdParams {
  name: string
  description: string
  url: string
  serviceType: string
  image?: string
  /**
   * Цена услуги в рублях. Для Яндекса цена — прямой коммерческий фактор
   * ранжирования, поэтому дублируем видимый блок цены в разметку.
   * `description` поясняет, за что именно берётся сумма: у нас это
   * вознаграждение компании, а авто, пошлины и доставку клиент платит сам.
   */
  offer?: {
    price: number
    description: string
  }
}

export function serviceJsonLd(params: ServiceJsonLdParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${params.url}#service`,
    name: params.name,
    description: params.description,
    url: params.url,
    serviceType: params.serviceType,
    image: params.image || `${SITE_URL}/images/logo.png`,
    provider: {
      '@id': `${SITE_URL}/#organization`,
    },
    areaServed: {
      '@type': 'City',
      name: 'Рязань',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: params.url,
      servicePhone: `+${SITE_PHONE_RAW}`,
    },
    ...(params.offer
      ? {
          offers: {
            '@type': 'Offer',
            price: params.offer.price,
            priceCurrency: 'RUB',
            description: params.offer.description,
            availability: 'https://schema.org/InStock',
            url: params.url,
            areaServed: {
              '@type': 'City',
              name: 'Рязань',
            },
          },
        }
      : {}),
  }
}

/**
 * Product — та же услуга, продублированная в товарной разметке.
 *
 * Зачем дубль при живом `Service`: Яндекс выводит цену в сниппет только из
 * `Product`, `OfferCatalog` или `AggregateOffer` (справка «Товары и цены»).
 * `Service` с `offers` он читает как коммерческий фактор ранжирования, но в
 * выдаче цену из него не показывает. Поэтому на страницах с ценой отдаём оба
 * узла: `Service` описывает услугу по смыслу, `Product` существует ради цены
 * в сниппете. У узлов разные `@id`, так что это не дубликат одной сущности.
 *
 * Обязательный набор полей у Яндекса: у `Product` — `name`, `description`,
 * `brand`, `image`; у вложенного `Offer` — `price`, `priceCurrency`,
 * `availability`. Без любого из них сниппет не собирается, поэтому все они
 * обязательны и в параметрах функции — необязательных полей здесь нет намеренно.
 *
 * `aggregateRating` сюда намеренно не заводим: 136 отзывов с Авито относятся
 * к компании (они в `localBusinessJsonLd`), а не к отдельной услуге, и
 * переносить их на Product значило бы разметить то, чего на странице нет.
 */
export interface ProductJsonLdParams {
  name: string
  description: string
  url: string
  image: string
  /** Сумма в рублях. Тот же `SERVICE_PRICE`, что уходит в `Service` и в блок на странице. */
  price: number
  /** За что берётся сумма — тот же текст, что в `offer.description` у `serviceJsonLd()`. */
  offerDescription: string
}

export function productJsonLd(params: ProductJsonLdParams) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${params.url}#product`,
    name: params.name,
    description: params.description,
    url: params.url,
    image: params.image,
    brand: {
      '@type': 'Brand',
      name: ORG_NAME,
    },
    offers: {
      '@type': 'Offer',
      price: params.price,
      priceCurrency: 'RUB',
      availability: 'https://schema.org/InStock',
      description: params.offerDescription,
      url: params.url,
      seller: {
        '@id': `${SITE_URL}/#organization`,
      },
      areaServed: {
        '@type': 'City',
        name: 'Рязань',
      },
    },
  }
}

/**
 * BreadcrumbList — хлебные крошки. В выдаче дают иерархию вместо голого URL:
 * «autopodbor62.рф › Подбор автомобиля».
 *
 * Адрес элемента дублируется в двух полях намеренно: Google читает `item`,
 * а Яндекс — `url` (см. справку «Навигационные цепочки»). С одним `item`
 * Яндекс цепочку не формирует и в Вебмастере пишет, что разметки нет.
 * Оба поля допустимы по Schema.org: `url` есть у Thing, от которого наследуется
 * ListItem, так что дубль ничего не ломает.
 */
export interface BreadcrumbItem {
  name: string
  url: string
}

/**
 * WebSite — узел для @id-связок: на него ссылаются страницы и хлебные крошки,
 * и он же объявляет издателя. Отдаётся вместе с LocalBusiness на всех страницах.
 */
export function webSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: ORG_NAME,
    inLanguage: 'ru-RU',
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
      url: item.url,
    })),
  }
}

/**
 * FAQPage — для блока FAQ на главной.
 * Расширяет сниппет в Google: вопросы выводятся прямо в выдаче.
 */
export interface FaqItem {
  question: string
  answer: string
}

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

/**
 * Review — отзывы клиентов, реально отображаемые в HTML страницы.
 * Связываются с организацией через `itemReviewed.@id`.
 */
export interface ReviewJsonLdItem {
  author: string
  datePublished: string
  reviewBody: string
  ratingValue: number
}

export function reviewsJsonLd(items: ReviewJsonLdItem[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': items.map((item) => ({
      '@type': 'Review',
      itemReviewed: {
        '@id': `${SITE_URL}/#organization`,
      },
      author: {
        '@type': 'Person',
        name: item.author,
      },
      datePublished: item.datePublished,
      reviewBody: item.reviewBody,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: String(item.ratingValue),
        bestRating: '5',
        worstRating: '1',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Авито',
      },
    })),
  }
}

/**
 * Готовит script-объект для useHead({ script: [...] }) из JSON-LD-объекта.
 */
export function jsonLdScript(data: unknown, id?: string) {
  return {
    type: 'application/ld+json',
    innerHTML: JSON.stringify(data),
    ...(id ? { id } : {}),
  }
}

