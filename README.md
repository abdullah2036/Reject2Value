<p align="center">
  <img src=".github/assets/banner.svg" alt="Reject2Value · لرجيعك قيمة" width="100%">
</p>

<p align="center">
  <a href="https://reject2value.vercel.app"><img alt="Live" src="https://img.shields.io/badge/live-reject2value.vercel.app-07DDB9?style=flat-square&logo=vercel&logoColor=white"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-0C1975?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-1971E5?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Supabase Postgres" src="https://img.shields.io/badge/Supabase-Postgres-3FBFFF?style=flat-square&logo=supabase&logoColor=white">
  <img alt="Arabic RTL" src="https://img.shields.io/badge/UI-Arabic%20RTL-0C1975?style=flat-square">
  <img alt="Miyahthon" src="https://img.shields.io/badge/Miyahthon-hackathon-E8B04B?style=flat-square">
</p>

<div dir="rtl" align="center">

**منصة سعودية تقيس قيمة رجيع محطات التحلية بمؤشر RVI، وتوثّقها مخبريًا،<br>وتعرضها على الشركات والمستثمرين دون الإفصاح عن اسم المحطة.**

</div>

<p align="center">
  <a href="https://reject2value.vercel.app"><b>Open the platform</b></a> ·
  <a href="https://reject2value.vercel.app/market">Browse opportunities</a> ·
  <a href="https://reject2value.vercel.app/rvi">How RVI works</a>
</p>

---

## Overview

Desalination plants discharge large volumes of reject brine, much of it carrying recoverable value: magnesium, calcium,
industrial salt, or water fit for irrigation. **Reject2Value** turns that brine into verified, investable opportunities.
A plant uploads its sample data, the platform's AI layer analyses it and scores it with the **Reject Value Index (RVI)**,
the Reject2Value team verifies it against a lab result, and the opportunity is listed anonymously for companies and
investors. The plant's identity is revealed only after the plant approves an interested partner and an NDA is signed.

## How it works

```mermaid
flowchart LR
    A([Plant uploads<br/>a brine sample]) --> B[AI analysis<br/>+ RVI score]
    B --> C[Lab<br/>verification]
    C --> D[Anonymous<br/>opportunity]
    D --> E[Partner<br/>interest]
    E --> F[Plant approval<br/>+ NDA]
    F --> G([Identity revealed<br/>deal confirmed])

    classDef plant fill:#0C1975,stroke:#0C1975,color:#fff
    classDef team fill:#1971E5,stroke:#1971E5,color:#fff
    classDef partner fill:#07DDB9,stroke:#07DDB9,color:#0C1975
    class A,F plant
    class B,C,D team
    class E,G partner
```

| | Side | What they do on the platform |
|---|---|---|
| 🏭 | **Plants** · أصحاب الرجيع | Upload Excel/CSV or enter a sample by hand, get a full composition, two value paths and an RVI score, request verification, review offers, approve a partner and confirm the deal. A live measurement-unit page streams readings. |
| 🧪 | **Reject2Value team** · الوسيط | Run the pipeline: lab verification (sensor vs lab, ±15 % gate, re-score), publish anonymised opportunities, send smart partner matches, record deal value and commission, and follow quarterly revenue. |
| 🤝 | **Companies & investors** · الشركاء | Browse, filter, search and export verified opportunities, express interest, sign the NDA, see the plant once approved, and confirm the deal. |

Every hand-off is announced by a branded Arabic email, and screens refresh live so each side sees the other's action
without reloading.

## Reject Value Index

<p align="center"><b>RVI = 0.35·C + 0.25·Q + 0.25·E + 0.15·D</b></p>

| | Component | | Weight |
|:-:|---|---|:-:|
| **C** | Composition quality | جودة التركيب | 35 % |
| **Q** | Quantity | الكمية | 25 % |
| **E** | Economic feasibility | الجدوى الاقتصادية | 25 % |
| **D** | Data reliability (sensor vs lab) | موثوقية البيانات | 15 % |

`0–49` not published · `50–69` needs further study · `70–100` published after lab verification

## AI layer

The analysis runs inside the platform, with no calls to outside AI services, so sample data never leaves it.

- **Soft sensor:** the LightGBM model from [reject2valueAI](https://github.com/abdullah2036/reject2valueAI), evaluated
  natively in TypeScript, with a physics-based estimate (clearly labelled) when no trained model is loaded.
- **Decision engine:** Mg(OH)₂ recovery economics and FAO-29 irrigation water classes.
- **Smart import:** recognises Arabic and English column names, fixes units and flags implausible rows.
- **Partner matching:** ranks companies by fit for every published opportunity.

## Privacy by design

- Opportunities are anonymous. A plant's name appears only after the plant approves the partner **and** an NDA is signed.
- Passwordless sign-in with one-time email codes that are hashed at rest, expire quickly and are rate-limited.
- Signed, HTTP-only session cookies. Team accounts require a password **and** an emailed code.
- Row-level security on every database table, strict security headers, and no internal details exposed publicly.

## Built with

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-0C1975?style=for-the-badge&logo=react&logoColor=61DAFB">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-1971E5?style=for-the-badge&logo=typescript&logoColor=white">
  <img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-0C1975?style=for-the-badge&logo=postgresql&logoColor=white">
  <img alt="Supabase" src="https://img.shields.io/badge/Supabase-1C1C1C?style=for-the-badge&logo=supabase&logoColor=3ECF8E">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white">
  <img alt="Gmail" src="https://img.shields.io/badge/Gmail-1971E5?style=for-the-badge&logo=gmail&logoColor=white">
</p>

```
app/            pages and API routes
components/     screens and their client logic
lib/ai/         analysis, soft sensor, decision engine, RVI, import mapping, matching
lib/data/       samples, pipeline, deals, revenue
lib/auth/       sign-in codes, sessions, roles
lib/email/      Arabic email templates and delivery
db/migrations/  database schema
public/welcome/ exhibition ticket page, served at /welcome (the QR on the booth sign opens it)
```

---

<p align="center">
  <img src="public/favicon.svg" width="28" alt=""><br>
  <sub>Built by the <b>Reject2Value</b> team for <b>ميّاهثون · Miyahthon</b></sub>
</p>
