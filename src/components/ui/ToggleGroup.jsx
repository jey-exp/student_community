/**
 * ToggleGroup — multi-select chip group.
 *
 * Built on React state only (no extra Radix package needed beyond what's
 * already installed). When @radix-ui/react-toggle-group is installed from
 * package.json, you can swap the internals to use it directly — the public
 * API (value, onValueChange, children) stays identical.
 *
 * Usage:
 *   <ToggleGroup value={selected} onValueChange={setSelected} type="multiple">
 *     <ToggleGroupItem value="app-dev">App Dev</ToggleGroupItem>
 *   </ToggleGroup>
 */

import React, { createContext, useContext } from "react";

const ToggleGroupCtx = createContext({ value: [], onValueChange: () => {}, type: "multiple" });

export function ToggleGroup({ value = [], onValueChange, type = "multiple", className = "", children }) {
  return (
    <ToggleGroupCtx.Provider value={{ value, onValueChange, type }}>
      <div
        role="group"
        className={`flex flex-wrap gap-2 ${className}`}
      >
        {children}
      </div>
    </ToggleGroupCtx.Provider>
  );
}

export function ToggleGroupItem({ value: itemValue, className = "", children, ...props }) {
  const { value, onValueChange, type } = useContext(ToggleGroupCtx);

  const isSelected = Array.isArray(value)
    ? value.includes(itemValue)
    : value === itemValue;

  const handleClick = () => {
    if (type === "multiple") {
      const next = isSelected
        ? value.filter(v => v !== itemValue)
        : [...value, itemValue];
      onValueChange(next);
    } else {
      onValueChange(isSelected ? "" : itemValue);
    }
  };

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={isSelected}
      onClick={handleClick}
      data-state={isSelected ? "on" : "off"}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}
