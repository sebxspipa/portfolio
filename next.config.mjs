/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig = {
  reactStrictMode: true,
  /**
   * Si la web vive en una subruta (ej. usuario.github.io/repo/ o dominio.com/portfolio),
   * define en el host: NEXT_PUBLIC_BASE_PATH=/repo  (sin barra final)
   * y vuelve a desplegar. Si la raíz es /, déjalo vacío.
   */
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
