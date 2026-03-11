import { AdminShell } from "@/components/admin/admin-shell";
import { SiteEditor } from "@/components/admin/site-editor";
import { getCmsSiteContent } from "@/lib/cms/repository";

export default async function AdminSitePage() {
  const site = await getCmsSiteContent();

  return (
    <AdminShell
      title="Site Content"
      description="Edit homepage copy, newsletter messaging, and contact information from a single content source with clearer section grouping and Myanmar-friendly text inputs."
    >
      <SiteEditor initialSite={site} />
    </AdminShell>
  );
}
