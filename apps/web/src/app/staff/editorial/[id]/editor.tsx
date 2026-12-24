"use client";
import { useState } from "react";
import {
  editorialCopy,
  socialImageLimit,
  socialImagePath,
  serviceLabels,
  reservedPath,
  kindOf,
  type Section,
  type Copy,
} from "@propexit/contracts";
import { choices, submit } from "./action";
export function Editor({
  kind,
  id,
  creationKey,
  version,
  draft,
}: {
  kind: Section;
  id?: string;
  creationKey: string;
  version: number;
  draft: Copy;
}) {
  const [c, set] = useState(draft);
  const [uploading, upload] = useState(false);
  async function chooseImage(file: File) {
    upload(true);
    show((previous) => ({ ...previous, image: "" }));
    try {
      if (!file.size || file.size > socialImageLimit)
        throw Error("Choose an image up to 5 MB.");
      const res = await fetch("/api/editorial/images", {
        method: "POST",
        headers: {
          "Content-Type": "application/octet-stream",
          "x-editorial-upload": "image",
        },
        body: file,
      });
      if (res.status === 401 || res.status === 403)
        throw Error("Sign in with editorial access to upload an image.");
      const data = await res.json();
      if (!res.ok || !socialImagePath.test(data.url))
        throw Error(data.message || "Could not upload this image.");
      set((current) => ({ ...current, image: { url: data.url, alt: "" } }));
    } catch (error) {
      show((previous) => ({
        ...previous,
        image:
          error instanceof Error
            ? error.message
            : "Image upload failed. Choose a file to retry.",
      }));
    } finally {
      upload(false);
    }
  }
  const [busy, pending] = useState(false);
  const [errors, show] = useState<Record<string, string>>({});
  const [options, list] = useState<{ id: string; title: string }[]>([]);
  const [query, search] = useState("");
  const [group, select] = useState<Section>("guides");
  const patch = (v: Partial<Copy>) => set({ ...c, ...v });
  const issue = (name: string) =>
    errors[name] && <strong role="alert">{errors[name]}</strong>;
  const guide = kind === "guides";
  const count = (v?: string) => Array.from(v || "").length;
  return (
    <form
      noValidate
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy || uploading) return;
        const action =
          (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ||
          "save";
        const data = new FormData(e.currentTarget);
        if (action !== "withdraw") {
          const parsed = editorialCopy.safeParse(c);
          const warnings: Record<string, string> = {};
          if (!parsed.success)
            for (const i of parsed.error.issues)
              warnings[String(i.path[0] ?? "form")] = i.message;
          if (reservedPath("/" + kind + "/" + c.slug))
            warnings.slug = "This address is reserved.";
          if (Object.keys(warnings).length) {
            show(warnings);
            return;
          }
        }
        const approved =
          action !== "save" &&
          window.confirm(
            action === "withdraw"
              ? "Withdraw the live page and cancel scheduled releases?"
              : "Confirm the copy, byline, timing and link destinations have been checked. This replaces any pending release.",
          );
        if (action !== "save" && !approved) return;
        pending(true);
        show({});
        try {
          const result = await submit(
            kind,
            id,
            id
              ? {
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
                }
              : { key: creationKey, copy: c },
          );
          if (result.error) {
            const key =
              result.error.match(
                /^(?:copy\.)?(slug|markdown|image|related|displayDate)/,
              )?.[1] || "form";
            show({ [key]: result.error });
          } else {
            window.location.assign(
              "/staff/editorial/" + kind + "/" + result.id,
            );
            return;
          }
        } catch {
          show({
            form: "Save could not be confirmed. Retry this form or check the saved record.",
          });
        }
        pending(false);
      }}
    >
      <p>
        {guide
          ? "Explain a practical task through steps, decisions and checklists."
          : "Answer one focused question or explain a specific issue."}
      </p>
      <label>
        Headline
        <input
          value={c.title}
          onChange={(e) => patch({ title: e.target.value })}
        />
        {issue("title")}
      </label>
      <label>
        Slug
        <input
          value={c.slug}
          onChange={(e) => patch({ slug: e.target.value })}
        />
        {issue("slug")}
      </label>
      <small>
        /{kind}/{c.slug}
      </small>
      <label>
        CMS excerpt
        <textarea
          rows={4}
          value={c.excerpt}
          onChange={(e) => patch({ excerpt: e.target.value })}
        />
        {issue("excerpt")}
      </label>
      <small>
        {c.excerpt.trim().split(/\s+/).filter(Boolean).length} words · aim for
        40–65
      </small>
      <label>
        Markdown body
        <textarea
          className="paste"
          rows={16}
          value={c.markdown}
          onChange={(e) => patch({ markdown: e.target.value })}
        />
        {issue("markdown")}
      </label>
      <small>
        Start with the introduction. Use ## and ### headings, lists, - [ ] tasks
        and pipe tables. Place [descriptive links](https://example.org/) beside
        the claim. Keep planning notes and keywords outside the body.
      </small>
      <fieldset>
        <legend>Search and sharing</legend>
        <label>
          SEO title
          <input
            value={c.seoTitle || ""}
            onChange={(e) => patch({ seoTitle: e.target.value || undefined })}
          />
          {issue("seoTitle")}
        </label>
        <small>{count(c.seoTitle)} characters · aim for 50–60</small>
        <label>
          Meta description
          <textarea
            rows={3}
            value={c.description || ""}
            onChange={(e) =>
              patch({ description: e.target.value || undefined })
            }
          />
          {issue("description")}
        </label>
        <small>{count(c.description)} characters · aim for 140–160</small>
        <label htmlFor="social-image">Social image</label>
        <input
          id="social-image"
          aria-describedby="image-help"
          type="file"
          disabled={busy || uploading}
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            e.currentTarget.value = "";
            if (file) void chooseImage(file);
          }}
        />
        <small id="image-help">
          JPEG, PNG or WebP up to 5 MB. Recommended size 1200 ? 630 pixels.
        </small>
        <div role="status">
          {uploading
            ? "Uploading image?"
            : c.image
              ? "Image attached. Save to keep it with this draft."
              : ""}
        </div>
        {c.image && (
          <>
            {socialImagePath.test(c.image.url) ? (
              <img
                className="social-preview"
                src={c.image.url + "?preview=1"}
                width="1200"
                height="630"
                alt={c.image.alt || "Social image preview"}
              />
            ) : (
              <a href={c.image.url} target="_blank" rel="noopener noreferrer">
                View current social image
              </a>
            )}
            <button
              type="button"
              disabled={busy || uploading}
              onClick={() => {
                patch({ image: undefined });
                show((prev) => ({ ...prev, image: "" }));
              }}
            >
              Remove image
            </button>
            <label>
              Image alternative
              <input
                required
                maxLength={120}
                value={c.image.alt}
                onChange={(e) =>
                  patch({ image: { ...c.image!, alt: e.target.value } })
                }
              />
            </label>
          </>
        )}
        {issue("image")}
      </fieldset>
      <fieldset>
        <legend>Related reading and placements</legend>
        <label>
          <input
            type="checkbox"
            checked={c.featured}
            onChange={() => patch({ featured: !c.featured })}
          />{" "}
          Homepage resources
        </label>
        <label>
          <input
            type="checkbox"
            checked={c.service}
            onChange={() => patch({ service: !c.service })}
          />{" "}
          Developer grace period
        </label>
        {(
          ["sale-resale", "purchase", "payment-plan", "settlement"] as const
        ).map((key) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={c.services?.includes(key) || false}
              onChange={(e) =>
                patch({
                  services: e.target.checked
                    ? [...(c.services || []), key]
                    : c.services?.filter((s) => s !== key),
                })
              }
            />{" "}
            {serviceLabels[key]}
          </label>
        ))}
        <p>
          Link both ways when published. Search for a headline to add a related
          record.
        </p>
        {c.related.map((key) => (
          <p key={key}>
            <a
              target="_blank"
              rel="noopener"
              href={"/staff/editorial/" + kindOf(key) + "/" + key}
            >
              {options.find((o) => o.id === key)?.title || key}
            </a>{" "}
            <button
              type="button"
              onClick={() =>
                patch({ related: c.related.filter((x) => x !== key) })
              }
            >
              Remove
            </button>
          </p>
        ))}
        <label>
          Section
          <select
            value={group}
            onChange={(e) => {
              select(e.target.value as Section);
              list([]);
            }}
          >
            <option value="guides">Guides</option>
            <option value="articles">Articles</option>
          </select>
        </label>
        <label>
          Related headline
          <input value={query} onChange={(e) => search(e.target.value)} />
        </label>
        <button
          type="button"
          onClick={async () => {
            try {
              const found = (await choices(group, query)).filter(
                (o) => o.id !== id,
              );
              list(found);
              show(found.length ? {} : { related: "No matching records." });
            } catch {
              show({ related: "Could not load records." });
            }
          }}
        >
          Find related records
        </button>
        {options
          .filter((o) => !c.related.includes(o.id))
          .map((o) => (
            <p key={o.id}>
              <button
                type="button"
                onClick={() => patch({ related: [...c.related, o.id] })}
              >
                Add {o.title}
              </button>
            </p>
          ))}
        {issue("related")}
      </fieldset>
      {!guide && (
        <label>
          Displayed publication date
          <input
            type="date"
            value={c.displayDate || ""}
            onChange={(e) =>
              patch({ displayDate: e.target.value || undefined })
            }
          />
          {issue("displayDate")}
          <small>
            Leave blank to use the release day. A past date does not publish a
            draft.
          </small>
        </label>
      )}
      {id && (
        <fieldset>
          <legend>Release timing · Dubai</legend>
          <label>
            Scheduled release
            <input type="datetime-local" name="start" />
          </label>
          <label>
            Expiry
            <input type="datetime-local" name="end" />
          </label>
          <small>Blank expiry removes the end date on release.</small>
        </fieldset>
      )}
      {Object.keys(errors).length > 0 && (
        <p role="alert">
          {errors.form ||
            "Review the marked fields. Your changes are still here."}
        </p>
      )}
      <footer>
        {Object.entries(
          id
            ? {
                save: "Save and preview",
                publish: "Publish now",
                schedule: "Schedule",
                withdraw: "Unpublish",
              }
            : { save: "Save draft" },
        ).map(([value, label]) => (
          <button
            className="button button--primary"
            key={value}
            value={value}
            disabled={busy || uploading}
          >
            {label}
          </button>
        ))}
      </footer>
    </form>
  );
}
