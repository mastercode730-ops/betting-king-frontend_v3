import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "rbi-bank-cyberattack-simulation-digital-banking-security";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function RbiBankCyberattackSimulationDigitalBankingSecurityArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
