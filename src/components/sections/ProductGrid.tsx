"use client";

import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useReducedMotionSafe } from "@/animations/useReducedMotionSafe";
import type { Filter, FilterId, Product, SectionIntro } from "@/content/types";
import { FilterPills } from "@/components/ui/FilterPills";
import { ProductCard } from "@/components/ui/ProductCard";
import { layoutSpring, snappy } from "@/animations/springs";
import { revealAllCards, useProductReveal } from "@/animations/useProductReveal";
import { SectionHeading } from "./SectionHeading";

interface ProductGridProps {
  intro: SectionIntro;
  products: Product[];
  filters: Filter[];
}

export function ProductGrid({ intro, products, filters }: ProductGridProps) {
  const [active, setActive] = useState<FilterId>("all");
  const shown = active === "all" ? products : products.filter((p) => p.category === active);
  const gridRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotionSafe();
  useProductReveal(gridRef);

  const onFilter = (id: FilterId) => {
    setActive(id);
    revealAllCards(gridRef.current);
  };

  return (
    <section id="shop" data-theme="light" aria-labelledby="shop-title" className="section-y" data-anim="shop">
      <div className="container-k">
        <LayoutGroup id="shop">
          <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-[var(--gutter)]">
            <SectionHeading intro={intro} id="shop-title" className="lg:col-span-7" />
            <div className="lg:col-span-5 lg:flex lg:justify-end lg:pb-1">
              <FilterPills filters={filters} active={active} onChange={onFilter} />
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? "coffee" : "coffees"}
          </p>
          <ul ref={gridRef} data-anim="product-grid" className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((p) => (
                <motion.li
                  key={p.id}
                  data-anim="product-item"
                  layout={reduced ? false : "position"}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1, transition: reduced ? { duration: 0.15 } : snappy }}
                  exit={{ opacity: 0, scale: reduced ? 1 : 0.92, transition: { duration: reduced ? 0.15 : 0.25 } }}
                  transition={{ layout: layoutSpring }}
                >
                  <ProductCard product={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
