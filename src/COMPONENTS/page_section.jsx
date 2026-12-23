export default function PageSection({
  as: Component = 'section',
  id,
  className = '',
  containerClassName = '',
  noContainer = false,
  children,
  ...rest
}) {
  return (
    <Component
      id={id}
      className={`section ${className}`.trim()}
      {...rest}
    >
      {noContainer ? (
        children
      ) : (
        <div className={`container ${containerClassName}`.trim()}>{children}</div>
      )}
    </Component>
  );
}
