const transliterationMap = new Map<string, string>([
  ['а', 'a'],
  ['б', 'b'],
  ['в', 'v'],
  ['г', 'g'],
  ['д', 'd'],
  ['е', 'e'],
  ['ё', 'e'],
  ['ж', 'zh'],
  ['з', 'z'],
  ['и', 'i'],
  ['й', 'y'],
  ['к', 'k'],
  ['л', 'l'],
  ['м', 'm'],
  ['н', 'n'],
  ['о', 'o'],
  ['п', 'p'],
  ['р', 'r'],
  ['с', 's'],
  ['т', 't'],
  ['у', 'u'],
  ['ф', 'f'],
  ['х', 'h'],
  ['ц', 'c'],
  ['ч', 'ch'],
  ['ш', 'sh'],
  ['щ', 'sch'],
  ['ь', ''],
  ['ы', 'i'],
  ['ъ', ''],
  ['э', 'e'],
  ['ю', 'yu'],
  ['я', 'ya'],
  ['1', '1'],
  ['2', '2'],
  ['3', '3'],
  ['4', '4'],
  ['5', '5'],
  ['6', '6'],
  ['7', '7'],
  ['8', '8'],
  ['9', '9'],
  ['0', '0'],
  ['a', 'a'],
  ['b', 'b'],
  ['c', 'c'],
  ['d', 'd'],
  ['e', 'e'],
  ['f', 'f'],
  ['g', 'g'],
  ['h', 'h'],
  ['i', 'i'],
  ['j', 'j'],
  ['k', 'k'],
  ['l', 'l'],
  ['m', 'm'],
  ['n', 'n'],
  ['o', 'o'],
  ['p', 'p'],
  ['q', 'q'],
  ['r', 'r'],
  ['s', 's'],
  ['t', 't'],
  ['u', 'u'],
  ['v', 'v'],
  ['w', 'w'],
  ['x', 'x'],
  ['y', 'y'],
  ['z', 'z'],
])

export const transliterate = (heading: string): string => {
  return heading
    .toLowerCase()
    .split('')
    .map((c) => transliterationMap.get(c) ?? '_')
    .join('')
}

export const mapFeatCategory = (category: FeatCategory) => {
  if (category === 'origin') {
    return 'Черты происхождения'
  } else if (category === 'universal') {
    return 'Универсальные черты'
  } else if (category === 'martial-style') {
    return 'Черты Боевого стиля'
  } else if (category === 'epic-feat') {
    return 'Черты Эпического дара'
  } else if (category === 'dragonmarked') {
    return 'Черты Драконьей метки'
  } else if (category === 'planar-pact') {
    return 'Черты Планарного договора'
  } else if (category === 'dark-gift') {
    return 'Черты Тёмного дара'
  } else {
    return `Неизвестная категория ${category}`
  }
}

export const mapSchoolName = (school: SpellSchool) => {
  if (school === 'evocation') {
    return 'Воплощение'
  } else if (school === 'illusion') {
    return 'Иллюзия'
  } else if (school === 'necromancy') {
    return 'Некромантия'
  } else if (school === 'abjuration') {
    return 'Ограждение'
  } else if (school === 'enchantment') {
    return 'Очарование'
  } else if (school === 'transmutation') {
    return 'Преобразование'
  } else if (school === 'conjuration') {
    return 'Призыв'
  } else if (school === 'divination') {
    return 'Прорицание'
  } else {
    return `Неизвестная школа ${school}`
  }
}

export const mapAbility = (original: Ability) => {
  if (original === 'strength') {
    return 'Сила'
  } else if (original === 'dexterity') {
    return 'Ловкость'
  } else if (original === 'constitution') {
    return 'Телосложение'
  } else if (original === 'intelligence') {
    return 'Интеллект'
  } else if (original === 'wisdom') {
    return 'Мудрость'
  } else if (original === 'charisma') {
    return 'Харизма'
  } else {
    return `Неизвестная характеристика ${original}`
  }
}

