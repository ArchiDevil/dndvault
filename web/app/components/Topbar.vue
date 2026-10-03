<script setup lang="ts">
import GlobalSearchDialog from './GlobalSearchDialog.vue'

const route = useRoute()
</script>

<template>
  <nav
    class="my-2 md:my-6 py-2 md:pt-4 md:pb-2 border-b-2 flex flex-col gap-2 print:hidden">
    <div
      id="main-row"
      class="flex flex-row gap-8 font-semibold items-center">
      <div
        class="flex-grow h-9 flex flex-row gap-2 md:gap-4 items-center md:mb-3">
        <div class="size-9 md:size-14">
          <a href="/">
            <img
              src="/android-chrome-192x192.png"
              class="size-full"
              alt="Логотип DnD Vault" />
          </a>
        </div>
        <div class="flex flex-col gap-0">
          <NuxtLink
            class="text-xl md:text-3xl underline-offset-4 decoration-2 hover:underline"
            to="/">
            D&amp;D Vault
          </NuxtLink>
          <p class="text-zinc-700 font-normal text-base hidden md:block">
            Проект dungeonsanddragons.ru по D&D 2024
          </p>
        </div>
      </div>
      <div class="grow-0 flex flex-row gap-2 items-center">
        <div class="w-8 md:w-9">
          <a
            href="https://dungeonsanddragons.ru"
            rel="external"
            target="_blank">
            <img
              src="~/assets/images/dungeons_ru_logo.png"
              alt="Логотип dungeonsanddragons"
              width="36"
              height="36" />
          </a>
        </div>
        <div class="w-8 md:w-9">
          <a
            href="https://boosty.to/dungeons_ru"
            rel="external"
            target="_blank">
            <img
              src="~/assets/images/boosty_logo.svg"
              alt="Логотип Boosty" />
          </a>
        </div>
        <div class="w-8 md:w-9">
          <a
            href="https://t.me/dungeons_ru"
            rel="external"
            target="_blank">
            <img
              src="~/assets/images/tg_logo.svg"
              alt="Логотип Telegram" />
          </a>
        </div>
        <div class="w-8 md:w-9">
          <a
            href="https://vk.com/dungeons_ru"
            rel="external"
            target="_blank">
            <img
              src="~/assets/images/vk_logo.svg"
              alt="Логотип Vk" />
          </a>
        </div>
      </div>
    </div>
    <div
      id="apps-row"
      class="text-lg md:flex flex-row gap-2">
      <div class="flex flex-row flex-wrap grow content-end">
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{
            'font-semibold': route.path == '/' || route.path.includes('/book-'),
          }"
          to="/">
          Материалы
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/spells')}"
          to="/spells">
          Заклинания
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 hidden lg:inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/spell-cards')}"
          to="/spell-cards">
          Карточки заклинаний
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/magic-items')}"
          to="/magic-items">
          Магические предметы
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/monsters')}"
          to="/monsters">
          Чудовища
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/feats')}"
          to="/feats">
          Черты
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/backgrounds')}"
          to="/backgrounds">
          Предыстории
        </NuxtLink>
        <NuxtLink
          class="hover:font-semibold underline-offset-4 inline-block mr-4"
          :class="{'font-semibold': route.path.startsWith('/facilities')}"
          to="/facilities">
          Сооружения
        </NuxtLink>
      </div>
      <div class="w-full mt-1 md:mt-0 md:ml-auto md:w-auto shrink-0">
        <ClientOnly placeholder-tag="div">
          <GlobalSearchDialog />
        </ClientOnly>
      </div>
    </div>
  </nav>
</template>
