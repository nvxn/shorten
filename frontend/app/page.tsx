import UrlForm from "@/components/UrlForm";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gray-50">
      <section className="text-center">
        <h1 className="text-3xl font-semibold mb-3">Acortador de URL</h1>
        <p className="text-gray-600 mb-6">Convertí tus enlaces largos en una versión más corta y fácil de compartir.</p>
        <UrlForm />
      </section>
    </main>
  );
}
