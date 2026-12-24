import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "australia-cyberattacks-retail-supply-chain-disruption";
const post = getBlogBySlug(SLUG);
export const metadata = post ? buildBlogMetadata(post) : {};
export default function AustraliaCyberattacksRetailSupplyChainDisruptionArticle() {
  if (!post) { notFound(); }
  return <BlogArticle post={post} />;
}