export const mapSkill = (original: Skill) => {
  if (original === 'acrobatics') {
    return 'Акробатика'
  } else if (original === 'athletics') {
    return 'Атлетика'
  } else if (original === 'perception') {
    return 'Восприятие'
  } else if (original === 'survival') {
    return 'Выживание'
  } else if (original === 'performance') {
    return 'Выступление'
  } else if (original === 'intimidation') {
    return 'Запугивание'
  } else if (original === 'history') {
    return 'История'
  } else if (original === 'sleight_of_hand') {
    return 'Ловкость рук'
  } else if (original === 'medicine') {
    return 'Медицина'
  } else if (original === 'deception') {
    return 'Обман'
  } else if (original === 'nature') {
    return 'Природа'
  } else if (original === 'insight') {
    return 'Проницательность'
  } else if (original === 'investigation') {
    return 'Расследование'
  } else if (original === 'religion') {
    return 'Религия'
  } else if (original === 'stealth') {
    return 'Скрытность'
  } else if (original === 'arcana') {
    return 'Тайная магия'
  } else if (original === 'persuasion') {
    return 'Убеждение'
  } else if (original === 'animal_handling') {
    return 'Уход за животными'
  } else {
    return `Неизвестный навык ${original}`
  }
}

export const mapFacilitySize = (original: FacilitySize) => {
  if (original === 'cramped') {
    return 'Тесное'
  } else if (original === 'roomy') {
    return 'Вместительное'
  } else if (original === 'vast') {
    return 'Просторное'
  } else {
    return `Неизвестный размер ${original}`
  }
}

export const mapFacilityOrder = (original: FacilityOrder) => {
  if (original === 'recruit') {
    return 'Вербовка'
  } else if (original === 'craft') {
    return 'Изготовление'
  } else if (original === 'research') {
    return 'Исследование'
  } else if (original === 'maintain') {
    return 'Поддержание'
  } else if (original === 'harvest') {
    return 'Сбор'
  } else if (original === 'trade') {
    return 'Торговля'
  } else if (original === 'empower') {
    return 'Усиление'
  } else {
    return `Неизвестный приказ ${original}`
  }
}

export const mapItemCategory = (category: ItemCategory) => {
  if (category === 'armor') {
    return 'Доспех'
  } else if (category === 'potion') {
    return 'Зелье'
  } else if (category === 'ring') {
    return 'Кольцо'
  } else if (category === 'rod') {
    return 'Жезл'
  } else if (category === 'scroll') {
    return 'Свиток'
  } else if (category === 'staff') {
    return 'Посох'
  } else if (category === 'wand') {
    return 'Волшебная палочка'
  } else if (category === 'weapon') {
    return 'Оружие'
  } else if (category === 'wondrous') {
    return 'Чудесный предмет'
  } else {
    return 'Неизвестная категория'
  }
}

export const mapItemRarity = (rarity: ItemRarity) => {
  // TODO: add cases support
  if (rarity === 'artifact') {
    return 'Артефакт'
  } else if (rarity === 'common') {
    return 'Обычный'
  } else if (rarity === 'legendary') {
    return 'Легендарный'
  } else if (rarity === 'rare') {
    return 'Редкий'
  } else if (rarity === 'uncommon') {
    return 'Необычный'
  } else if (rarity === 'variable') {
    return 'Редкость варьируется'
  } else if (rarity === 'very_rare') {
    return 'Очень редкий'
  } else {
    return 'Неизвестная редкость'
  }
}

export const mapMonsterHabitat = (habitat: MonsterHabitat) => {
  if (habitat === 'arctic') {
    return 'Арктика'
  } else if (habitat === 'coastal') {
    return 'Побережье'
  } else if (habitat === 'desert') {
    return 'Пустыня'
  } else if (habitat === 'forest') {
    return 'Лес'
  } else if (habitat === 'grassland') {
    return 'Луга'
  } else if (habitat === 'hills') {
    return 'Холмы'
  } else if (habitat === 'mountain') {
    return 'Горы'
  } else if (habitat === 'planar') {
    return 'Планы'
  } else if (habitat === 'swamp') {
    return 'Болото'
  } else if (habitat === 'underdark') {
    return 'Подземье'
  } else if (habitat === 'underwater') {
    return 'Подводный мир'
  } else if (habitat === 'urban') {
    return 'Город'
  } else if (habitat === 'any') {
    return 'Любая'
  } else {
    return 'Неизвестная среда обитания'
  }
}

