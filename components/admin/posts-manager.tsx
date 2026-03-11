"use client";

import { useMemo, useState } from "react";
import { FileText, Plus, Search } from "lucide-react";

import type { Post } from "@/lib/types";

type PostsManagerProps = {
  initialPosts: Post[];
};

const emptyPost: Post = {
  id: "",
  slug: "",
  title: "",
  excerpt: "",
  content: "",
  coverTheme: {
    background: "#243550",
    foreground: "#f7f1e7",
    accent: "#c9a15d",
  },
  author: "Beacon Editorial",
  status: "draft",
  publishedAt: new Date().toISOString().slice(0, 10),
  tags: [],
};

const fieldClass =
  "myanmar-ui h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none focus:border-gold/60";
const textAreaClass =
  "myanmar-ui w-full rounded-[1.5rem] border border-navy/12 bg-white px-5 py-4 text-sm text-ink outline-none focus:border-gold/60";

export function PostsManager({ initialPosts }: PostsManagerProps) {
  const [posts, setPosts] = useState(initialPosts);
  const [draft, setDraft] = useState<Post>(emptyPost);
  const [tags, setTags] = useState("");
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return posts;

    return posts.filter((post) =>
      [post.title, post.slug, post.author, post.excerpt, ...post.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [posts, query]);

  async function submitPost(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    const payload = {
      ...draft,
      tags: tags
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean),
    };

    const method = draft.id ? "PUT" : "POST";
    const url = draft.id ? `/api/admin/posts/${draft.id}` : "/api/admin/posts";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const body = (await response.json()) as { data?: Post; error?: string };

    if (!response.ok || !body.data) {
      setMessage(body.error ?? "Could not save the post.");
      setSaving(false);
      return;
    }

    const nextPosts = draft.id
      ? posts.map((post) => (post.id === body.data!.id ? body.data! : post))
      : [body.data, ...posts];

    setPosts(nextPosts);
    setDraft(emptyPost);
    setTags("");
    setMessage(draft.id ? "Post updated." : "Post created.");
    setSaving(false);
  }

  async function removePost(id: string) {
    const response = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
    if (!response.ok) return;

    setPosts((current) => current.filter((post) => post.id !== id));

    if (draft.id === id) {
      setDraft(emptyPost);
      setTags("");
    }
  }

  function loadDraft(post: Post) {
    setDraft(post);
    setTags(post.tags.join(", "));
    setMessage(`Editing "${post.title}"`);
  }

  const stats = [
    { label: "Total posts", value: String(posts.length) },
    {
      label: "Published",
      value: String(posts.filter((post) => post.status === "published").length),
    },
    {
      label: "Drafts",
      value: String(posts.filter((post) => post.status === "draft").length),
    },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_380px]">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[2rem] border border-navy/10 bg-white/88 p-5 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">
                {stat.label}
              </p>
              <p className="mt-3 font-display text-4xl text-navy">{stat.value}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={submitPost}
          className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-navy/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">
                Journal Editor
              </p>
              <h2 className="mt-3 font-display text-4xl text-navy">
                {draft.id ? "Edit post" : "Create a new post"}
              </h2>
              <p className="myanmar-reading mt-3 max-w-2xl text-sm text-ink/74">
                Reading guides, announcements, ministry reflections နဲ့
                Burmese-friendly editorial content တွေကို ဒီနေရာကနေစီမံနိုင်ပါတယ်။
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDraft(emptyPost);
                setTags("");
                setMessage("Ready to create a new post.");
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-navy/12 bg-white px-5 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
            >
              <Plus className="h-4 w-4" />
              New post
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <section className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5">
              <p className="text-sm font-semibold text-navy">Post details</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input
                  value={draft.title}
                  onChange={(event) =>
                    setDraft({ ...draft, title: event.target.value })
                  }
                  placeholder="Post title"
                  className={fieldClass}
                />
                <input
                  value={draft.slug}
                  onChange={(event) =>
                    setDraft({ ...draft, slug: event.target.value })
                  }
                  placeholder="Slug"
                  className={fieldClass}
                />
                <input
                  value={draft.author}
                  onChange={(event) =>
                    setDraft({ ...draft, author: event.target.value })
                  }
                  placeholder="Author"
                  className={fieldClass}
                />
                <select
                  value={draft.status}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      status: event.target.value as Post["status"],
                    })
                  }
                  className={fieldClass}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
                <input
                  type="date"
                  value={draft.publishedAt}
                  onChange={(event) =>
                    setDraft({ ...draft, publishedAt: event.target.value })
                  }
                  className={fieldClass}
                />
                <input
                  value={tags}
                  onChange={(event) => setTags(event.target.value)}
                  placeholder="Tags, comma separated"
                  className={fieldClass}
                />
              </div>
            </section>

            <section className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5">
              <p className="text-sm font-semibold text-navy">Content</p>
              <div className="mt-4 grid gap-4">
                <textarea
                  value={draft.excerpt}
                  onChange={(event) =>
                    setDraft({ ...draft, excerpt: event.target.value })
                  }
                  placeholder="Excerpt"
                  rows={3}
                  className={textAreaClass}
                />
                <textarea
                  value={draft.content}
                  onChange={(event) =>
                    setDraft({ ...draft, content: event.target.value })
                  }
                  placeholder="Full post content"
                  rows={12}
                  className={textAreaClass}
                />
              </div>
            </section>

            <section className="rounded-[2rem] border border-navy/10 bg-sand/28 p-5">
              <p className="text-sm font-semibold text-navy">Cover colors</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <input
                  value={draft.coverTheme.background}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      coverTheme: {
                        ...draft.coverTheme,
                        background: event.target.value,
                      },
                    })
                  }
                  placeholder="Background color"
                  className={fieldClass}
                />
                <input
                  value={draft.coverTheme.foreground}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      coverTheme: {
                        ...draft.coverTheme,
                        foreground: event.target.value,
                      },
                    })
                  }
                  placeholder="Foreground color"
                  className={fieldClass}
                />
                <input
                  value={draft.coverTheme.accent}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      coverTheme: {
                        ...draft.coverTheme,
                        accent: event.target.value,
                      },
                    })
                  }
                  placeholder="Accent color"
                  className={fieldClass}
                />
              </div>
            </section>
          </div>

          {message ? <p className="mt-5 text-sm text-ink/72">{message}</p> : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft disabled:opacity-60"
            >
              {saving ? "Saving..." : draft.id ? "Update post" : "Create post"}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(emptyPost);
                setTags("");
                setMessage("Form reset.");
              }}
              className="inline-flex h-12 items-center justify-center rounded-full border border-navy/12 bg-white px-6 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
            >
              Reset form
            </button>
          </div>
        </form>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
        <div className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-navy">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">Post list</p>
              <p className="text-sm text-ink/65">
                Search drafts and published content.
              </p>
            </div>
          </div>

          <label className="relative mt-5 block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, tag, author"
              className="myanmar-ui h-12 w-full rounded-full border border-navy/12 bg-white pl-11 pr-5 text-sm outline-none focus:border-gold/60"
            />
          </label>

          <div className="mt-5 max-h-[70vh] space-y-4 overflow-y-auto pr-1">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-[1.75rem] border border-navy/10 bg-white p-5"
              >
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
                  {post.status}
                </p>
                <h3 className="myanmar-heading mt-2 text-xl font-semibold text-navy">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-ink/64">{post.publishedAt}</p>
                <p className="myanmar-reading mt-3 text-sm text-ink/72">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-sand px-3 py-1 text-xs font-semibold text-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => loadDraft(post)}
                    className="rounded-full border border-navy/12 px-4 py-2 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removePost(post.id)}
                    className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}

            {filteredPosts.length === 0 ? (
              <div className="rounded-[1.75rem] border border-dashed border-navy/15 bg-sand/24 p-5 text-sm text-ink/68">
                No posts matched your search yet.
              </div>
            ) : null}
          </div>
        </div>
      </aside>
    </div>
  );
}
