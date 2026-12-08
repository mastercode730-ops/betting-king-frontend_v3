import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "baroda-win-third-syed-mushtaq-ali-trophy-2026";
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function BarodaWinThirdSyedMushtaqAliTrophy20Article() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
