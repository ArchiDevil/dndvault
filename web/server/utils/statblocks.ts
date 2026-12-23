import {Marked, type Token, type Tokens} from 'marked'

type Monster = {
  id: number
  statblock: string
}

type DirectiveToken = Tokens.Generic & {
  meta: {name: string}
  attrs: Record<string, unknown>
}

const isDirective = (token: Token, name: string): token is DirectiveToken =>
  token.type.startsWith('directive') &&
  (token as DirectiveToken).meta?.name === name

/**
 * `::statblock{id="123" level="4"}` in a book includes a creature's statblock
 * from its own entry (`monsters` in Directus) instead of a second copy of the
 * text. `level` replaces the heading level of the creature's `::sbheader`.
 *
 * Takes the tokens of a chapter, fetches the creatures it asks for in one
 * request, and returns the tokens with every `::statblock` replaced by the
 * tokens of the creature's text. The chapter then renders exactly like the
 * statblocks were pasted into it: headings, table of contents, everything.
 * A missing id stays visible instead of vanishing.
 */
export const withStatblocks = async (
  marked: Marked,
  tokens: Token[],
  backendAddress: string,
  headers: {Authorization: string}
): Promise<Token[]> => {
  const ids: number[] = []
  marked.walkTokens(tokens, (token) => {
    if (isDirective(token, 'statblock')) {
      ids.push(Number(token.attrs.id))
    }
  })
  if (ids.length === 0) {
    return tokens
  }

  // Directus does not return more than a page at a time, so the creatures are
  // read page by page until a page comes back short
  const monsters: Monster[] = []
  const pageSize = 100
  let offset = 0
  for (;;) {
    const {data} = await $fetch<{data: Monster[]}>(
      `${backendAddress}/items/monsters`,
      {
        headers,
        query: {
          filter: {id: {_in: [...new Set(ids)]}},
          fields: 'id,statblock',
          limit: pageSize,
          offset,
        },
      }
    )
    monsters.push(...data)
    if (data.length < pageSize) {
      break
    }
    offset += data.length
  }

  const statblocks = new Map(
    monsters.map((monster) => [monster.id, monster.statblock])
  )

  const expand = (token: Token): Token[] => {
    if (isDirective(token, 'statblock')) {
      const id = Number(token.attrs.id)
      const text =
        statblocks.get(id) ??
        `<aside class="statblock statblock-missing">Здесь должен быть статблок с ID ${id}, но что-то пошло не так, и его тут нет. Сообщите об ошибке с помощью кнопки внизу страницы, пожалуйста.</aside>`
      const included = marked.lexer(text)
      if (token.attrs.level !== undefined) {
        const level = Number(token.attrs.level)
        // replace sbheader level if provided
        marked.walkTokens(included, (inner) => {
          if (isDirective(inner, 'sbheader')) {
            inner.attrs.level = level
          }
        })
      }
      return [...included]
    }
    const inner = (token as Tokens.Generic).tokens
    if (inner) {
      ;(token as Tokens.Generic).tokens = inner.flatMap(expand)
    }
    return [token]
  }
  return tokens.flatMap(expand)
}
