import Image from "next/image";
import { happyClients } from "@/Data/Data";

export default function HappyClientsSection() {
  if (happyClients.length === 0) return null;

  return (
    <section aria-labelledby="happy-clients-heading" className="py-12 border-b border-border">
      <div className="container mx-auto px-6">
        <h2
          id="happy-clients-heading"
          className="mb-12 text-center text-2xl uppercase tracking-[0.2em] text-muted-foreground  font-serif"
        >
          Happy clients
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {happyClients.map(({ name, logo }) => (
            <li
              key={name}
              className={`flex h-20 w-44 items-center justify-center rounded-xl  p-3 bg-white"
              }`}
            >
              <Image
                src={logo}
                alt={name}
                width={380}
                height={280}
                className="h-26 w-auto max-w-40 object-contain opacity-35 transition-opacity duration-300 hover:opacity-100"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
