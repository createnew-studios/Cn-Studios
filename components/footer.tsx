
import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";

type Social = {
  name: string;
  handle: string;
  href: string;
  bg: string;
  icon: ReactNode;
};

const socials: Social[] = [
  {
    name: "YouTube",
    handle: "/CreateNew",
    href: "https://youtube.com/@CreateNew",
    bg: "bg-[#e11d1d]",
    icon: <path d="M8 6.5v11l9-5.5z" />,
  },
  {
    name: "Instagram",
    handle: "@create__new4",
    href: "https://instagram.com/create__new4",
    bg: "bg-gradient-to-tr from-[#fdc468] via-[#e1306c] to-[#6b3fd1]",
    icon: (
      <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM17.3 5.8a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2z" />
    ),
  },
  {
    name: "LinkedIn",
    handle: "/create-new",
    href: "https://linkedin.com/company/create-new",
    bg: "bg-[#0a66c2]",
    icon: (
      <path d="M4.5 9h3.5v11H4.5zM6.25 3.5a2 2 0 110 4 2 2 0 010-4zM10 9h3.3v1.5c.5-.9 1.7-1.8 3.4-1.8 3.5 0 4.1 2.3 4.1 5.3V20h-3.5v-5.2c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H10z" />
    ),
  },
  {
    name: "Pinterest",
    handle: "/create-new",
    href: "https://pinterest.com/create-new",
    bg: "bg-[#d3122a]",
    icon: (
      <path d="M12.2 2C6.7 2 4 5.7 4 8.8c0 1.9.7 3.5 2.2 4.1.2.1.5 0 .5-.3l.2-.9c.1-.3 0-.4-.1-.6-.4-.5-.7-1.1-.7-2 0-2.5 1.9-4.7 4.9-4.7 2.7 0 4.2 1.6 4.2 3.8 0 2.9-1.3 5.3-3.2 5.3-1.1 0-1.9-.9-1.6-2 .3-1.3.9-2.7.9-3.6 0-.8-.4-1.5-1.4-1.5-1.1 0-2 1.2-2 2.7 0 1 .3 1.6.3 1.6l-1.3 5.5c-.3 1.6 0 3.6 0 3.8 0 .1.2.2.3.1.1-.2 1.5-2 2-3.8l.7-2.7c.4.7 1.4 1.3 2.5 1.3 3.3 0 5.5-3 5.5-7C19.8 4.8 17.2 2 12.2 2z" />
    ),
  },
  {
    name: "Fiverr",
    handle: "/mdjavedakhtar1",
    href: "https://fiverr.com/mdjavedakhtar1",
    bg: "bg-[#1dbf73]",
    icon: (
      <path d="M15.5 8.5h2.2v1.3h.1c.4-.8 1.2-1.4 2.2-1.4V11c-1.6-.2-2.3.5-2.3 1.9V17h-2.2zM12.7 5.2h-1.8c-1.2 0-2 .8-2 2v1.3H7.2V11h1.7v6h2.3v-6h1.9V8.5h-1.9v-.9c0-.5.2-.6.6-.6h1.3z" />
    ),
  },
  {
    name: "Upwork",
    handle: "/create-new",
    href: "https://upwork.com/freelancers/create-new",
    bg: "bg-[#14a800]",
    icon: (
      <path
        transform="translate(1 .5) scale(.96)"
        d="M16.6 13.2c-.9 0-1.7-.4-2.4-1 .3-1.3.7-3.2 2.4-3.2 1.3 0 2.3 1 2.3 2.1s-1 2.1-2.3 2.1zm0-6.3c-2.2 0-3.8 1.4-4.5 3.7-.9-1.3-1.6-3.2-2-4.8H7.4v5.9c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2V5.8H.8v5.9c0 2.4 2 4.4 4.4 4.4s4.4-2 4.4-4.4V9.5c.4.9.9 1.8 1.6 2.6L9.7 19h2.3l1.3-6.1c.8.5 1.8.8 2.8.8 2.6 0 4.6-1.9 4.6-4.4 0-2.5-2-4.4-4.1-4.4z"
      />
    ),
  },
];

export default function Footer({ id }: { id: string }) {
  return (
    <footer id={id} className="w-full bg-[#071E23] px-6 py-12 text-white overflow-x-hidden">

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-80 lg:flex-row lg:items-center lg:gap-10">

        {/* Brand */}
        <div className="flex flex-col items-center justify-center gap-4 border-b border-white/[0.14] pb-7 text-center sm:flex-row sm:gap-5 lg:flex-none lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">

          <Image
            src="/CnLogo1.png"
            alt="Logo"
            width={160}
            height={60}
            priority
            className="h-20 w-auto md:h-20"
          />

          <span className="hidden h-[45px] w-px bg-white/[0.14] sm:block" />

          <h2 className="whitespace-nowrap text-[26px] font-extrabold tracking-tight sm:text-[30px] lg:text-[32px]">
            Create New
          </h2>
        </div>

        {/* Social Links */}
        <nav
          aria-label="Social profiles"
          className="min-w-0 flex-1"
        >

          <div className="mb-5 flex items-center justify-center gap-[18px] lg:justify-start">
            <span className="whitespace-nowrap text-xs font-bold uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.3em]">
              Connect with us
            </span>

            <i className="h-px flex-1 bg-white/[0.14]" />
          </div>

          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">

            {socials.map((s) => (
              <li key={s.name}>
                <Link
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name}: ${s.handle}`}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.14] bg-white/[0.035] px-2 py-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1fb5ad] hover:bg-[#1fb5ad]/10 focus-visible:border-[#1fb5ad] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1fb5ad]"
                >
                  {/* Social Icon */}
                  <span
                    className={`grid h-8 w-8 flex-none place-items-center rounded-full ${s.bg}`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="h-[18px] w-[18px] fill-white"
                    >
                      {s.icon}
                    </svg>
                  </span>

                  {/* Social Name and Handle */}
                  <span className="flex min-w-0 flex-col gap-[3px] text-xs leading-[1.1]">
                    <b className="truncate font-bold">
                      {s.name}
                    </b>

                    <small className="truncate text-[11px] text-[#c9d6d6]">
                      {s.handle}
                    </small>
                  </span>

                </Link>
              </li>
            ))}

          </ul>
        </nav>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/[0.12] pt-5 text-center">
        <p className="text-xs text-[#A9C0BB] sm:text-sm">
          © {new Date().getFullYear()} Create New. All rights reserved.
        </p>
      </div>

    </footer>
  );
}
