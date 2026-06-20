/**
 * Tabs — Radix-UI-compatible Tabs primitive.
 *
 * API matches @radix-ui/react-tabs exactly:
 *   <Tabs.Root value={tab} onValueChange={setTab}>
 *     <Tabs.List>
 *       <Tabs.Trigger value="a">A</Tabs.Trigger>
 *     </Tabs.List>
 *     <Tabs.Content value="a">…</Tabs.Content>
 *   </Tabs.Root>
 *
 * When @radix-ui/react-tabs is installed you can swap the import path
 * from this file to "@radix-ui/react-tabs" — the consumer code stays
 * identical.
 */
import React, { createContext, useContext } from "react";

const TabsCtx = createContext({ value: "", onValueChange: () => {} });

export const Root = ({ value, onValueChange, defaultValue, children, className = "", ...props }) => {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const controlled  = value !== undefined;
  const current     = controlled ? value : internal;
  const handleChange = (v) => {
    if (!controlled) setInternal(v);
    onValueChange?.(v);
  };
  return (
    <TabsCtx.Provider value={{ value: current, onValueChange: handleChange }}>
      <div className={className} {...props}>{children}</div>
    </TabsCtx.Provider>
  );
};

export const List = ({ children, className = "", ...props }) => (
  <div role="tablist" className={className} {...props}>{children}</div>
);

export const Trigger = ({ value: triggerValue, children, className = "", disabled, ...props }) => {
  const { value, onValueChange } = useContext(TabsCtx);
  const active = value === triggerValue;
  return (
    <button
      role="tab"
      type="button"
      aria-selected={active}
      data-state={active ? "active" : "inactive"}
      disabled={disabled}
      onClick={() => !disabled && onValueChange(triggerValue)}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

export const Content = ({ value: contentValue, children, className = "", ...props }) => {
  const { value } = useContext(TabsCtx);
  if (value !== contentValue) return null;
  return (
    <div role="tabpanel" data-state="active" className={className} {...props}>
      {children}
    </div>
  );
};
