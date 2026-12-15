
import Image from "next/image";

const OWNERS = [
  {
    name: "Javed Akhtar",
    role: "Owner",
    image: "/ownerImages/javedImage.jpg",
    email: "owner1@example.com",
    instagram: "https://instagram.com/yourhandle1",
  },
  {
    name: "Ishan Shrivastava",
    role: "Owner",
    image: "/ownerImages/ishanImage.jpg",
    email: "owner2@example.com",
    instagram: "https://instagram.com/yourhandle2",
  },
];

const DETAILS = [
  ["What I do", "I create thoughtful brand experiences through motion, storytelling, and creative leadership."],
  ["My background", "Over the years, my role has evolved from making things to helping shape them. Today, I focus on bringing together storytelling, systems thinking, and collaboration to create work that feels both thoughtful and impactful."],
  ["My approach", "I care as much about people as pixels. My approach combines systems thinking, storytelling, and collaboration to create work that scales without losing its emotional impact."],
  ["Beyond the work", "I advocate for women and parents in creative industries through Mothers of Mograph. Passionate about mentorship, community building, gardening, cooking, making things with my hands and creating a life where meaningful work and family can coexist."],
];

const MailIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[26px] fill-current">
    <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13zm2.2.5L12 12.2 19.8 6H4.2zM20 7.9l-7.4 5.9a1 1 0 0 1-1.2 0L4 7.9V18h16V7.9z" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[26px] fill-current">
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm5.2-3.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" />
  </svg>
);

const iconLink =
  "inline-flex text-[#F4EFE6] transition duration-200 hover:-translate-y-0.5 hover:scale-110 hover:text-[#FFD3AE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD3AE] motion-reduce:transition-none";

/* Slide-up + fade-in used by the overlay and each line of text.
   On touch devices (no hover) everything is simply visible. */
const reveal =
  "transition duration-500 ease-out motion-reduce:transition-none " +
  "[@media(hover:hover)]:translate-y-5 [@media(hover:hover)]:opacity-0 " +
  "[@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 " +
  "[@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100";

export default function AboutOwners({ owners = OWNERS, details = DETAILS }) {
  return (
    <div className="min-h-screen bg-[#071E23] text-[#F4EFE6]">
      <main className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 px-6 py-[60px] font-sans lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:px-[50px] lg:pt-[100px]">
        <section className="min-w-0">
          <h1 className="mb-9 text-[34px] font-medium leading-none tracking-[-0.04em] text-[#F4EFE6] sm:mb-14 sm:text-[64px]">
            ABOUT US
          </h1>
          <dl>
            {details.map(([label, text]) => (
              <div
                key={label}
                className="mb-10 grid grid-cols-1 gap-2 sm:grid-cols-[minmax(120px,200px)_minmax(0,1fr)] sm:gap-6"
              >
                <dt className="text-[12px] uppercase tracking-[-0.01em] text-[#A9C0BB]">
                  {label}
                </dt>
                <dd className="break-words text-sm leading-[1.3] tracking-[-0.03em] text-[#F4EFE6] xl:text-[20px]">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-label="Owners" className="mt-24 flex flex-wrap justify-center gap-6 lg:flex-nowrap">
          {owners.map((o) => (
            <article
              key={o.name}
              className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden sm:w-[330px] lg:w-[clamp(260px,24vw,330px)]"
            >
              {/* Photo: slow zoom on hover */}
              <Image
                src={o.image}
                alt={o.name}
                fill
                sizes="(max-width: 640px) 100vw, 330px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-within:scale-105 motion-reduce:transition-none"
              />

              {/* Teal gradient: bottom half only */}
              <div
                className={`${reveal} absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(7,30,35,0.98)_0%,rgba(16,52,58,0.90)_45%,transparent_100%)]`}
                aria-hidden="true"
              />

              {/* Text + icons: each line staggers in */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-4 pb-10 text-center">
                <h2 className={`${reveal} mb-3 text-2xl font-semibold text-[#F4EFE6] delay-75`}>
                  {o.name}
                </h2>
                <p className={`${reveal} mb-5 text-[15px] font-semibold uppercase tracking-[0.18em] text-[#FFD3AE] delay-150`}>
                  {o.role}
                </p>
                <div className={`${reveal} flex gap-[22px] delay-200`}>
                  <a href={`mailto:${o.email}`} aria-label={`Email ${o.name}`} className={iconLink}>
                    <MailIcon />
                  </a>
                  <a
                    href={o.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${o.name} on Instagram`}
                    className={iconLink}
                  >
                    <InstagramIcon />
                  </a>
                </div>
              </div>

              {/* Accent bar that grows from the left on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[6px] origin-left bg-[#FFD3AE] transition-transform duration-500 ease-out [@media(hover:hover)]:scale-x-0 [@media(hover:hover)]:group-hover:scale-x-100 [@media(hover:hover)]:group-focus-within:scale-x-100 motion-reduce:transition-none"
              />
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
