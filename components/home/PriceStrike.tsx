"use client";

import { motion } from "motion/react";
import { ease } from "@/components/motion/tokens";
import { formatPrice, offer } from "@/lib/content/offer";

/**
 * The price moment: as it scrolls into view, the label fades in, then the
 * monthly price settles in beside it out of a soft blur. Runs once.
 */
export function PriceStrike() {
  return (
    <motion.div
      className="mt-8 flex items-end gap-5"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      <motion.p
        className="text-hero leading-none text-fg"
        variants={{
          hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
          shown: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { type: "spring", bounce: 0, duration: 0.9, delay: 0.95 },
          },
        }}
      >
        {formatPrice(offer.price)}
      </motion.p>
      <motion.div
        className="pb-1.5"
        variants={{
          hidden: { opacity: 0 },
          shown: { opacity: 1, transition: { duration: 0.55, ease: ease.glide, delay: 0.35 } },
        }}
      >
        <p className="text-ui text-fg-muted">per month</p>
        <p className="text-ui-sm text-fg-muted">Every course included</p>
      </motion.div>
    </motion.div>
  );
}
