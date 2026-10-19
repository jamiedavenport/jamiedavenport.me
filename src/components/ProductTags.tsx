import { useRef } from "react";
import { MotionConfig, motion, stagger, useInView, type Variants } from "motion/react";

type Product = {
  name: string;
  href: string;
  icon: string;
};

const products: Product[] = [
  {
    name: "PolicyStack",
    href: "https://github.com/jamiedavenport/policystack",
    icon: "/images/policystack.svg",
  },
  {
    name: "Sidequest",
    href: "https://github.com/jamiedavenport/sidequest",
    icon: "/images/sidequest.svg",
  },
  {
    name: "Capd",
    href: "https://github.com/jamiedavenport/capd",
    icon: "/images/capd.svg",
  },
  {
    name: "Muesli",
    href: "https://muesli.ing/",
    icon: "/images/muesli.svg",
  },
];

const list: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.12) } },
};

// Fixed per-position offsets so each tag lands slightly askew without changing between renders.
const rotations = [-6, 4, -3, 7, -5, 3, -8, 5];
const lifts = [0, -10, -4, -14, -2, -8, -12, -6];

const item: Variants = {
  hidden: { opacity: 0, y: 32, rotate: 0, scale: 0.9, transition: { duration: 0.15 } },
  visible: (index: number) => ({
    opacity: 1,
    y: lifts[index % lifts.length],
    rotate: rotations[index % rotations.length],
    scale: 1,
    transition: { type: "spring", stiffness: 500, damping: 14 },
  }),
};

// Pops the products up along the bottom of the screen, one by one, whenever the
// bottom of the page scrolls into view. Rendered by the layout at the very end of every page.
export default function ProductTags() {
  const end = useRef<HTMLDivElement>(null);
  const atEnd = useInView(end);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={end} className="h-px" aria-hidden="true" />
      <motion.ul
        className="fixed inset-x-0 bottom-4 flex flex-wrap items-end justify-around gap-2 px-4 text-xs/5"
        role="list"
        aria-label="Products"
        initial="hidden"
        animate={atEnd ? "visible" : "hidden"}
        variants={list}
        inert={!atEnd}
      >
        {products.map((product, index) => (
          <motion.li key={product.href} custom={index} variants={item}>
            <a
              className="inline-flex items-center gap-1 rounded-full border border-zinc-950/12 bg-white py-0.5 pr-2 pl-1 font-medium whitespace-nowrap text-zinc-800 no-underline transition-colors duration-180 ease-in-out hover:border-zinc-950/24 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-800"
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className="size-3.5 shrink-0 object-contain ml-1"
                src={product.icon}
                alt=""
                width="14"
                height="14"
              />
              <span>{product.name}</span>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </MotionConfig>
  );
}
