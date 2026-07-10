export default function Home() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-gray-900">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Personal Blog
        </p>

        <h1 className="mt-4 text-5xl font-bold tracking-tight">
          Welcome to Soumik&apos;s Blog
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-600">
          This is my first blog website. I am testing how to publish a blog online using GitHub and Vercel.
        </p>

        <section className="mt-12 space-y-10">
          <article className="rounded-2xl border border-gray-200 p-6 shadow-sm">
            <p className="text-sm text-gray-500">July 2026</p>
            <h2 className="mt-2 text-2xl font-semibold">
              My First Blog Post
            </h2>
            <p className="mt-3 leading-7 text-gray-600">
              Today I started building my own blog from scratch. I am learning how websites are created, stored on GitHub, and published with Vercel.
            </p>
          </article>

          <article className="rounded-2xl border border-gray-200 p-6 shadow-sm">
            <p className="text-sm text-gray-500">July 2026</p>
            <h2 className="mt-2 text-2xl font-semibold">
              Why I Wanted a Blog
            </h2>
            <p className="mt-3 leading-7 text-gray-600">
              I wanted a simple place online where I can write my ideas, notes, and experiences.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}