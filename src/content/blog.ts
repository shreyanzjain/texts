/** Blog post entry with its markdown body path relative to this index. */
export interface BlogPost {
  id: string;
  title: string;
  date: string;
  file: string;
}

/** Index of the blog page markdown file and its posts. */
export interface BlogContent {
  page: string;
  posts: BlogPost[];
}

export const blog: BlogContent = {
  page: "./blog.md",
  posts: [
    {
      id: "sqlean",
      title: "sqlean",
      date: "DEC 13, 2026",
      file: "./posts/sqlean.md",
    },
  ],
};
