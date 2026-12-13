import { readFile, writeFile } from 'node:fs/promises'

/** Writes a GitHub Pages 404 fallback that restores the originally requested path. */
const index = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')

const redirect = `<script>
  (function () {
    try {
      var base = '/texts'
      var path = location.pathname.replace(new RegExp('^' + base), '') || '/'
      sessionStorage.setItem('pages-redirect', path + location.search + location.hash)
      location.replace(base + '/')
    } catch (e) {}
  })()
</script>
`

await writeFile(
  new URL('../dist/404.html', import.meta.url),
  index.replace('</head>', `${redirect}</head>`),
)
