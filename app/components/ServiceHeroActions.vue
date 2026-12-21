<script setup lang="ts">
defineProps<{
  action: string
  detailsHref: string
  detailsLabel: string
}>()
</script>

<template>
  <div class="hero-actions">
    <a class="hero-actions__primary" href="#zayavka">{{ action }}</a>
    <a class="hero-actions__details" :href="detailsHref">{{ detailsLabel }}</a>
  </div>
</template>

<style scoped lang="scss">
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
  margin-top: 24px;

  a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    text-align: center;
    line-height: 1.4;
    font-weight: 650;
    font-size: 16px;
    @media (max-width: 520px) {
      width: 100%;
    }
  }
}

.hero-actions__primary {
  padding: 13px 22px;
  border-radius: 12px;
  color: var(--color-dark);
  background: var(--color-accent);
  text-decoration: none;

  &:hover { background: #fb923c; }
}

.hero-actions__details {
  color: #fff;
  text-underline-offset: 5px;
  text-decoration-color: rgba(255, 255, 255, 0.55);

  &:hover { text-decoration-color: currentColor; }
}
</style>
