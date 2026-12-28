export default function Esquema({ datos }: { datos: object[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': datos }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
