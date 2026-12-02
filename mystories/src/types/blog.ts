
export interface Blog {
  blog_id: number;
  blog_title: string;
  story_type?: string;
  blog_description?: string;
  blog_cover_image?: string;
  posted_date: string;
  blog_status: number | string;
  category_id?: number;
  category_name?: string;
  author_user_id?: number;
  author_name?: string;
  author_img?: string;
  author_bio?: string;
  state?: string;
  district?: string;
  view_count?: number;
  like_count?: number;
}
