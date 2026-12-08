import DynamicStructuredData from '@/components/DynamicStructuredData';
import { getDynamicMetadata } from '@/lib/metadata';
import NeospaceClient from '@/components/neospace-client';
import RelatedSolutions from '@/components/related-solutions';

export async function generateMetadata() {
  return await getDynamicMetadata('/neospace-workplace');
}

export default function NeospaceWorkplacePage() {
  return (
    <>
      <DynamicStructuredData slug="neospace-workplace" />
      <NeospaceClient />
      <RelatedSolutions currentPath="/neospace-workplace" />
    </>
  );
}
