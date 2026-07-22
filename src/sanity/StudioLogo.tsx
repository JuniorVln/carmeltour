import Image from "next/image";

// Logo da Carmel no topo do painel, dando identidade de marca ao Studio.
export function StudioLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Image
        src="/logo-colorida.png"
        alt="Carmel Tour"
        width={120}
        height={32}
        style={{ objectFit: "contain", height: 28, width: "auto" }}
      />
      <span style={{ fontWeight: 600, fontSize: 15, color: "#142F3D" }}>
        Painel
      </span>
    </div>
  );
}
