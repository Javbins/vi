/* Simple pill button with gradient by default */
export default function Button({ children, variant = "solid", as = "a", href = "#", ...rest }) {
  const className = variant === "outline" ? "btn btn-outline" : "btn";
  const Tag = as;
  return (
    <Tag href={href} className={className} {...rest}>
      {children}
    </Tag>
  );
}