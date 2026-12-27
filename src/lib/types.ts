export interface Post {
  id: string;
  title: string;
  description: string;
  video_url: string;
  tags: string[];
  slug: string;
  author: string | null;
  created_at: string;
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
