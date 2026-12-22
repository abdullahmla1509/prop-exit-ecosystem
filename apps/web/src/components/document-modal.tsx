"use client";

import { useEffect, useRef, useState } from "react";
import { FileText, X } from "lucide-react";

export function DocumentModal({
  caseId, documentId, filename, category,
}: { caseId: number|string; documentId: number; filename: string; category: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [url,setUrl] = useState<string|null>(null);
  const [contentType,setContentType] = useState("application/octet-stream");
  const [error,setError] = useState("");

  async function openDocument() {
    setError("");
    try {
      const response = await fetch(`/api/cases/${caseId}/documents/${documentId}`, { cache:"no-store" });
      if (!response.ok) throw new Error("Document unavailable.");
      setContentType(response.headers.get("content-type") || "application/octet-stream");
      if (url) URL.revokeObjectURL(url);
      setUrl(URL.createObjectURL(await response.blob()));
      dialog.current?.showModal();
    } catch {
      setError("You may not have access to this document.");
    }
  }

  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  return <>
    <button type="button" className="document-link" onClick={openDocument}><FileText size={16}/><span>{filename}</span><small>{category}</small></button>
    {error&&<p className="form-error" role="alert">{error}</p>}
    <dialog ref={dialog} className="document-dialog" onClose={() => { if (url) URL.revokeObjectURL(url); setUrl(null); }}>
      <div className="document-dialog-header"><strong>{filename}</strong><button type="button" aria-label="Close document" onClick={()=>dialog.current?.close()}><X size={18}/></button></div>
      <div className="document-dialog-body">
        {url && contentType==="application/pdf" && <iframe src={url} title={filename}/>}
        {url && contentType.startsWith("image/") && <img src={url} alt={filename}/>}
        {url && contentType==="text/plain" && <iframe src={url} title={filename}/>}
      </div>
    </dialog>
  </>;
}
