import { useEffect } from "react";

interface Props {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function BoomboxPlaylist(_props: Props) {
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === "BUP_PLAYER_RESIZE" && typeof e.data.height === "number") {
        const el = document.getElementById("bup-boombox");
        if (el) el.style.height = `${e.data.height}px`;
      }
    };window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div style={{ width: "100%" }}>
      <iframe
        id="bup-boombox"
        src="https://player.beefedupp.co.za"
        width="100%"
        height="210"
        style={{ border: 0, display: "block", width: "100%" }}
        title="BUP Now Playing"
        loading="lazy"
        allow="autoplay"
      />
    </div>
  );
}
