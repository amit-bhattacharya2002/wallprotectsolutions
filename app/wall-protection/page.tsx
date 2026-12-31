import { permanentRedirect } from "next/navigation";

export default function LegacyWallProtectionPage() {
  permanentRedirect("/systems/frp-wall-systems");
}
