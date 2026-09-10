import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // /drop is gone; the es-only copy of the energy post is now one post
      { source: "/drop", destination: "/blog", permanent: true },
      {
        source: "/blog/energia-liberadora-mundo-helenistico-era-digital",
        destination: "/blog/energy-liberator-hellenistic-digital-era",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
