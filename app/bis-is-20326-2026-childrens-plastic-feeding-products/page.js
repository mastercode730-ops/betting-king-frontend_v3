import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "bis-is-20326-2026-childrens-plastic-feeding-products";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function BisIs203262026ChildrensPlasticFeedingProductsArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
