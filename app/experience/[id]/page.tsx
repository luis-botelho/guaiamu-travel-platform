import { notFound } from "next/navigation";
import { EXPERIENCES, getExperience } from "@/lib/data";
import { ExperienceDetailClient } from "@/app/transport/page";

export function generateStaticParams() {
  return EXPERIENCES.map((experience) => ({ id: experience.id }));
}

export default function ExperiencePage({ params }: { params: { id: string } }) {
  const experience = getExperience(params.id);

  if (!experience) notFound();

  return <ExperienceDetailClient experience={experience} />;
}
