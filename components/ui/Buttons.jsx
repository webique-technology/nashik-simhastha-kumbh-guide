import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "../../app/globals.css";

export function AnimatedActionBtn({
  BtnTitle = "Explore More",
  href,
  as,
  onClick,
  type = "button",
  className = "",
  iconSize = 18,
  ...rest
}) {
  // Automatically choose motion.a if href is provided, otherwise motion.button (or custom component)
  const Component = as ? motion.create(as) : href ? motion.a : motion.button;

  // Variants coordinate the hover state across parent and child elements simultaneously
  const buttonVariants = {
    rest: {},
    hover: {},
  };

  // Liquid fill expands from the icon's position to cover the entire pill
  const fillVariants = {
    rest: {
      scale: 0,
      opacity: 0,
    },
    hover: {
      scale: 18, // Large enough to cover wide button text smoothly
      opacity: 1,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1], // Smooth quintic ease-out
      },
    },
  };

  // Icon circle swaps background color to the initial button bg (#fdebd0)
  const iconCircleVariants = {
    rest: {
      backgroundColor: "#7a1f2b",
      color: "#ffffff",
      rotate: 0,
    },
    hover: {
      backgroundColor: "#fdebd0",
      color: "#7a1f2b",
      rotate: 45, // Optional subtle directional tilt
      transition: {
        duration: 0.35,
        ease: "easeOut",
      },
    },
  };

  // Text color transitions from dark maroon to crisp white for contrast
  const textVariants = {
    rest: {
      color: "#7a1f2b",
    },
    hover: {
      color: "#ffffff",
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
  };

  return (
    <Component
      href={href}
      onClick={onClick}
      type={!href && !as ? type : undefined}
      className={`animated-pill-btn ${className}`.trim()}
      variants={buttonVariants}
      initial="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      {...rest}
    >
      {/* Expanding water-like background layer anchored behind the icon */}
      <motion.span
        className="animated-pill-btn__fill"
        variants={fillVariants}
        aria-hidden="true"
      />

      {/* Button Title */}
      <motion.span className="animated-pill-btn__label" variants={textVariants}>
        {BtnTitle}
      </motion.span>

      {/* Circular icon container */}
      <motion.span
        className="animated-pill-btn__icon-wrap"
        variants={iconCircleVariants}
      >
        <ArrowUpRight size={iconSize} strokeWidth={2.2} />
      </motion.span>
    </Component>
  );
}
