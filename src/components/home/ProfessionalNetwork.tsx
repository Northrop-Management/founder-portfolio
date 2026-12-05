"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import {
  companies,
  companyPageContent,
} from "@/data/professionalNetwork";

export default function ProfessionalNetwork() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="companies" aria-labelledby="companies-heading" className="relative overflow-hidden bg-white px-5 py-24 text-[#142238] md:px-12 md:py-28 lg:px-20">
      <div aria-hidden="true" className="absolute inset-0 opacity-35" style={{ backgroundImage:"linear-gradient(rgba(82,127,223,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(82,127,223,.09) 1px,transparent 1px)",backgroundSize:"64px 64px",maskImage:"linear-gradient(to bottom,black,transparent 65%)" }} />
      <div className="relative mx-auto max-w-[1360px]">
        <motion.p initial={reduceMotion?false:{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="text-xs font-semibold uppercase tracking-[0.28em] text-[#527FDF]">{companyPageContent.label}</motion.p>
        <div className="mt-6 grid gap-7 md:grid-cols-[1fr_420px] md:items-end">
          <h2 id="companies-heading" className="text-balance text-[clamp(2.35rem,4.5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.05em]">{companyPageContent.heading}<br /><span className="text-[#527FDF]">{companyPageContent.highlightedHeading}</span></h2>
          <p className="text-base leading-7 text-[#64748B]">{companyPageContent.description}</p>
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={{hidden:{},visible:{transition:{staggerChildren:.15}}}} className="mt-12 grid gap-5 md:grid-cols-3">
          {companies.map((company,index) => <CompanyCard key={company.id} company={company} index={index} />)}
        </motion.div>
      </div>
    </section>
  );
}

function CompanyCard({ company, index }: { company:(typeof companies)[number]; index:number }) {
  const [open,setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { if(open&&!dialogRef.current?.open) dialogRef.current?.showModal(); if(!open&&dialogRef.current?.open) dialogRef.current?.close(); },[open]);
  return (
    <>
      <motion.article variants={{hidden:{opacity:0,y:35},visible:{opacity:1,y:0,transition:{duration:.75,ease:[.22,1,.36,1]}}}} className="group relative flex min-h-[390px] flex-col border border-[#DCE3ED] bg-[#FAFAF8] p-7 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#527FDF]/60 hover:shadow-[0_20px_50px_rgba(20,34,56,.08)] md:p-8">
        <div className="flex items-start justify-between"><span className="font-mono text-[11px] text-[#527FDF]">0{index+1}</span><div className="h-14 w-14 overflow-hidden border border-[#DCE3ED] bg-white p-3"><Image src="/images/favicon.png" alt={`${company.name} logo`} width={32} height={32} className="h-full w-full object-contain" /></div></div>
        <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527FDF]">{company.category}</p>
        <h3 className="mt-4 max-w-[300px] text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-tight">{company.name}</h3>
        <p className="mt-5 text-sm leading-7 text-[#64748B]">{company.description}</p>
        <button type="button" onClick={()=>setOpen(true)} className="mt-auto flex items-center gap-2 pt-7 text-xs font-semibold text-[#142238] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527FDF]">View Details <ArrowUpRight size={16} className="text-[#527FDF] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
        <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#527FDF] transition-all duration-500 group-hover:w-full" />
      </motion.article>
      <dialog ref={dialogRef} onClose={()=>setOpen(false)} onCancel={(e)=>{e.preventDefault();setOpen(false)}} onClick={(e)=>{if(e.target===e.currentTarget)setOpen(false)}} className="m-auto max-h-[85vh] w-[min(92vw,48rem)] overflow-y-auto border border-[#DCE3ED] bg-[#FAFAF8] p-0 text-[#142238] shadow-[0_30px_100px_rgba(20,34,56,.25)]">
        <div className="relative p-6 md:p-9"><button type="button" onClick={()=>setOpen(false)} aria-label="Close dialog" className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3ED]"><X size={18}/></button>
          <p className="pr-12 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#527FDF]">{company.category}</p><h2 className="mt-4 pr-10 text-3xl font-semibold">{company.details.title}</h2>
          {company.details.subtitle&&<p className="mt-3 text-lg text-[#527FDF]">{company.details.subtitle}</p>}
          <div className="mt-6 space-y-4 text-sm leading-7 text-[#64748B]">{company.details.paragraphs.map(p=><p key={p}>{p}</p>)}</div>
          {company.details.items&&<div className="mt-7"><h3 className="font-semibold">{company.details.sectionTitle}</h3><ul className="mt-3 space-y-2">{company.details.items.map(item=><li key={item.label} className="text-sm text-[#64748B]"><strong className="text-[#142238]">{item.label}</strong>{item.description&&` — ${item.description}`}</li>)}</ul></div>}
          {company.details.vision&&<p className="mt-7 border-l-2 border-[#527FDF] pl-4 text-sm leading-7 text-[#64748B]"><strong className="text-[#142238]">Vision: </strong>{company.details.vision}</p>}
          <a href="https://northropindia.com/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex bg-[#527FDF] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white">{company.details.ctaLabel}</a>
        </div>
      </dialog>
    </>
  );
}
