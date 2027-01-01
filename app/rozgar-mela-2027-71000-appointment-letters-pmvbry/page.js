import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "rozgar-mela-2027-71000-appointment-letters-pmvbry";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function RozgarMela202771000AppointmentLettersPmvbryArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
