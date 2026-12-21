import Site from "@/components/Site";
import { getLessonCtaLabel } from "@/lib/lessons";
import personSchema from "@/lib/person-schema.json";

export const revalidate = 3600;

export default async function Page() {
  const lessonLabel = await getLessonCtaLabel();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Site lessonLabel={lessonLabel} />
    </>
  );
}
