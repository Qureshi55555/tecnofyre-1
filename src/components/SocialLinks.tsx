import type { ReactNode } from "react";
import { contact } from "@/lib/content";
import { WhatsAppIcon, whatsappLink } from "./WhatsAppButton";

const P = {
  facebook:
    "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  instagram:
    "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
  linkedin:
    "M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM6.9 5.4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM5.5 10h2.8v8.5H5.5zM10.2 10h2.7v1.2c.4-.8 1.4-1.4 2.7-1.4 2.6 0 3.2 1.7 3.2 3.9v4.8h-2.8v-4.3c0-1.1-.2-1.9-1.3-1.9s-1.8.8-1.8 1.9v4.3h-2.7z",
};

function Icon({ d, evenodd = false }: { d: string; evenodd?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden="true">
      <path d={d} fillRule={evenodd ? "evenodd" : "nonzero"} />
    </svg>
  );
}

type Props = { tone?: "light" | "dark"; whatsapp?: boolean; className?: string };

export default function SocialLinks({ whatsapp = true, className = "" }: Props) {
  type Item = { label: string; href: string; bg: string; icon: ReactNode };
  const xUrl = contact.X ?? (contact as { X?: string }).X;

  const all: (Item | null)[] = [
    whatsapp && contact.whatsapp
      ? {
          label: "WhatsApp",
          href: whatsappLink(),
          bg: "bg-[#25D366] hover:bg-[#1EBE5D]",
          icon: <WhatsAppIcon className="h-[18px] w-[18px]" />,
        }
      : null,
    contact.linkedin
      ? {
          label: "LinkedIn",
          href: contact.linkedin,
          bg: "bg-[#0A66C2] hover:bg-[#004182]",
          icon: <Icon d={P.linkedin} evenodd />,
        }
      : null,
    contact.instagram
      ? {
          label: "Instagram",
          href: contact.instagram,
          bg: "bg-[#E4405F] hover:bg-[#D62E4E]",
          icon: <Icon d={P.instagram} />,
        }
      : null,
    contact.facebook
      ? {
          label: "Facebook",
          href: contact.facebook,
          bg: "bg-[#1877F2] hover:bg-[#166FE5]",
          icon: <Icon d={P.facebook} />,
        }
      : null,
    xUrl
      ? {
          label: "X",
          href: xUrl,
          bg: "bg-[#111111] hover:bg-[#27272A]",
          icon: <Icon d={P.x} />,
        }
      : null,
  ];

  const items = all.filter((i): i is Item => i !== null);
  if (!items.length) return null;

  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`} aria-label="Tecnofyre on social media">
      {items.map((i) => (
        <li key={i.label}>
          <a
            href={i.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor
            aria-label={`Tecnofyre on ${i.label}`}
            title={i.label}
            className={`grid h-10 w-10 place-items-center rounded-full text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine ${i.bg}`}
          >
            {i.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}