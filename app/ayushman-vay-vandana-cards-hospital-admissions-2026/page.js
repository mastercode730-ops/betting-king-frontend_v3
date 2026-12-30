import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "ayushman-vay-vandana-cards-hospital-admissions-2026";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function AyushmanVayVandanaCardsHospitalAdmissions2026Article() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
