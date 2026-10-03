import type {
  MonsterCr,
  MonsterHabitat,
  MonsterSize,
  MonsterType,
  ShortMonsterData,
} from '#shared/types/monsterTypes'

type DirectusMonster = {
  id: number
  title: string
  original_title: string
  habitat: MonsterHabitat[]
  unique: boolean | null
  size: MonsterSize
  type: MonsterType
  cr: MonsterCr
  source: {
    title: string
    description: string
  } | null
}

export default defineEventHandler(async (): Promise<ShortMonsterData[]> => {
  const {staticToken, backendAddress} = useRuntimeConfig()
  const itemsCount = await getItemsCount(`${backendAddress}/items/monsters`)

  const itemsPerPage = 100
  let totalItems: ShortMonsterData[] = []
  for (let page = 0; page < itemsCount / itemsPerPage; page += 1) {
    const {data: items} = await $fetch<{data: DirectusMonster[]}>(
      `${backendAddress}/items/monsters`,
      {
        headers: {
          Authorization: `Bearer ${staticToken}`,
        },
        query: {
          fields: [
            'id',
            'title',
            'original_title',
            'habitat',
            'unique',
            'size',
            'type',
            'cr',
            'source.title',
            'source.description',
          ].join(','),
          sort: 'title',
          offset: itemsPerPage * page,
        },
      }
    )
    totalItems = totalItems.concat(
      items.map(
        (f) =>
          ({
            id: f.id,
            title: f.title,
            originalTitle: f.original_title,
            habitat: f.habitat,
            unique: f.unique,
            size: f.size,
            type: f.type,
            cr: f.cr,
            slug: `${makeSlugLink({id: f.id, originalTitle: f.original_title})}`,
            source: f.source,
          }) satisfies ShortMonsterData
      )
    )
  }

  return totalItems
})
