/**
 * Select — lightweight Radix-UI-compatible Select primitive.
 *
 * API matches @radix-ui/react-select:
 *   <Select.Root value={sort} onValueChange={setSort}>
 *     <Select.Trigger placeholder="Sort by…" />
 *     <Select.Content>
 *       <Select.Item value="az">A → Z</Select.Item>
 *     </Select.Content>
 *   </Select.Root>
 *
 * Also exports a convenience <SelectBox options={[{value,label}]} /> component.
 * Swap import to "@radix-ui/react-select" when that package is installed.
 */
import React, { createContext, useContext } from "react";
import { HiChevronUpDown } from "react-icons/hi2";

const SelectCtx = createContext({ value: "", onValueChange: () => {}, options: [] });

// ── Root ──────────────────────────────────────────────────────────────────────
export function Root({ value, onValueChange, children, className = "" }) {
  return (
    <SelectCtx.Provider value={{ value, onValueChange }}>
      <div className={`relative inline-block ${className}`}>
        {children}
      </div>
    </SelectCtx.Provider>
  );
}

// ── Trigger (visual layer only — the native select sits on top) ───────────────
export function Trigger({ placeholder = "Select…", displayLabel, className = "" }) {
  const { value } = useContext(SelectCtx);
  const shown = displayLabel ?? value ?? placeholder;
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border border-border
      bg-white text-sm font-medium cursor-pointer hover:border-brand transition-colors
      min-w-[160px] justify-between select-none ${className}`}>
      <span className={shown && shown !== placeholder ? "text-text-primary" : "text-text-muted"}>
        {shown || placeholder}
      </span>
      <HiChevronUpDown className="h-4 w-4 text-text-muted shrink-0" />
    </div>
  );
}

// ── Content (invisible native <select> layered over the Trigger) ──────────────
export function Content({ children, placeholder }) {
  const { value, onValueChange } = useContext(SelectCtx);
  const items = React.Children.toArray(children).filter(c => c.type === Item);
  return (
    <select
      value={value}
      onChange={e => onValueChange(e.target.value)}
      aria-label="Select"
      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
    >
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {items.map(item => (
        <option key={item.props.value} value={item.props.value}>
          {item.props.children}
        </option>
      ))}
    </select>
  );
}

// ── Item — used to declare options; Content reads the props ───────────────────
// eslint-disable-next-line no-unused-vars
export function Item({ value, children }) { return null; }

// ── SelectBox — self-contained composed component ─────────────────────────────
// options: Array<{ value: string, label: string }>
export function SelectBox({ value, onValueChange, options = [], placeholder = "Select…", className = "" }) {
  // Resolve the display label for the currently selected value
  const currentLabel = options.find(o => o.value === value)?.label ?? placeholder;

  return (
    <Root value={value} onValueChange={onValueChange} className={className}>
      {/* Pass the resolved label so Trigger shows "Relevance" not "relevance" */}
      <Trigger placeholder={placeholder} displayLabel={currentLabel} />
      <Content placeholder={placeholder}>
        {options.map(o => (
          <Item key={o.value} value={o.value}>{o.label}</Item>
        ))}
      </Content>
    </Root>
  );
}
