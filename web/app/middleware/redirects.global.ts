import {makeSlugLink} from '~~/shared/utils/links'

type EntityRedirect = {
  pattern: RegExp
  apiPath: string
  routePrefix: string
  // Needed when API returns original_title instead of originalTitle
  mapResponse?: (data: any) => {id: number; originalTitle: string}
}

// `to` takes the place of the matched part of the path; the rest is kept,
// so a book rule also redirects its chapters
type StaticRedirect = {
  pattern: RegExp
  to: string
}

type RedirectRule = StaticRedirect | EntityRedirect

const rules: RedirectRule[] = [
  {
    pattern: /^\/book-mm-2024(?=\/|$)/,
    to: '/book-mm-2025',
  },
  {
    pattern: /^\/feats\/(\d+)$/,
    apiPath: '/api/feats',
    routePrefix: '/feats',
  },
  {
    pattern: /^\/backgrounds\/(\d+)$/,
    apiPath: '/api/backgrounds',
    routePrefix: '/backgrounds',
  },
  {
    pattern: /^\/spells\/(\d+)$/,
    apiPath: '/api/spells',
    routePrefix: '/spells',
    mapResponse: (data) => ({
      id: data.id,
      originalTitle: data.original_title,
    }),
  },
  {
    pattern: /^\/facilities\/(\d+)$/,
    apiPath: '/api/facilities',
    routePrefix: '/facilities',
  },
  {
    pattern: /^\/magic-items\/(\d+)$/,
    apiPath: '/api/magic-items',
    routePrefix: '/magic-items',
  },
  {
    pattern: /^\/monsters\/(\d+)$/,
    apiPath: '/api/monsters',
    routePrefix: '/monsters',
  },
  {
    pattern: /^\/equipment\/(\d+)$/,
    apiPath: '/api/equipment',
    routePrefix: '/equipment',
  },
  {
    pattern: /^\/rules\/(\d+)$/,
    apiPath: '/api/rules',
    routePrefix: '/rules',
  },
]

export default defineNuxtRouteMiddleware(async (to) => {
  for (const rule of rules) {
    if ('to' in rule) {
      if (!rule.pattern.test(to.path)) continue
      return navigateTo(
        {
          path: to.path.replace(rule.pattern, rule.to),
          query: to.query,
          hash: to.hash,
        },
        {redirectCode: 308}
      )
    }

    const match = to.path.match(rule.pattern)
    if (!match) continue

    const id = match[1]
    const data = await $fetch(`${rule.apiPath}/${id}`)
    const entity = rule.mapResponse ? rule.mapResponse(data) : data
    return navigateTo(`${rule.routePrefix}/${makeSlugLink(entity)}`, {
      redirectCode: 308,
    })
  }
})
