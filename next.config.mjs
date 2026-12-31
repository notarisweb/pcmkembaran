/** @type {import('next').NextConfig} */
// Menggunakan library yang lebih modern untuk menghindari WorkerError
import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public", // Lokasi file service worker
  cacheOnFrontEndNav: true, // Meningkatkan kecepatan navigasi
  aggressiveFrontEndNavCaching: true, // Caching lebih agresif untuk performa
  // Radio metadata is time-sensitive: do not replay a cached status when offline.
  extendDefaultRuntimeCaching: true,
  workboxOptions: {
    runtimeCaching: [{
      urlPattern: ({sameOrigin, url}) => sameOrigin && (/^\/api\/(radio-|get-current-radio)/.test(url.pathname) || url.pathname === "/radio/stream.php"),
      handler: "NetworkOnly",
      options: {cacheName: "pcm-radio-live"}
    }]
  },
  reloadOnOnline: true, // Muat ulang otomatis saat koneksi kembali
  disable: process.env.NODE_ENV === "development", // Matikan di mode dev agar tidak mengganggu
});

const nextConfig = {
  // Solusi untuk error Turbopack & Call retries exceeded
  turbopack: {}, 
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io', // Tetap izinkan gambar dari Sanity
      },
    ],
  },
};

export default withPWA(nextConfig);