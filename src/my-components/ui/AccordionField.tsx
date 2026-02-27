import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export type AccordionSection = {
  value: string;
  trigger: string;
  content: ReactNode;
  badge?: ReactNode;
};

type AccordionFieldProps = {
  sections: AccordionSection[];
  defaultValue?: string;
  type?: "single" | "multiple";
  collapsible?: boolean;
  className?: string;
};

function AccordionRow({ section }: { section: AccordionSection }) {
  return (
    <AccordionItem value={section.value}>
      <AccordionTrigger
        className="
          flex items-center justify-between
          py-5 min-h-16
          text-sm font-display font-bold text-black-secondary hover:text-black
          cursor-pointer
          [&>svg]:hidden
          [&[data-state=open]_#chevron]:rotate-180
        "
      >
        <div className="flex items-center gap-2">
          <span>{section.trigger}</span>
          {section.badge && section.badge}
        </div>

        <ChevronDown
          id="chevron"
          className="ml-auto h-5 w-5 shrink-0 text-black-secondary transition-transform duration-200"
        />
      </AccordionTrigger>

      <AccordionContent className="text-sm text-black-secondary pb-5">
        {section.content}
      </AccordionContent>
    </AccordionItem>
  );
}

export function AccordionField({
  sections,
  defaultValue,
  type = "single",
  collapsible = true,
  className,
}: AccordionFieldProps) {
  if (type === "single") {
    return (
      <Accordion
        type="single"
        collapsible={collapsible}
        defaultValue={defaultValue}
        className={className}
      >
        {sections.map((section) => (
          <AccordionRow key={section.value} section={section} />
        ))}
      </Accordion>
    );
  }

  return (
    <Accordion type="multiple" className={className}>
      {sections.map((section) => (
        <AccordionRow key={section.value} section={section} />
      ))}
    </Accordion>
  );
}
