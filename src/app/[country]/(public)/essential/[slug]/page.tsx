import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: { slug: string };
}

export default async function EssentialStudyPage({ params }: Props) {
  const essential = await prisma.essentialStudy.findUnique({
    where: { slug: params.slug },
    include: { destination: true },
  });

  if (!essential) return notFound();

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-4">{essential.title}</h1>
      {essential.description ? (
        <p className="text-muted-foreground mb-6">{essential.description}</p>
      ) : null}
      <div dangerouslySetInnerHTML={{ __html: essential.content || "" }} />
    </div>
  );
}
