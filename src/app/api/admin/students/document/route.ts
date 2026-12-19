import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getStudentDocumentForAdmin } from "@/lib/db";

function isValidDatabaseId(value: string | null): value is string {
  return (
    value !== null &&
    /^[1-9]\d{0,18}$/.test(value) &&
    (value.length < 19 || value <= "9223372036854775807")
  );
}

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const documentId = new URL(request.url).searchParams.get("id");
  if (!isValidDatabaseId(documentId)) {
    return NextResponse.json({ error: "Identifiant invalide." }, { status: 400 });
  }

  try {
    const document = await getStudentDocumentForAdmin(documentId);
    if (!document) {
      return NextResponse.json(
        { error: "Pièce jointe introuvable." },
        { status: 404 }
      );
    }

    const encodedFileName = encodeURIComponent(document.fileName).replace(
      /['()*!]/g,
      (character) =>
        `%${character.charCodeAt(0).toString(16).toUpperCase()}`
    );
    return new Response(new Uint8Array(document.fileData), {
      headers: {
        "Cache-Control": "private, no-store",
        "Content-Disposition": `attachment; filename="document"; filename*=UTF-8''${encodedFileName}`,
        "Content-Type": document.mimeType,
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch (error) {
    console.error("Unable to download student document:", error);
    return NextResponse.json(
      { error: "Impossible de télécharger la pièce jointe." },
      { status: 500 }
    );
  }
}
