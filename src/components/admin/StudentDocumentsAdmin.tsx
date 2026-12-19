"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type StudentDocument = {
  id: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
};

type StudentSubmission = {
  id: string;
  fullName: string;
  email: string;
  whatsapp: string;
  createdAt: string;
  privacyConsent: boolean;
  privacyConsentAt: string | null;
  privacyPolicyVersion: string | null;
  documents: StudentDocument[];
};

export default function StudentDocumentsAdmin() {
  const router = useRouter();
  const [submissions, setSubmissions] = useState<StudentSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/students", {
        cache: "no-store"
      });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Impossible de charger les dossiers étudiants.");
        return;
      }

      setSubmissions(result.submissions);
    } catch {
      setError("Impossible de joindre le serveur.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    void loadSubmissions();
  }, [loadSubmissions]);

  async function handleDownload(file: StudentDocument) {
    setDownloadingId(file.id);
    setError("");

    try {
      const response = await fetch(
        `/api/admin/students/document?id=${encodeURIComponent(file.id)}`
      );
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) {
        const result = await response.json();
        setError(result.error ?? "Impossible de télécharger la pièce jointe.");
        return;
      }

      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = file.fileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      setError("Impossible de télécharger la pièce jointe.");
    } finally {
      setDownloadingId(null);
    }
  }

  async function handleDelete(submission: StudentSubmission) {
    if (
      !window.confirm(
        `Supprimer définitivement le dossier de ${submission.fullName} et toutes ses pièces jointes ?`
      )
    ) {
      return;
    }

    setDeletingId(submission.id);
    setError("");
    setNotice("");

    try {
      const response = await fetch("/api/admin/students", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ submissionId: submission.id })
      });
      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }

      const result = await response.json();
      if (!response.ok) {
        setError(result.error ?? "Impossible de supprimer le dossier étudiant.");
        return;
      }

      setSubmissions((current) =>
        current.filter((item) => item.id !== submission.id)
      );
      setNotice("Le dossier et ses pièces jointes ont été supprimés.");
    } catch {
      setError("Impossible de supprimer le dossier étudiant.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-5">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Dossiers étudiants
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {loading
              ? "Chargement..."
              : `${submissions.length} dossier(s) enregistré(s)`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadSubmissions()}
          disabled={loading}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Actualiser
        </button>
      </div>

      <div className="border-b border-amber-200 bg-amber-50 px-6 py-3 text-sm text-amber-900">
        Conservation manuelle : les dossiers restent enregistrés jusqu’à leur
        suppression par un administrateur.
      </div>

      {error && (
        <p
          role="alert"
          className="mx-6 mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700"
        >
          {error}
        </p>
      )}
      {notice && (
        <p
          role="status"
          className="mx-6 mt-5 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-green-800"
        >
          {notice}
        </p>
      )}

      {submissions.length === 0 && !loading ? (
        <p className="px-6 py-10 text-center text-slate-600">
          Aucun dossier étudiant pour le moment.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {submissions.map((submission) => (
            <li
              key={submission.id}
              className="flex flex-col gap-4 px-6 py-5 md:flex-row md:items-start md:justify-between"
            >
              <div className="min-w-0">
                <h3 className="font-semibold text-slate-900">
                  {submission.fullName}
                </h3>
                <p className="break-all text-sm text-slate-700">
                  {submission.email}
                </p>
                <p className="text-sm text-slate-600">{submission.whatsapp}</p>
                <time
                  dateTime={submission.createdAt}
                  className="mt-1 block text-xs text-slate-500"
                >
                  Reçu le{" "}
                  {new Date(submission.createdAt).toLocaleDateString("fr-FR")}
                </time>
                {submission.privacyConsent && submission.privacyConsentAt ? (
                  <p className="mt-1 text-xs text-slate-500">
                    Consentement enregistré le{" "}
                    {new Date(submission.privacyConsentAt).toLocaleString("fr-FR")}
                    {submission.privacyPolicyVersion
                      ? ` — politique ${submission.privacyPolicyVersion}`
                      : ""}
                  </p>
                ) : (
                  <p className="mt-1 text-xs text-slate-500">
                    Consentement non enregistré (ancienne demande).
                  </p>
                )}

                {submission.documents.length > 0 ? (
                  <ul className="mt-3 space-y-2">
                    {submission.documents.map((file) => (
                      <li
                        key={file.id}
                        className="flex flex-wrap items-center gap-2 text-sm"
                      >
                        <span className="break-all text-slate-700">
                          {file.fileName} (
                          {(file.sizeBytes / 1024).toFixed(0)} Ko)
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleDownload(file)}
                          disabled={downloadingId === file.id}
                          className="rounded px-2 py-1 font-medium text-hohBlue hover:bg-blue-50 disabled:opacity-50"
                        >
                          {downloadingId === file.id
                            ? "Téléchargement..."
                            : "Télécharger"}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">
                    Aucune pièce jointe.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => void handleDelete(submission)}
                disabled={deletingId === submission.id}
                className="shrink-0 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
              >
                {deletingId === submission.id
                  ? "Suppression..."
                  : "Supprimer le dossier"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