export const mapMonsterType = (type: MonsterType) => {
  if (type === 'aberration') {
    return 'Аберрация'
  } else if (type === 'beast') {
    return 'Зверь'
  } else if (type === 'celestial') {
    return 'Небожитель'
  } else if (type === 'construct') {
    return 'Конструкт'
  } else if (type === 'dragon') {
    return 'Дракон'
  } else if (type === 'elemental') {
    return 'Элементаль'
  } else if (type === 'fey') {
    return 'Фея'
  } else if (type === 'fiend') {
    return 'Исчадие'
  } else if (type === 'giant') {
    return 'Великан'
  } else if (type === 'humanoid') {
    return 'Гуманоид'
  } else if (type === 'monstrosity') {
    return 'Монстр'
  } else if (type === 'ooze') {
    return 'Слизь'
  } else if (type === 'plant') {
    return 'Растение'
  } else if (type === 'undead') {
    return 'Нежить'
  } else if (type === 'celestial_fiend') {
    return 'Исчадие или Небожитель'
  } else {
    return `Неизвестный тип ${type}`
  }
}

export const mapMonsterSize = (size: MonsterSize) => {
  if (size === 'tiny') {
    return 'Крошечное'
  } else if (size === 'small') {
    return 'Маленькое'
  } else if (size === 'medium') {
    return 'Среднее'
  } else if (size === 'large') {
    return 'Большое'
  } else if (size === 'huge') {
    return 'Огромное'
  } else if (size === 'gargantuan') {
    return 'Гигантское'
  } else if (size === 'small_medium') {
    return 'Маленькое или Среднее'
  } else if (size === 'large_huge') {
    return 'Большое или Огромное'
  } else if (size === 'huge_gargantuan') {
    return 'Огромное или Громадное'
  } else {
    return `Неизвестный размер ${size}`
  }
}

export const mapMonsterTreasure = (treasure: MonsterTreasure) => {
  if (treasure === 'any') {
    return 'Любые'
  } else if (treasure === 'arcana') {
    return 'Тайная магия'
  } else if (treasure === 'armaments') {
    return 'Вооружение'
  } else if (treasure === 'implements') {
    return 'Принадлежности'
  } else if (treasure === 'individual') {
    return 'Личные'
  } else if (treasure === 'relics') {
    return 'Реликвии'
  } else {
    return 'Неизвестный тип сокровища'
  }
}

export const mapMonsterTreasureLink = (treasure: MonsterTreasure) => {
  if (treasure === 'any') {
    return '/book-dmg-2024/chapter-7-random-items'
  } else if (treasure === 'arcana') {
    return '/book-dmg-2024/chapter-7-random-items#tablici_taynoy_magii'
  } else if (treasure === 'armaments') {
    return '/book-dmg-2024/chapter-7-random-items#tablici_vooruzheniya'
  } else if (treasure === 'implements') {
    return '/book-dmg-2024/chapter-7-random-items#tablici_prinadlezhnostey'
  } else if (treasure === 'individual') {
    return undefined
  } else if (treasure === 'relics') {
    return '/book-dmg-2024/chapter-7-random-items#tablici_relikviy'
  } else {
    return undefined
  }
}

export const mapEquipmentType = (type: EquipmentType) => {
  if (type === 'armor') {
    return 'Доспех'
  } else if (type === 'gear') {
    return 'Снаряжение'
  } else if (type === 'tool') {
    return 'Инструменты'
  } else if (type === 'weapon') {
    return 'Оружие'
  } else {
    return undefined
  }
}

export const mapRuleType = (type: RuleType) => {
  if (type === 'action') {
    return 'Действие'
  } else if (type === 'area_of_effect') {
    return 'Область воздействия'
  } else if (type === 'condition') {
    return 'Состояние'
  } else if (type === 'definition') {
    return 'Определение'
  } else if (type === 'hazard') {
    return 'Угроза'
  } else if (type === 'weapon_property') {
    return 'Свойство оружия'
  } else if (type === 'weapon_mastery') {
    return 'Свойство искусности'
  } else if (type === 'attitude') {
    return 'Отношение'
  } else {
    return undefined
  }
}
