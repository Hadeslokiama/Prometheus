<div align="center">
  <a href="">
    <img src="app/ZLogo.png" alt="Zorion Logo" width="130">
  </a>
</div>

## Overview
The name <strong>Prometheus</strong> was chosen to represent the Titan's symbolic gift of fire, a symbol of knowledge, power, and progress to humanity. Just as Prometheus brought fire to spark human progress, this tool provides users with the means to create complex, secure passwords and raise awareness about password breaches.

The password generator is designed to help users create complex passwords and raise awareness about compromised credentials through breach monitoring. By improving cybersecurity practices, this initiative aims to contribute to a safer digital environment, emphasizing the importance of proactive measures in protecting personal information and advancing overall online safety.

---

## Technologies

### Frontend
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Shadcn UI](https://img.shields.io/badge/Shadcn_ui-3b82f6?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![HTML (JSX)](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
![ShadCN](https://img.shields.io/badge/shadcn%2Fui-303030?style=for-the-badge&logo=shadcnui&logoColor=white)

### Password Logic
![Custom TS Functions](https://img.shields.io/badge/Custom_TS_Functions-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Web Crypto API](https://img.shields.io/badge/Web_Crypto_API-4A90E2?style=for-the-badge&logo=javascript&logoColor=white)
![Zxcvbn](https://img.shields.io/badge/zxcvbn-4A90E2?style=for-the-badge&logo=javascript&logoColor=white)
![HaveIBeenPwned API](https://img.shields.io/badge/HaveIBeenPwned-FF6600?style=for-the-badge&logo=api&logoColor=white)

### Backend
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-00C389?style=for-the-badge&logo=redis&logoColor=white)

### Deployment
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## Why Vercel?

The project is deployed on Vercel due to its seamless integration with Next.js, enabling automatic builds and deployments without manual server management. Vercel's global CDN ensures fast and reliable performance worldwide, allowing the developer to focus on feature development while the platform handles hosting and scalability.

The live site can be viewed here: https://prometheus-forge.vercel.app/

---

## Security Architecture

Prometheus is built so that a plaintext password never leaves the browser and never touches the network.

**Data flow:**
```
User password input
      ↓
Web Crypto API hashes it (SHA-1) in-browser
      ↓
First 5 hex characters POST to /api/check-password
      ↓
API route validates prefix format → rate limit check (Upstash)
      ↓
Server fetches HIBP range endpoint — no API key required
      ↓
Server matches suffix, returns breach count
      ↓
UI renders: Breached / Clean / Inconclusive
```

**Key security decisions:**
- `crypto.getRandomValues()` used for all password generation — never `Math.random()`
- SHA-1 hashing runs client-side via the native Web Crypto API
- HIBP k-Anonymity: only a 5-character hash prefix is transmitted — the full hash and plaintext stay in the browser
- `/api/check-password` is rate-limited to 15 requests per IP per minute via Upstash Redis
- Security headers enforced in `next.config.ts`: CSP, X-Frame-Options, nosniff, no-referrer
- No API key required for HIBP — the range endpoint is unauthenticated by design

---

## Browser Support

| Browser | Minimum Version |
|---|---|
| Chrome | 100+ |
| Firefox | 100+ |
| Safari | 15+ |

Internet Explorer is not supported. Web Crypto API `subtle.digest` is natively available in all supported browsers — no polyfill required.