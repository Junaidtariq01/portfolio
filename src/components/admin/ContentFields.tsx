"use client";

import { Plus, Trash2 } from "lucide-react";

type ContentObject = Record<string, unknown>;

const inputClass =
  "glass-input w-full rounded-xl px-4 py-3 text-sm text-[var(--text-heading)] outline-none transition placeholder:text-[var(--text-muted)]";

function labelFor(key: string) {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/^./, (letter) => letter.toUpperCase());
}

function blankValue(schema: unknown): unknown {
  if (typeof schema === "string") return "";
  if (typeof schema === "number") return 0;
  if (typeof schema === "boolean") return false;
  if (Array.isArray(schema)) return [];
  if (schema && typeof schema === "object") {
    return Object.fromEntries(
      Object.entries(schema as ContentObject).map(([key, value]) => [key, blankValue(value)])
    );
  }
  return "";
}

export default function ContentFields({
  value,
  schema,
  onChange,
}: {
  value: ContentObject;
  schema: ContentObject;
  onChange: (value: ContentObject) => void;
}) {
  return (
    <div className="space-y-5">
      {Object.entries(schema).map(([key, fieldSchema]) => (
        <ContentField
          key={key}
          name={key}
          value={value[key]}
          schema={fieldSchema}
          onChange={(nextValue) => onChange({ ...value, [key]: nextValue })}
        />
      ))}
    </div>
  );
}

function ContentField({
  name,
  value,
  schema,
  onChange,
}: {
  name: string;
  value: unknown;
  schema: unknown;
  onChange: (value: unknown) => void;
}) {
  const label = labelFor(name);

  if (Array.isArray(schema)) {
    const values = Array.isArray(value) ? value : [];
    const itemSchema = schema[0];
    const isObjectList = itemSchema !== null && typeof itemSchema === "object" && !Array.isArray(itemSchema);
    const longListText = typeof itemSchema === "string" && (itemSchema.length > 90 || name === "paragraphs");

    return (
      <fieldset aria-label={label} className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass)] p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="font-semibold text-[var(--text-heading)]">{label}</span>
          <button
            type="button"
            onClick={() => onChange([...values, isObjectList ? blankValue(itemSchema) : ""])}
            className="btn-glass inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[var(--accent)]"
          >
            <Plus className="h-4 w-4" /> Add {isObjectList ? "item" : "line"}
          </button>
        </div>
        <div className="space-y-3">
          {values.map((item, index) => (
            <div key={`${name}-${index}`} className="rounded-xl border border-[var(--border-glass)] bg-[var(--surface-glass-strong)] p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--text-muted)]">{isObjectList ? `${label} ${index + 1}` : `Line ${index + 1}`}</span>
                <button
                  type="button"
                  aria-label={`Remove ${label} ${index + 1}`}
                  onClick={() => onChange(values.filter((_, itemIndex) => itemIndex !== index))}
                  className="rounded-lg p-2 text-[var(--text-muted)] transition hover:bg-rose-400/10 hover:text-rose-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              {isObjectList && item && typeof item === "object" && !Array.isArray(item) ? (
                <div className="space-y-4">
                  {Object.entries(itemSchema as ContentObject).map(([childKey, childSchema]) => (
                    <ContentField
                      key={childKey}
                      name={childKey}
                      value={(item as ContentObject)[childKey]}
                      schema={childSchema}
                      onChange={(nextValue) =>
                        onChange(values.map((current, itemIndex) =>
                          itemIndex === index ? { ...(current as ContentObject), [childKey]: nextValue } : current
                        ))
                      }
                    />
                  ))}
                </div>
              ) : longListText ? (
                <textarea
                  aria-label={`${label} line ${index + 1}`}
                  rows={4}
                  value={typeof item === "string" ? item : String(item ?? "")}
                  onChange={(event) => onChange(values.map((current, itemIndex) => itemIndex === index ? event.target.value : current))}
                  className={inputClass}
                />
              ) : (
                <input
                  aria-label={`${label} line ${index + 1}`}
                  value={typeof item === "string" ? item : String(item ?? "")}
                  onChange={(event) => onChange(values.map((current, itemIndex) => itemIndex === index ? event.target.value : current))}
                  className={inputClass}
                />
              )}
            </div>
          ))}
          {values.length === 0 && <p className="text-sm text-[var(--text-muted)]">No items yet. Add one to get started.</p>}
        </div>
      </fieldset>
    );
  }

  if (schema && typeof schema === "object") {
    const objectValue = value && typeof value === "object" && !Array.isArray(value) ? value as ContentObject : {};
    return (
      <fieldset className="space-y-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-glass)] p-4 sm:p-5">
        <legend className="px-1 font-semibold text-[var(--text-heading)]">{label}</legend>
        <div className="space-y-4">
          {Object.entries(schema as ContentObject).map(([childKey, childSchema]) => (
            <ContentField
              key={childKey}
              name={childKey}
              value={objectValue[childKey]}
              schema={childSchema}
              onChange={(nextValue) => onChange({ ...objectValue, [childKey]: nextValue })}
            />
          ))}
        </div>
      </fieldset>
    );
  }

  const stringValue = typeof value === "string" ? value : String(value ?? "");
  const longText = typeof schema === "string" && (schema.length > 90 || ["description", "content", "introduction"].includes(name));

  if (name === "mode") {
    return (
      <label className="block space-y-2 text-xs font-medium text-[var(--text-muted)]">
        {label}
        <select value={stringValue} onChange={(event) => onChange(event.target.value)} className={inputClass}>
          <option value="dark">Dark</option>
          <option value="light">Light</option>
        </select>
      </label>
    );
  }

  if (name === "presetId") {
    return (
      <label className="block space-y-2 text-xs font-medium text-[var(--text-muted)]">
        Color palette
        <select value={stringValue} onChange={(event) => onChange(event.target.value)} className={inputClass}>
          <option value="aurora">Aurora Violet</option>
          <option value="ocean">Ocean Cyan</option>
          <option value="emerald">Emerald Pulse</option>
          <option value="sunset">Solar Sunset</option>
          <option value="gold">Royal Gold</option>
          <option value="crimson">Crimson Neo</option>
        </select>
      </label>
    );
  }

  if (name === "icon") {
    return (
      <label className="block space-y-2 text-xs font-medium text-[var(--text-muted)]">
        Icon
        <select value={stringValue} onChange={(event) => onChange(event.target.value)} className={inputClass}>
          <option value="code">Code</option>
          <option value="laptop">Laptop</option>
          <option value="palette">Palette</option>
          <option value="idea">Idea</option>
        </select>
      </label>
    );
  }

  return (
    <label className="block space-y-2 text-xs font-medium text-[var(--text-muted)]">
      {label}
      {typeof schema === "number" ? (
        <input type="number" value={Number(value ?? 0)} onChange={(event) => onChange(Number(event.target.value))} className={inputClass} />
      ) : longText ? (
        <textarea rows={4} value={stringValue} onChange={(event) => onChange(event.target.value)} className={inputClass} />
      ) : (
        <input value={stringValue} onChange={(event) => onChange(event.target.value)} className={inputClass} />
      )}
    </label>
  );
}
