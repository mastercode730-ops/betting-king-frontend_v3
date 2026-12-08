import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "fake-result-pages-how-to-verify-online-updates";
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function FakeResultPagesHowToVerifyOnlineUpdaArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
