import { AdminShell } from "@/components/admin/admin-shell";
import { PostsManager } from "@/components/admin/posts-manager";
import { getCmsPosts } from "@/lib/cms/repository";

export default async function AdminPostsPage() {
  const posts = await getCmsPosts();

  return (
    <AdminShell
      title="Posts"
      description="Manage journal posts, reading guides, and editorial updates with a simpler writing interface, better status visibility, and content ready to reuse in future apps."
    >
      <PostsManager initialPosts={posts} />
    </AdminShell>
  );
}
