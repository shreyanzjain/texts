import { Link } from 'react-router-dom'
import { Markdown } from '@/components/markdown'
import { excerpt, loadBlog } from '@/lib/content'

export function BlogPage() {
  const content = loadBlog()

  return (
    <div className="mx-auto max-w-3xl">
      <Markdown content={`# ${content.claim}\n\n${content.description}`} />

      <div className="mt-10 flex flex-col">
        {content.posts.map((post) => (
          <Link
            key={post.id}
            to={`/blog/${post.id}`}
            className="group grid gap-2 border-t py-6 sm:grid-cols-[1fr_auto] sm:gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="text-base font-medium tracking-tight text-foreground group-hover:text-primary">
                {post.title}
              </span>
              <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {excerpt(post.body)}
              </span>
            </div>
            <span className="text-xs uppercase tracking-wide text-muted-foreground">
              {post.date}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
