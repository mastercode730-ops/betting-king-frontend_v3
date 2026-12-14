import { notFound } from 'next/navigation';
import BlogArticle from '../../components/BlogArticle';
import { getBlogBySlug, buildBlogMetadata } from '../../lib/blogs';

const SLUG = "sim-binding-india-january-2027-whatsapp-users";
const post = getBlogBySlug(SLUG);

export const metadata = post ? buildBlogMetadata(post) : {};

export default function SimBindingIndiaJan2027Article() {
  if (!post) {
    notFound();
  }

  return <BlogArticle post={post} />;
}
