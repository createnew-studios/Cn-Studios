"use client";
import { motion } from "framer-motion";
// Add verified collaborator names and logo paths here. Don't claim reference site's clients.
const channels: { name: string; logo?: string }[] = [];
export default function ChannelsWorkedWith() {
  return <section className="overflow-hidden border-y border-[#A9C0BB]/15 bg-[#10343A]/30 py-20 text-[#F4EFE6]" aria-labelledby="channels-heading">
    <div className="mx-auto max-w-7xl px-6"><p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#FFD3AE]">Collaborations</p><h2 id="channels-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">Channels we&apos;ve worked with.</h2></div>
    {channels.length ? <div className="mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"><motion.div className="flex w-max gap-5" animate={{x:["0%","-50%"]}} transition={{x:{duration:30,repeat:Infinity,ease:"linear"}}}>{[...channels,...channels].map((channel,i)=><div key={channel.name+i} className="flex min-w-60 items-center justify-center gap-3 rounded-2xl border border-[#A9C0BB]/25 bg-[#10343A] px-7 py-6 font-semibold">{channel.logo && <img alt="" src={channel.logo} className="h-10 w-10 object-contain"/>}{channel.name}</div>)}</motion.div></div> : <p className="mx-auto mt-10 max-w-7xl px-6 text-[#A9C0BB]">Channel highlights coming soon. Verified collaborators will appear in the animated showcase.</p>}
  </section>;
}