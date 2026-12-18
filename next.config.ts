import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Um endereço só: lumiaclin.com.br (sem www) abria o mesmo site que o www,
  // e o Google dividia a autoridade entre os dois. O canonical já é o www.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "lumiaclin.com.br" }],
        destination: "https://www.lumiaclin.com.br/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    // Capas de post vindas do Supabase Storage (subidas pela Edge Function
    // upload-post-cover). Sem isto o next/image lança erro de hostname em
    // runtime — e, mais importante, é o que mantém o egress do Supabase
    // baixo: a Vercel busca a original uma vez e serve as versões
    // otimizadas do CDN dela, em vez de cada visitante puxar do Storage.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "zjjlnwyssucyloagqpqc.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
