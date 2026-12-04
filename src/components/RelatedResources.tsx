import Link from 'next/link';
import { getRelatedResources, type ResourceKind } from '@/data/relatedResources';

interface RelatedResourcesProps {
  context: string;
  currentKind?: ResourceKind;
}

const KIND_LABELS: Record<ResourceKind, string> = {
  blog: 'Read',
  service: 'Service',
  tool: 'Tool',
  product: 'Equipment',
};

export default function RelatedResources({ context, currentKind }: RelatedResourcesProps) {
  const resources = getRelatedResources(context, currentKind);

  return (
    <section aria-labelledby="related-fire-safety-resources" className="mt-10 border-t border-ivory-300 pt-7">
      <h2 id="related-fire-safety-resources" className="text-lg font-bold text-burgundy-900">
        Related fire safety resources
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {resources.map((resource) => (
          <Link
            key={resource.href}
            href={resource.href}
            className="rounded-xl border border-ivory-300 bg-white p-4 transition-colors hover:border-burgundy-300 hover:bg-ivory-50"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wide text-burgundy-600">
              {KIND_LABELS[resource.kind]}
            </span>
            <span className="mt-1 block font-semibold text-burgundy-900">{resource.label}</span>
            <span className="mt-1 block text-sm leading-relaxed text-gray-600">{resource.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
