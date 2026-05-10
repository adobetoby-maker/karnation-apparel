// dangerouslySetInnerHTML is safe here: schema is always a static app-defined object, never user input.
interface JsonLdProps {
  schema: object;
}

export default function JsonLd({ schema }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
