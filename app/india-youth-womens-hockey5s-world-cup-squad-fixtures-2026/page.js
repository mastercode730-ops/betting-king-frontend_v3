import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "india-youth-womens-hockey5s-world-cup-squad-fixtures-2026";
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function IndiaYouthWomensHockey5sWorldCupSquaArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
