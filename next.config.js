/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: every page becomes plain HTML in out/.
  //
  // This site has no API routes, no dynamic segments and nothing that reads
  // cookies, headers or searchParams — so there is no server work to do. A
  // Next.js adapter (vinext or OpenNext) would run a Worker to render pages
  // that never change, which costs invocations and pins the project to a
  // fast-moving toolchain for no benefit.
  //
  // As plain files it deploys the same way the admin does: Workers Static
  // Assets, configured in wrangler.jsonc.
  output: "export",

  // next/image's optimizer needs a server. Nothing here uses it today, but this
  // keeps a future <Image> from breaking the export.
  images: { unoptimized: true },

  // Export writes one directory per route (/origin/index.html), so links work
  // without server-side rewriting.
  trailingSlash: true,
}

module.exports = nextConfig
