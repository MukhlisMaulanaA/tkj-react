import React from "react";
import { Link } from "react-router-dom";

export function Container({ className = "", children, ...props }) {
  return (
    <div className={`tkj-container ${className}`} {...props}>
      {children}
    </div>
  );
}

export function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const classes = `button button-${variant} ${className}`;
  if (to)
    return (
      <Link className={classes} to={to} {...props}>
        {children}
      </Link>
    );
  if (href)
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}

export function Badge({ children, className = "" }) {
  return <span className={`badge ${className}`}>{children}</span>;
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  description,
  action,
  id,
  className = "",
}) {
  return (
    <div className={`section-heading ${className}`}>
      <div>
        <span className="eyebrow">
          {number && <span className="number">{number} /</span>}
          {eyebrow}
        </span>
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
