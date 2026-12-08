import DynamicStructuredData from '@/components/DynamicStructuredData';
import { getDynamicMetadata } from '@/lib/metadata';
import NeospaceClient from '@/components/neospace-client';
import RelatedSolutions from '@/components/related-solutions';

export async function generateMetadata() {
  return await getDynamicMetadata('/neospace-project-management-software');
}

export default function NeospaceProjectManagementSoftwarePage() {
  return (
    <>
      <DynamicStructuredData slug="neospace-project-management-software" />
      <NeospaceClient />
      <RelatedSolutions currentPath="/neospace-project-management-software" />
    </>
  );
}
