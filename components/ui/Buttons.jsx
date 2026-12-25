import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import "../../app/globals.css";
import { useLanguage } from "../LanguageContext";

export function AnimatedActionBtn({
  BtnTitle,
  href,
  as,
  onClick,
  type = "button",
  className = "",
  iconSize = 18,
  ...rest
}) {
  const { t } = useLanguage();
  const label = BtnTitle || t("common.exploreMore");

  // Automatically choose motion.a if href is provided, otherwise motion.button (or custom component)
  const Component = as ? motion.create(as) : href ? motion.a : motion.button;

  const buttonVariants = { rest: {}, hover: {} };
  const fillVariants = {
    rest: { scale: 0, opacity: 0 },
    hover: {
      scale: 18,
      opacity: 1,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };
  const iconCircleVariants = {
    rest: { backgroundColor: "#7a1f2b", color: "#ffffff", rotate: 0 },
    hover: {
      backgroundColor: "#fdebd0",
      color: "#7a1f2b",
      rotate: 45,
      transition: { duration: 0.35, ease: "easeOut" },
    },
  };
  const textVariants = {
    rest: { color: "#7a1f2b" },
    hover: { color: "#ffffff", transition: { duration: 0.3, ease: "easeOut" } },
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
      <motion.span
        className="animated-pill-btn__fill"
        variants={fillVariants}
        aria-hidden="true"
      />
      <motion.span className="animated-pill-btn__label" variants={textVariants}>
        {label}
      </motion.span>
      <motion.span
        className="animated-pill-btn__icon-wrap"
        variants={iconCircleVariants}
      >
        <ArrowUpRight size={iconSize} strokeWidth={2.2} />
      </motion.span>
    </Component>
  );
}
