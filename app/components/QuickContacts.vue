<script setup lang="ts">
import {
  SITE_PHONE_DISPLAY,
  SITE_PHONE_HREF,
  SITE_TELEGRAM_URL,
} from '../utils/site'

withDefaults(
  defineProps<{
    theme?: 'light' | 'dark'
    label?: string
  }>(),
  {
    theme: 'light',
    label: 'Или свяжитесь напрямую:',
  },
)
</script>

<template>
  <div class="quick-contacts" :class="`quick-contacts--${theme}`">
    <p class="quick-contacts__label">{{ label }}</p>
    <div class="quick-contacts__actions">
      <a
        :href="SITE_PHONE_HREF"
        class="quick-contacts__btn quick-contacts__btn--phone"
        aria-label="Позвонить в Автоподбор 62"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24 11.5 11.5 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.5 11.5 0 0 0 .57 3.6 1 1 0 0 1-.25 1.02l-2.2 2.17z" />
        </svg>
        <span>{{ SITE_PHONE_DISPLAY }}</span>
      </a>
      <a
        :href="SITE_TELEGRAM_URL"
        target="_blank"
        rel="noopener noreferrer"
        class="quick-contacts__btn quick-contacts__btn--telegram"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
        <span>Написать в Telegram</span>
      </a>
    </div>
  </div>
</template>

<style scoped lang="scss">
.quick-contacts {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--color-border);

  &--dark {
    border-top-color: rgba(255, 255, 255, 0.14);
  }
}

.quick-contacts__label {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-muted);
  margin: 0 0 12px;

  .quick-contacts--dark & {
    color: rgba(255, 255, 255, 0.65);
  }
}

.quick-contacts__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.quick-contacts__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  svg {
    flex-shrink: 0;
  }

  .quick-contacts--light & {
    background: var(--color-surface);
    border: 1px solid var(--color-border-strong);
    color: var(--color-dark);

    &:hover {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: #fff;
      transform: translateY(-1px);
    }
  }

  .quick-contacts--dark & {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #fff;

    &:hover {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: #fff;
      transform: translateY(-1px);
    }
  }

  @media (max-width: 560px) {
    flex: 1 1 100%;
  }
}
</style>
