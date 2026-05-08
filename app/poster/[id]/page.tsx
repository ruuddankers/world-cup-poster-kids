import { decodePosterData } from "@/lib/poster";
import PosterClient from "@/components/PosterClient";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COUNTRIES } from "@/data/schedule";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const data = decodePosterData(id);
  if (!data) return { title: "WK 2026 Poster" };
  const country = COUNTRIES[data.country];
  return {
    title: `${data.name}'s WK 2026 Poster ${country?.flag ?? ""}`,
    description: `Speelschema poster van ${data.name} voor ${country?.name ?? ""} bij WK Voetbal 2026`,
  };
}

export default async function PosterPage({ params }: Props) {
  const { id } = await params;
  const data = decodePosterData(id);

  if (!data || !data.name || !data.country) {
    notFound();
  }

  return <PosterClient posterId={id} posterData={data} />;
}
