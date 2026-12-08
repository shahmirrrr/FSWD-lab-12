import { Children, cloneElement, isValidElement } from 'react';

export default function ButtonGroup({ size, variant, children }) {
  const sharedProps = { size };
  if (variant !== undefined) sharedProps.variant = variant;

  return (
    <div className="button-group">
      {Children.map(children, (child) => (
        isValidElement(child) ? cloneElement(child, sharedProps) : child
      ))}
    </div>
  );
}
