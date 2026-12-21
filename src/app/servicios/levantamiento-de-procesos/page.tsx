import { GuiaServicio, metaServicio } from "@/components/home/Guia";

export const metadata = metaServicio("levantamiento-de-procesos");

export default function Page() {
  return <GuiaServicio slug="levantamiento-de-procesos" />;
}
