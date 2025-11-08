/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: ['static2.finnhub.io', 'image.cnbcfm.com'], // add the Finnhub domain
    },
};

module.exports = nextConfig;
