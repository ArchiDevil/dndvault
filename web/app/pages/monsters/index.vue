<script setup lang="ts">
import EntitiesCollectionList from '~/components/EntitiesCollectionList.vue'
import FilterPopover from '~/components/FilterPopover.vue'
import {useRouteConfig} from '~/composables/useRouteConfig'
import {
  mapMonsterHabitat,
  mapMonsterSize,
  mapMonsterType,
} from '~~/shared/utils/language'
import {makeGroups, type GroupTypers} from '~/utils/filters'

const {data: monsters} = await useFetch('/api/monsters')

useHead({
  link: [
    {
      rel: 'canonical',
      href: `https://dndvault.ru/monsters`,
    },
  ],
})

useSeoMeta({
  title: 'Чудовища | DnD Vault',
  description: 'Каталог чудовищ DnD 2024',
  ogTitle: 'Чудовища | DnD Vault',
  ogDescription: 'Каталог чудовищ DnD 2024',
  ogType: 'website',
  ogUrl: 'https://dndvault.ru/monsters',
})

const crToNumber = (cr: MonsterCr) => {
  if (cr === '1/8') {
    return 0.125
  } else if (cr === '1/4') {
    return 0.25
  } else if (cr === '1/2') {
    return 0.5
  } else {
    return Number(cr)
  }
}

// Type filters
const typeItems = computed(() => {
  if (monsters.value === undefined) return []

  const output: {label: string; value: string}[] = []
  for (const monster of monsters.value) {
    if (output.findIndex((o) => o.value === monster.type) === -1) {
      output.push({
        label: mapMonsterType(monster.type),
        value: monster.type,
      })
    }
  }
  return output.sort((a, b) => a.label.localeCompare(b.label))
})

// Size filters
const sizeItems = computed(() => {
  if (monsters.value === undefined) return []

  const output: {label: string; value: string}[] = []
  for (const monster of monsters.value) {
    if (output.findIndex((o) => o.value === monster.size) === -1) {
      output.push({
        label: mapMonsterSize(monster.size),
        value: monster.size,
      })
    }
  }
  return output.sort((a, b) => a.label.localeCompare(b.label))
})

// Challenge rating filters
const crItems = computed(() => {
  if (monsters.value === undefined) return []

  const output: {label: string; value: string}[] = []
  for (const monster of monsters.value) {
    if (output.findIndex((o) => o.value === monster.cr) === -1) {
      output.push({
        label: monster.cr,
        value: monster.cr,
      })
    }
  }
  return output.sort(
    (a, b) =>
      crToNumber(a.value as MonsterCr) - crToNumber(b.value as MonsterCr)
  )
})

// Habitat filters
const habitatItems = computed(() => {
  if (monsters.value === undefined) return []

  const output: {label: string; value: string}[] = []
  for (const monster of monsters.value) {
    for (const habitat of monster.habitat) {
      if (output.findIndex((o) => o.value === habitat) === -1) {
        output.push({
          label: mapMonsterHabitat(habitat),
          value: habitat,
        })
      }
    }
  }
  return output.sort((a, b) => a.label.localeCompare(b.label))
})

// Source filters
const sourceItems = computed(() => {
  if (monsters.value === undefined) return []

  const output: {label: string; value: string}[] = []
  for (const monster of monsters.value) {
    const src = monster.source
    if (
      src !== undefined &&
      src !== null &&
      output.findIndex((o) => o.value === src.title) === -1
    ) {
      output.push({
        label: src.description,
        value: src.title,
      })
    }
  }
  return output.sort((a, b) => a.label.localeCompare(b.label))
})

type Groupings = 'none' | 'alphabet' | 'type' | 'size' | 'sources'
const groupTypers: GroupTypers<Groupings, ShortMonsterData> = {
  none: {
    label: 'Без группировки',
    grouper: undefined,
  },
  alphabet: {
    label: 'Алфавиту',
    grouper: (monster: ShortMonsterData) =>
      (monster.title.length > 0 && monster.title[0]) || '',
  },
  type: {
    label: 'Типам',
    grouper: (monster: ShortMonsterData) => mapMonsterType(monster.type),
  },
  size: {
    label: 'Размерам',
    grouper: (monster: ShortMonsterData) => mapMonsterSize(monster.size),
  },
  sources: {
    label: 'Источникам',
    grouper: (monster: ShortMonsterData) => monster.source?.title ?? '',
  },
}

