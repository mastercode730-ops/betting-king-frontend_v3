import { BLOG_POSTS, SITE_URL } from '../lib/blogs';

export default function sitemap() {
  const baseUrl = SITE_URL;
  const latestBlogDate = BLOG_POSTS.length
    ? new Date(BLOG_POSTS[0].updatedDate || BLOG_POSTS[0].publishedDate)
    : new Date();

  const blogEntries = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/${post.slug}`,
    lastModified: new Date(post.updatedDate || post.publishedDate),
    changeFrequency: 'monthly',
    priority: 0.8,
    images: [`${baseUrl}${post.image.src}`],
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'always',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    ...blogEntries,
    {
      url: `${baseUrl}/disclaimer`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
  ];
}
