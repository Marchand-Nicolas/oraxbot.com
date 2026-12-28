/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return ["client", "server"].map((name) => ({
      source: `/.well-known/matrix/${name}`,
      headers: [
        { key: "Content-Type", value: "application/json" },
        { key: "Access-Control-Allow-Origin", value: "*" },
      ],
    }))
  },
}

module.exports = nextConfig