const uniqueItems = [
  {val: 'unknown' as const, label: 'Неважно'},
  {val: 'yes' as const, label: 'Да'},
  {val: 'no' as const, label: 'Нет'},
]

const defaultConfig = {
  types: typeItems.value.map((c) => c.value),
  sizes: sizeItems.value.map((c) => c.value),
  crs: crItems.value.map((c) => c.value),
  habitats: habitatItems.value.map((c) => c.value),
  sources: sourceItems.value.map((c) => c.value),
  unique: uniqueItems[0]!.val,
  search: '',
  groupBy: 'alphabet' as Groupings,
}

const route = useRoute()
const router = useRouter()
const config = useRouteConfig(
  defaultConfig,
  route.query['config']?.toString(),
  router
)

const filteredItems = computed(() => {
  return (monsters.value ?? [])
    .filter((m) => {
      return config.value.types.findIndex((t) => t === m.type) !== -1
    })
    .filter((m) => {
      return config.value.sizes.findIndex((s) => s === m.size) !== -1
    })
    .filter((m) => {
      return config.value.crs.findIndex((c) => c === m.cr) !== -1
    })
    .filter((m) => {
      if (m.habitat.length === 0) {
        return true
      }
      return m.habitat.some((h) => config.value.habitats.includes(h))
    })
    .filter((m) => {
      if (m.source === undefined || m.source === null) {
        return true
      } else {
        return (
          config.value.sources.findIndex((sc) => sc === m.source?.title) !== -1
        )
      }
    })
    .filter((m) => {
      if (config.value.unique === 'unknown') return true
      return config.value.unique === 'yes'
        ? m.unique === true
        : m.unique !== true
    })
    .filter((m) => {
      return (m.title + m.originalTitle)
        .toLowerCase()
        .includes(config.value.search.toLowerCase())
    })
})

const groups = computed<
  {type: string; elements: ShortMonsterData[]}[] | undefined
>(() => makeGroups(config.value.groupBy, groupTypers, filteredItems.value))
</script>

<template>
  <div class="flex flex-row gap-2 mb-4 flex-wrap">
    <input
      id="search"
      v-model="config.search"
      class="py-1 px-2 rounded bg-zinc-50 hover:bg-zinc-100 border border-zinc-500 transition w-full md:w-auto"
      placeholder="Поиск чудовища" />
    <FilterPopover
      trigger-text="Типы"
      trigger-icon="solar:bug-linear"
      :items="typeItems"
      v-model="config.types" />
    <FilterPopover
      trigger-text="Размеры"
      trigger-icon="solar:paragraph-spacing-linear"
      :items="sizeItems"
      v-model="config.sizes" />
    <FilterPopover
      trigger-text="Опасность"
      trigger-icon="solar:danger-triangle-linear"
      :items="crItems"
      v-model="config.crs" />
    <FilterPopover
      trigger-text="Среды обитания"
      trigger-icon="solar:earth-linear"
      :items="habitatItems"
      v-model="config.habitats" />
    <FilterPopover
      trigger-text="Источники"
      trigger-icon="solar:export-linear"
      :items="sourceItems"
      v-model="config.sources" />
    <div class="flex flex-row gap-2">
      <label
        for="unique"
        class="align-baseline py-1 text-nowrap">
        Именное существо:
      </label>
      <select
        id="unique"
        class="px-2 py-1 rounded cursor-pointer"
        v-model="config.unique">
        <option
          v-for="uniqueItem of uniqueItems"
          :value="uniqueItem.val">
          {{ uniqueItem.label }}
        </option>
      </select>
    </div>
    <div class="flex flex-row gap-2">
      <label
        for="group_by"
        class="align-baseline py-1 text-nowrap">
        Группировать по:
      </label>
      <select
        id="group_by"
        class="px-2 py-1 rounded cursor-pointer"
        v-model="config.groupBy">
        <option
          v-for="groupItem of Object.keys(groupTypers)"
          :value="groupItem">
          {{ groupTypers[groupItem as Groupings].label }}
        </option>
      </select>
    </div>
  </div>

  <EntitiesCollectionList
    no-group-header="Все чудовища"
    route-path="monsters-slug"
    :items="filteredItems"
    :groups="groups" />
</template>
