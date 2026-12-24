import { GuiaServicio, metaServicio } from "@/components/home/Guia";

export const metadata = metaServicio("gemelos-digitales");

export default function Page() {
  return <GuiaServicio slug="gemelos-digitales" />;
}
