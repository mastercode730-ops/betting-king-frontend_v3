import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "pune-digital-arrest-82-year-old-1074-crore-case";
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function PuneDigitalArrest82YearOld1074CroreCArticle() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
