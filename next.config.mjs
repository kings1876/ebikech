import path from 'node:path';

const nextConfig = {
  trailingSlash: true,
  // On a hosting platform (Vercel sets NEXT_ADAPTER_PATH) the platform's adapter takes the prerendered pages away before
  // any post-build step can touch them, so this wrapper defers the framework scripts first (scripts/defer-js.mjs) and
  // then forwards to the platform's adapter. Locally the same step runs as `node scripts/defer-js.mjs` after the build.
  ...(process.env.NEXT_ADAPTER_PATH ? { adapterPath: path.resolve('scripts/defer-adapter.mjs') } : {}),
  // Lead product images are resized by Vercel and cached for a year (keeps the monthly transformation count low)
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 31536000,
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.shopify.com' }, { protocol: 'https', hostname: 'embed.widencdn.net' }, { protocol: 'https', hostname: 'd1mo5ln9tjltxq.cloudfront.net' }, { protocol: 'https', hostname: 'file.cube.eu' }, { protocol: 'https', hostname: 'images2.giant-bicycles.com' }, { protocol: 'https', hostname: 'haibike.com' }, { protocol: 'https', hostname: 'resource.pon.bike' }, { protocol: 'https', hostname: 'assets.r-m.de' }, { protocol: 'https', hostname: 'static.scott-sports.com' }, { protocol: 'https', hostname: 'resources.specialized.com' }, { protocol: 'https', hostname: 'cdn.sanity.io' }, { protocol: 'https', hostname: 'thoemus.ch' }, { protocol: 'https', hostname: 'media.trekbikes.com' }],
  },
  reactStrictMode: true,
  poweredByHeader: false,
  // Old blog posts were replaced by buying guides; keep their URLs working.
  async redirects() {
    const to = {
      de: { p45: '/blog/e-bike-45-km-h-kaufen/', mtb: '/blog/e-mountainbike-kaufen/', idx: '/blog/' },
      fr: { p45: '/fr/blog/acheter-velo-electrique-45-km-h/', mtb: '/fr/blog/acheter-vtt-electrique/', idx: '/fr/blog/' },
      it: { p45: '/it/blog/acquistare-e-bike-45-km-h/', mtb: '/it/blog/acquistare-mountain-bike-elettrica/', idx: '/it/blog/' },
    };
    const old = [
      ['de', 'e-bike-25-oder-e-bike-45', 'p45'],
      ['fr', 'e-bike-25-ou-e-bike-45', 'p45'],
      ['it', 'e-bike-25-o-e-bike-45', 'p45'],
      ['de', 'akku-und-reichweite-verstehen', 'mtb'],
      ['fr', 'comprendre-batterie-et-autonomie', 'mtb'],
      ['it', 'capire-batteria-e-autonomia', 'mtb'],
      ['de', 'e-bike-akku-richtig-laden-und-lagern', 'idx'],
      ['fr', 'bien-charger-et-stocker-la-batterie', 'idx'],
      ['it', 'caricare-e-conservare-la-batteria', 'idx'],
      ['de', 'mittelmotor-oder-nabenmotor', 'mtb'],
      ['fr', 'moteur-central-ou-moteur-de-moyeu', 'mtb'],
      ['it', 'motore-centrale-o-motore-nel-mozzo', 'mtb'],
    ];
    // One address per page: www and the previous domain (e-bikes-zuverkaufen.ch, same paths) forward to the main domain
    // with a permanent redirect, so search engines move the old address's ranking signals to the new one.
    // Pages keep their trailing slash and files (sitemap.xml, images) do not, so each host gets three rules in this order.
    const main = 'https://ebike-zu-verkaufen.ch';
    const toMainDomain = ['www\\.ebike-zu-verkaufen\\.ch', 'e-bikes-zuverkaufen\\.ch', 'www\\.e-bikes-zuverkaufen\\.ch'].flatMap((host) => {
      const has = [{ type: 'host', value: host }];
      return [
        { source: '/:path(.*\\.[a-zA-Z0-9]+)', has, destination: `${main}/:path`, permanent: true },
        { source: '/', has, destination: `${main}/`, permanent: true },
        { source: '/:path+', has, destination: `${main}/:path+/`, permanent: true },
      ];
    });
    return [
      ...toMainDomain,
      ...old.map(([lang, slug, target]) => ({
        source: `${lang === 'de' ? '' : '/' + lang}/blog/${slug}/`,
        destination: to[lang][target],
        permanent: true,
      })),
    ];
  },
  async headers() {
    const security = process.env.NODE_ENV === 'production'
      ? [{
          source: '/:path*',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
            {
              key: 'Content-Security-Policy',
              // Next.js bootstraps with inline scripts; product photos are hotlinked from manufacturer CDNs (https:)
              value: ["default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob: https:", "font-src 'self' data:", "connect-src 'self'", "frame-ancestors 'self'", "base-uri 'self'", "form-action 'self'", "object-src 'none'"].join('; '),
            },
          ],
        }]
      : [];
    return [
      ...security,
      {
        // Keep the *.vercel.app preview/default addresses out of search indexes;
        // only the custom domain should be indexed.
        source: '/:path*',
        has: [{ type: 'host', value: '(?<host>.+\\.vercel\\.app)' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
