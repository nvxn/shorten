"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner"

export default function UrlForm() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!url.trim()) {
      toast("Por favor, ingresa una URL válida")
      return;
    }

    setLoading(true);
    setShortUrl("");

    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      if (!res.ok) {
        const message =
          res.status === 400
            ? "URL inválida"
            : res.status === 404
            ? "Recurso no encontrado"
            : `Error del servidor (${res.status})`;
        throw new Error(message);
      }

      const { shortUrl } = await res.json();
      setShortUrl(shortUrl);
      toast("Tu enlace está listo para compartir.");
    } catch (err) {
      if (err instanceof Error) toast(err.message);
      else toast("Ocurrió un error inesperado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="url"
          placeholder="Ingresa la URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Procesando..." : "Acortar URL"}
        </Button>
      </form>

      {shortUrl && (
        <div className="mt-3 p-3 bg-gray-100 rounded text-center">
          <p>
            URL corta:&nbsp;
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {shortUrl}
            </a>
          </p>
        </div>
      )}
    </div>
  );
}
