import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Smart School — Ruang Belajar Anda" },
    { name: "description", content: "Satu ruang untuk jadwal, tugas, materi, dan aktivitas sekolah. Coba Smart School sebagai siswa, guru, atau admin." },
    { property: "og:title", content: "Smart School — Ruang Belajar Anda" },
    { property: "og:description", content: "Belajar, terhubung, dan bertumbuh bersama Smart School." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  return <iframe title="Smart School — aplikasi sekolah demo" src="/school.html" sandbox="allow-scripts allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox" style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0, background: "#f5f7f9" }} />;
}
