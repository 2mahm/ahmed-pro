import { useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 };

/**
 * Pointer-follow tilt + spotlight for a card.
 * Spread `style` and the two handlers onto a motion element.
 * Exposes --mx / --my CSS vars (cursor position in %) for a spotlight layer.
 * Mouse only: touch and reduced-motion users get a static card.
 */
export default function useTilt(max = 8) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), SPRING);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), SPRING);
  const mx = useTransform(px, v => `${v * 100}%`);
  const my = useTransform(py, v => `${v * 100}%`);

  const onPointerMove = e => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  if (reduce) {
    return { style: { "--mx": mx, "--my": my }, onPointerMove, onPointerLeave };
  }

  return {
    style: { rotateX, rotateY, transformPerspective: 900, "--mx": mx, "--my": my },
    onPointerMove,
    onPointerLeave,
  };
}
