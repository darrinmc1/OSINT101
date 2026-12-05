/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Old or guessed URLs that used to 404.
      { source: "/refund", destination: "/refunds", permanent: true },
      { source: "/login", destination: "/sign-in", permanent: true },
      // Short lesson URLs for the ExifTool and Metagoofil lessons.
      { source: "/modules/exiftool", destination: "/modules/exiftool-file-metadata", permanent: true },
      { source: "/modules/metagoofil", destination: "/modules/metagoofil-public-documents", permanent: true },
    ]
  },
}

export default nextConfig
