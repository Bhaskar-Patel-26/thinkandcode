import prisma from '../../lib/prisma'

export const dynamic = 'force-dynamic'

export const metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function Home() {
  const posts = await prisma.post.findMany();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center -mt-16 text-white">
      <h1 className="text-4xl font-bold mb-8 ">
        Next+Prisma: https://www.prisma.io/docs/guides/nextjs
      </h1>
      <h1 className="text-4xl font-bold mb-8 ">
        Trying to redeploye on Vercel with Neon Postgres serverless database, but it is not working. It works fine on local machine.
      </h1>
      <ul className="list-decimal list-inside">
        {posts.map((post) => (
          <li key={post.id} className="mb-2">
            {post.title}
            <article dangerouslySetInnerHTML={{ __html: post.contentHtml }}></article>
          </li>
        ))}
      </ul>
    </div>
  );
}