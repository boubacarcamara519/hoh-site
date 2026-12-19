import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteStudentSubmissionForAdmin,
  getStudentSubmissionsForAdmin
} from "@/lib/db";

function isValidDatabaseId(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[1-9]\d{0,18}$/.test(value) &&
    (value.length < 19 || value <= "9223372036854775807")
  );
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const submissions = await getStudentSubmissionsForAdmin();
    return NextResponse.json(
      { submissions },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("Unable to load student submissions:", error);
    return NextResponse.json(
      { error: "Impossible de charger les dossiers étudiants." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  const submissionId =
    body && typeof body === "object" && "submissionId" in body
      ? body.submissionId
      : undefined;
  if (!isValidDatabaseId(submissionId)) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  try {
    const deleted = await deleteStudentSubmissionForAdmin(submissionId);
    if (!deleted) {
      return NextResponse.json(
        { error: "Dossier étudiant introuvable." },
        { status: 404 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Unable to delete student submission:", error);
    return NextResponse.json(
      { error: "Impossible de supprimer le dossier étudiant." },
      { status: 500 }
    );
  }
}
