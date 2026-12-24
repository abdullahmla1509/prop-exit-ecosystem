"use client";
import { useState } from "react";
import { type Copy } from "@propexit/contracts";
import { submit } from "./action";
export function Editor({
  draft,
  id,
  version,
}: {
  draft: Copy;
  id: string;
  version: number;
}) {
  const [c, set] = useState(draft);
  const [busy, pending] = useState(false);
  const [message, show] = useState("");
  const other = id !== "grace" ? "grace" : "notice";
  function patch(fields: Partial<Copy>) {
    set({ ...c, ...fields });
  }
  function field(
    label: string,
    value: string | undefined,
    change: (s: string) => void,
    type = "text",
  ) {
    return (
      <label style={{ display: "grid", marginBlock: 12 }}>
        {label}
        <input
          type={type}
          value={value || ""}
          onChange={(e) => change(e.target.value)}
        />
      </label>
    );
  }
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const action =
          (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ||
          "save";
        const data = new FormData(e.currentTarget);
        if (busy) return;
        const approved =
          action !== "save" &&
          window.confirm(
            action === "withdraw"
              ? "Remove the live page and cancel any schedule?"
              : "Confirm approved copy, byline, reference destinations and timing. This replaces any pending schedule.",
          );
        if (!approved && action !== "save") return;
        pending(true);
        try {
          const error = await submit(id, {
            version,
            action,
            approved,
            copy: action === "withdraw" ? undefined : c,
            start:
              action === "schedule"
                ? data.get("start") || undefined
                : undefined,
            end: ["schedule", "publish"].includes(action)
              ? data.get("end") || undefined
              : undefined,
          });
          if (error) show(error);
          else {
            window.location.reload();
            return;
          }
        } catch {
          show(
            "Unable to confirm this change. Reload to check the history before retrying.",
          );
        }
        pending(false);
      }}
    >
      <h2>Edit draft</h2>
      <p>
        Save to refresh the private preview. A new slug takes effect on release.
      </p>
      {field("Headline", c.title, (title) => patch({ title }))}
      {field("Slug", c.slug, (slug) => patch({ slug }))}
      {field("Excerpt", c.excerpt, (excerpt) => patch({ excerpt }))}
      {field(
        "Displayed publication date",
        c.displayDate,
        (d) => patch({ displayDate: d || undefined }),
        "date",
      )}
      {field("SEO title", c.seoTitle, (v) =>
        patch({ seoTitle: v || undefined }),
      )}
      {field("Search description", c.description, (v) =>
        patch({ description: v || undefined }),
      )}
      {field(
        "Social image HTTPS URL",
        c.image?.url,
        (url) =>
          patch({ image: url ? { url, alt: c.image?.alt || "" } : undefined }),
        "url",
      )}
      {c.image &&
        field("Image alternative", c.image.alt, (alt) =>
          patch({ image: { url: c.image!.url, alt } }),
        )}
      {c.sections.map((s, i) => {
        const update = (v: Partial<typeof s>) =>
          patch({
            sections: c.sections.map((a, j) => (i === j ? { ...a, ...v } : a)),
          });
        return (
          <fieldset key={i}>
            <legend>Section {i + 1}</legend>
            {field("Heading", s.heading, (heading) => update({ heading }))}
            {field("Anchor", s.anchor, (anchor) => update({ anchor }))}
            <label>
              One paragraph or list item per line
              <textarea
                style={{ width: "100%" }}
                rows={6}
                value={s.lines.join("\n")}
                onChange={(e) => update({ lines: e.target.value.split("\n") })}
              />
            </label>
            <label>
              <input
                type="checkbox"
                checked={s.list}
                onChange={() => update({ list: !s.list })}
              />{" "}
              Checklist
            </label>
            <button
              type="button"
              onClick={() =>
                patch({ sections: c.sections.filter((a) => a !== s) })
              }
            >
              Remove section
            </button>
          </fieldset>
        );
      })}
      <button
        type="button"
        onClick={() =>
          patch({
            sections: [
              ...c.sections,
              { anchor: "", heading: "", lines: [""], list: false },
            ],
          })
        }
      >
        Add section
      </button>
      <h2>References in display order</h2>
      {c.sources.map((s, i) => {
        const update = (v: Partial<typeof s>) =>
          patch({
            sources: c.sources.map((a, j) => (i === j ? { ...a, ...v } : a)),
          });
        return (
          <fieldset key={i}>
            <legend>Reference {i + 1}</legend>
            {field("Link label", s.label, (label) => update({ label }))}
            {field("Publisher", s.publisher, (publisher) =>
              update({ publisher }),
            )}
            {field("HTTPS URL", s.url, (url) => update({ url }), "url")}
            {field("Section anchor (blank for Sources)", s.anchor, (v) =>
              update({ anchor: v || undefined }),
            )}
            <label>
              Source type
              <select
                value={s.type}
                onChange={(e) =>
                  update({ type: e.target.value as typeof s.type })
                }
              >
                <option value="official">Official</option>
                <option value="external">External</option>
              </select>
            </label>
            {i > 0 && (
              <button
                type="button"
                onClick={() => {
                  const sources = [...c.sources];
                  sources.splice(i, 1);
                  sources.splice(i - 1, 0, s);
                  patch({ sources });
                }}
              >
                Move up
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                patch({ sources: c.sources.filter((a) => a !== s) })
              }
            >
              Remove reference
            </button>
          </fieldset>
        );
      })}
      <button
        type="button"
        onClick={() =>
          patch({
            sources: [
              ...c.sources,
              { label: "", publisher: "", url: "", type: "official" },
            ],
          })
        }
      >
        Add reference
      </button>
      <h2>Placements and timing</h2>
      <label>
        <input
          type="checkbox"
          checked={c.featured}
          onChange={() => patch({ featured: !c.featured })}
        />{" "}
        Homepage resources
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={c.service}
          onChange={() => patch({ service: !c.service })}
        />{" "}
        Developer grace period service
      </label>
      <br />
      <label>
        <input
          type="checkbox"
          checked={c.related.includes(other)}
          onChange={() => patch({ related: c.related.length ? [] : [other] })}
        />{" "}
        Link both ways with the{" "}
        {other === "notice" ? "notice article" : "grace period guide"}
      </label>
      <p>Dubai time. Leaving expiry blank releases without an end date.</p>
      <label>
        Scheduled release <input type="datetime-local" name="start" />
      </label>
      <label>
        Expiry <input type="datetime-local" name="end" />
      </label>
      <p role="alert">{message}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {Object.entries({
          save: "Save and preview",
          publish: "Publish now",
          schedule: "Schedule",
          withdraw: "Unpublish",
        }).map(([value, label]) => (
          <button
            className="button button--primary"
            key={value}
            value={value}
            disabled={busy}
            formNoValidate={value === "withdraw"}
          >
            {label}
          </button>
        ))}
      </div>
    </form>
  );
}
