import { decodePosterData } from "@/lib/poster";
import PrintPosterClient from "@/components/PrintPosterClient";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COUNTRIES } from "@/data/schedule";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const data = decodePosterData(id);
  if (!data) return { title: "WK 2026 Poster – Print" };
  const country = COUNTRIES[data.country];
  return {
    title: `Print – ${data.name}'s WK 2026 Poster ${country?.flag ?? ""}`,
  };
}

export default async function PrintPage({ params }: Props) {
  const { id } = await params;
  const data = decodePosterData(id);

  if (!data || !data.name || !data.country) {
    notFound();
  }

  return <PrintPosterClient posterId={id} posterData={data} />;
}
