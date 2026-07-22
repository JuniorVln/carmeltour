import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityEnabled } from "@/sanity/env";

export const dynamic = "force-static";

export default function StudioPage() {
  if (!sanityEnabled) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          color: "#142F3D",
          padding: 40,
          textAlign: "center",
        }}
      >
        <div>
          <h1 style={{ fontSize: 22, marginBottom: 12 }}>
            Painel ainda não configurado
          </h1>
          <p style={{ color: "#6b6b6b", maxWidth: 420 }}>
            Defina a variável <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> no
            ambiente (local e na Vercel) para ativar o painel de edição dos
            roteiros.
          </p>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
