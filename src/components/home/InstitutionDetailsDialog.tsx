"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

type CopyBlock =
  | string
  | {
      before?: string;
      emphasized: string;
      after?: string;
    };

type ContentSection = {
  heading: string;
  paragraphs?: CopyBlock[];
  items?: {
    heading: string;
    paragraphs: CopyBlock[];
  }[];
};

type DialogContent = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  introduction: CopyBlock[];
  sections: ContentSection[];
};

export default function InstitutionDetailsDialog({
  buttonLabel,
  content,
  variant,
}: {
  buttonLabel: string;
  content: DialogContent;
  variant: "solid" | "outline";
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const closeDialog = () => {
    setIsOpen(false);
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
  };
  const titleId = `${content.id}-dialog-title`;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
        className={`inline-flex h-11 shrink-0 items-center gap-2 px-5 py-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6381CE] ${
          variant === "solid"
            ? "bg-[#1B2437] text-white hover:bg-[#2B3852]"
            : "border border-[#1B2437] text-[#1B2437] hover:bg-[#1B2437] hover:text-white"
        }`}
      >
        {buttonLabel}
        <ArrowUpRight size={15} aria-hidden="true" />
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          closeDialog();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
        className="m-auto max-h-[88vh] w-[min(94vw,64rem)] overflow-y-auto rounded-md border border-[#D4DCE9] bg-[#F8F8F6] p-0 text-[#1B2437] shadow-[0_32px_100px_rgba(16,25,43,.35)] backdrop:bg-[#0D1423]/70"
      >
        <div className="relative px-6 py-7 sm:px-8 md:px-12 md:py-10">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close details"
            className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full border border-[#D4DCE9] text-[#526071] transition-colors hover:bg-[#E9EDF5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6381CE] md:right-7 md:top-7"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <p className="pr-12 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6381CE] md:text-xs">
            {content.eyebrow}
          </p>
          <h2
            id={titleId}
            className="mt-3 pr-10 text-[clamp(1.8rem,4vw,2.75rem)] font-semibold leading-tight tracking-[-0.04em]"
          >
            {content.title}
          </h2>
          <p className="mt-3 text-base font-medium leading-7 text-[#5275C3] md:text-lg">
            {content.subtitle}
          </p>
          <div className="mt-7 space-y-5 text-sm leading-7 text-[#435168] md:text-base md:leading-8">
            {content.introduction.map((paragraph, index) => (
              <CopyParagraph key={`introduction-${index}`} content={paragraph} />
            ))}
          </div>
          <div className="mt-9 space-y-8 border-t border-[#D4DCE9] pt-8">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em] text-[#1B2437] md:text-2xl">
                  {section.heading}
                </h3>
                {section.paragraphs && (
                  <div className="mt-3 space-y-4 text-sm leading-7 text-[#435168] md:text-base md:leading-8">
                    {section.paragraphs.map((paragraph, index) => (
                      <CopyParagraph
                        key={`${section.heading}-${index}`}
                        content={paragraph}
                      />
                    ))}
                  </div>
                )}
                {section.items && (
                  <div className="mt-5 space-y-6">
                    {section.items.map((item) => (
                      <div key={item.heading}>
                        <h4 className="text-base font-semibold leading-7 text-[#1B2437] md:text-lg">
                          {item.heading}
                        </h4>
                        <div className="mt-2 space-y-3 text-sm leading-7 text-[#435168] md:text-base md:leading-8">
                          {item.paragraphs.map((paragraph, index) => (
                            <CopyParagraph
                              key={`${item.heading}-${index}`}
                              content={paragraph}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </dialog>
    </>
  );
}

function CopyParagraph({ content }: { content: CopyBlock }) {
  if (typeof content === "string") {
    return <p>{content}</p>;
  }

  return (
    <p>
      {content.before}
      <strong className="font-semibold text-[#1B2437]">
        {content.emphasized}
      </strong>
      {content.after}
    </p>
  );
}
