'use client';

import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { faq } from '@/data/site';

export function FAQAccordion() {
  return (
    <Accordion.Root type="single" collapsible className="mx-auto max-w-4xl space-y-4">
      {faq.map((item, index) => (
        <Accordion.Item key={item.question} value={`item-${index}`} className="overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 shadow-sm">
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between py-5 text-right text-base font-bold text-slate-950">
              {item.question}
              <ChevronDown className="h-5 w-5 text-slate-500 transition data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="pb-5 text-sm leading-7 text-slate-600">{item.answer}</Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
