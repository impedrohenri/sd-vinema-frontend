import VideoPlayer from "@/components/VideoPlayer";
import { getStreamUrl } from "@/lib/api";

export default async function Player({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name } = await params;
  const url = getStreamUrl(name);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a", // fundo escuro
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "40px 20px",
      }}
    >
      <h1
        style={{
          fontSize: "20px",
          marginBottom: "20px",
          textAlign: "center",
          maxWidth: "800px",
          wordBreak: "break-word",
        }}
      >
      </h1>

      <div
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          background: "#000",
        }}
      >
        <VideoPlayer src={url} />
      </div>
    </div>
  );
}