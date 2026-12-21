import { GuiaServicio, metaServicio } from "@/components/home/Guia";

export const metadata = metaServicio("videoanalitica");

export default function Page() {
  return <GuiaServicio slug="videoanalitica" />;
}
