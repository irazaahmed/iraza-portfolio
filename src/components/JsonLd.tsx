import { certifications, contacts, profile, siteUrl } from "@/data/portfolio";

/**
 * Site-wide structured data (schema.org) as a single @graph so search and
 * AI engines (Google AI Overviews, Gemini, Perplexity) can resolve Ahmed Raza
 * as a clear, well-described entity. Includes Person, WebSite and ProfilePage.
 */
export default function JsonLd() {
  const sameAs = [
    ...contacts
      .filter((c) => c.icon === "linkedin" || c.icon === "github" || c.icon === "x")
      .map((c) => c.href),
    "https://www.cybrumsolutions.dev",
  ];

  const personId = `${siteUrl}/#person`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: ["irazaahmed", "Hafiz Ahmed Raza", "Ahmed Raza AI"],
    url: siteUrl,
    image: `${siteUrl}${profile.photo}`,
    jobTitle: [
      "AI & SEO Expert",
      "Agentic AI Developer",
      "SEO & Local SEO Specialist",
      "Islamic Scholar",
      "Team Lead Translation",
      "Founder & CEO, Cybrum Solutions",
    ],
    description: profile.summary,
    email: contacts.find((c) => c.icon === "email")?.value,
    telephone: contacts.find((c) => c.icon === "whatsapp")?.value,
    sameAs,
    nationality: { "@type": "Country", name: "Pakistan" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    knowsLanguage: ["Urdu", "Arabic", "English"],
    knowsAbout: [
      "Artificial Intelligence",
      "Agentic AI",
      "Multi-agent Systems",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "Generative AI",
      "AI Automation",
      "WhatsApp Chatbots",
      "Search Engine Optimization (SEO)",
      "Local SEO",
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "Technical SEO",
      "Keyword Research",
      "Structured Data",
      "Full-Stack Web Development",
      "Next.js",
      "Python",
      "FastAPI",
      "Islamic Jurisprudence (Fiqh)",
      "Shariah Advisory",
      "Quranic Translation",
      "Arabic Language",
    ],
    hasOccupation: [
      {
        "@type": "Occupation",
        name: "Agentic AI Developer",
        occupationalCategory: "15-2051.00 Data Scientists / AI Specialists",
      },
      {
        "@type": "Occupation",
        name: "Team Lead Translation",
        occupationalCategory: "27-3091.00 Interpreters and Translators",
      },
      {
        "@type": "Occupation",
        name: "Islamic Scholar",
      },
      {
        "@type": "Occupation",
        name: "SEO & Local SEO Specialist",
        occupationalCategory: "13-1161.00 Market Research Analysts and Marketing Specialists",
      },
    ],
    worksFor: [
      {
        "@type": "Organization",
        name: "Dawat-e-Islami",
        department: { "@type": "Organization", name: "Translation Department (شعبہ تراجم)" },
      },
      {
        "@type": "Organization",
        "@id": "https://www.cybrumsolutions.dev/#organization",
        name: "Cybrum Solutions",
        url: "https://www.cybrumsolutions.dev",
        description:
          "AI agents, automation, chatbots, SEO, and web systems company founded by Ahmed Raza (irazaahmed).",
        founder: { "@id": personId },
      },
    ],
    alumniOf: [
      { "@type": "EducationalOrganization", name: "University of Karachi" },
      { "@type": "EducationalOrganization", name: "Tanzeem-ul-Madaris, Pakistan" },
      { "@type": "EducationalOrganization", name: "Jamia-Tul-Madina, Karachi" },
    ],
    hasCredential: certifications.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c,
    })),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Ahmed Raza (irazaahmed)",
    alternateName: "irazaahmed",
    description:
      "Official website of Ahmed Raza (irazaahmed), AI & SEO expert, Islamic Scholar, Agentic AI Developer, and SEO & Local SEO specialist based in Karachi, Pakistan.",
    publisher: { "@id": personId },
    inLanguage: "en",
  };

  const profilePage = {
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: "Ahmed Raza, AI & SEO Expert (irazaahmed)",
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": personId },
    mainEntity: { "@id": personId },
    inLanguage: "en",
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [person, website, profilePage],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be injected as raw text
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
