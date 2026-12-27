import { getSupabase, isSupabaseConfigured } from "./supabase";
import type { Post, TagCount } from "./types";

const TABLE = "blog_posts";

export async function getPosts(): Promise<Post[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getPosts error:", error.message);
    return [];
  }
  return (data ?? []) as Post[];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  if (error) {
    console.error("getPostBySlug error:", error.message);
    return null;
  }
  return (data as Post) ?? null;
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select("*")
    .contains("tags", [tag])
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getPostsByTag error:", error.message);
    return [];
  }
  return (data ?? []) as Post[];
}

export async function getRelatedPosts(post: Post, limit = 3): Promise<Post[]> {
  if (!isSupabaseConfigured || post.tags.length === 0) return [];
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select("*")
    .overlaps("tags", post.tags)
    .neq("id", post.id)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) return [];
  return (data ?? []) as Post[];
}

export async function getTagsWithCounts(): Promise<TagCount[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await getSupabase().from(TABLE).select("tags");
  if (error) {
    console.error("getTagsWithCounts error:", error.message);
    return [];
  }
  const counts = new Map<string, number>();
  for (const row of (data ?? []) as { tags: string[] | null }[]) {
    for (const tag of row.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
