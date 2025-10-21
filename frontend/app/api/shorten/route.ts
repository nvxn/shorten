import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { url } = body;

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "URL no proporcionada o inválida" }, { status: 400 });
    }

    try {
      new URL(url);
    } catch {
      return NextResponse.json({ error: "Formato de URL inválido" }, { status: 400 });
    }

    const apiUrl = process.env.BACKEND_URL;

    if (!apiUrl) {
      console.error("[API ERROR] Variable de entorno BACKEND_URL no definida");
      return NextResponse.json({ error: "Configuración del servidor incompleta" }, { status: 500 });
    }

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("[API BACKEND ERROR]", text);

      return NextResponse.json(
        { error: text || "Error en el backend" },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (!data.shortUrl || typeof data.shortUrl !== "string") {
      console.error("[API ERROR] Backend no devolvió URL corta válida:", data);

      return NextResponse.json(
        { error: "El backend no devolvió una URL válida" },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("[API ERROR]", error);
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
