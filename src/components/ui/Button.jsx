import { ArrowRight } from "lucide-react";
import Magnetic from "./Magnetic";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-3 px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.16em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "border border-forest bg-forest text-ivory hover:bg-transparent hover:text-forest",
  outline: "border border-forest text-forest hover:bg-forest hover:text-ivory",
  light:
    "on-dark border border-ivory bg-ivory text-forest hover:bg-transparent hover:text-ivory",
  outlineLight:
    "on-dark border border-ivory/60 text-ivory hover:border-ivory hover:bg-ivory hover:text-forest",
};

/** Renders a link when `href` is given, otherwise a button. */
export default function Button({
  href,
  variant = "primary",
  arrow = true,
  magnetic = false,
  className = "",
  children,
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow ? (
        <ArrowRight
          aria-hidden="true"
          size={16}
          strokeWidth={1.5}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      ) : null}
    </>
  );

  const element = href ? (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );

  return magnetic ? <Magnetic>{element}</Magnetic> : element;
}
