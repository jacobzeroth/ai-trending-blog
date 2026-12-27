export interface Post {
  id: string;
  title: string;
  description: string;
  video_url: string;
  tags: string[];
  slug: string;
  author: string | null;
  created_at: string;
  /** Step-by-step method using only free tools / free tiers (optional in DB). */
  howto_free?: string[] | null;
  /** Step-by-step method using paid / pro tools (optional in DB). */
  howto_paid?: string[] | null;
  /** Tool keys (see src/lib/tools.ts) used to make the video (optional in DB). */
  tools?: string[] | null;
}

export interface PostInput {
  title: string;
  description: string;
  video_url: string;
  tags: string[];
  author?: string;
}

export interface TagCount {
  name: string;
  count: number;
}
