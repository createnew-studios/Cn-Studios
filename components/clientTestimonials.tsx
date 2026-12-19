"use client";
import {useState} from "react";
import {AnimatePresence,motion} from "framer-motion";
import {ArrowLeft,ArrowRight,Quote} from "lucide-react";
// Add genuine client testimonials only; no copied reviews from the inspiration.
const testimonials: {quote:string;name:string;detail?:string}[] = [];
export default function ClientTestimonials(){
 const [index,setIndex]=useState(0),[direction,setDirection]=useState(1);
 const change=(step:number)=>{if(!testimonials.length)return;setDirection(step);setIndex(i=>(i+step+testimonials.length)%testimonials.length)};
 return <section id="testimonials" className="bg-[#071E23] px-6 py-24 text-[#F4EFE6]" aria-labelledby="reviews-heading" onKeyDown={e=>{if(e.key==="ArrowLeft")change(-1);if(e.key==="ArrowRight")change(1)}} tabIndex={-1}>
  <div className="mx-auto max-w-7xl"><div className="mb-10 flex items-end justify-between gap-5"><div><p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#FFD3AE]">Testimonials</p><h2 id="reviews-heading" className="text-4xl font-semibold tracking-tight md:text-6xl">What clients say<span className="text-[#FFD3AE]">.</span></h2></div>{testimonials.length>1&&<div className="flex gap-2"><button onClick={()=>change(-1)} aria-label="Previous testimonial" className="rounded-full border border-[#A9C0BB]/40 p-3 hover:bg-[#FFD3AE] hover:text-[#071E23]"><ArrowLeft/></button><button onClick={()=>change(1)} aria-label="Next testimonial" className="rounded-full border border-[#A9C0BB]/40 p-3 hover:bg-[#FFD3AE] hover:text-[#071E23]"><ArrowRight/></button></div>}</div>
  <div className="overflow-hidden rounded-3xl border border-[#A9C0BB]/20 bg-[#10343A] p-8 md:p-14"><Quote size={36} className="mb-6 text-[#FFD3AE]"/>{testimonials.length?<AnimatePresence mode="wait" custom={direction}><motion.figure key={index} custom={direction} initial={{opacity:0,x:direction*55}} animate={{opacity:1,x:0}} exit={{opacity:0,x:direction*-55}} transition={{duration:.4}}><blockquote className="text-2xl leading-relaxed md:text-4xl">&ldquo;{testimonials[index].quote}&rdquo;</blockquote><figcaption className="mt-8 text-[#A9C0BB]">{testimonials[index].name}{testimonials[index].detail&&" · "+testimonials[index].detail}</figcaption><p className="mt-8 text-xs text-[#A9C0BB]">{index+1} / {testimonials.length}</p></motion.figure></AnimatePresence>:<p className="max-w-2xl text-xl leading-relaxed text-[#A9C0BB]">Client stories are coming soon. Verified reviews will appear here in an animated, swipe-inspired carousel.</p>}</div></div>
 </section>;
}