import { Link, useParams } from 'react-router-dom'
import { Markdown } from '@/components/markdown'
import { loadBlogPost } from '@/lib/content'

export function BlogPostPage() {
  const { id } = useParams()
  const post = id ? loadBlogPost(id) : null

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight">not found</h1>
        <p className="mt-3 text-muted-foreground">That post doesn't exist.</p>
        <Link to="/blog" className="mt-6 inline-block text-sm underline underline-offset-4">
          back to blog
        </Link>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/blog"
        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        ← blog
      </Link>

      <p className="mt-10 text-xs uppercase tracking-wide text-muted-foreground">{post.date}</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>

      <div className="mt-8">
        <Markdown content={post.body} />
      </div>
    </article>
  )
}
