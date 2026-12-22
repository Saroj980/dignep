import { blogs } from "@/data/blogs";
import BlogDetailClient from "./BlogDetailClient";

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export default function BlogDetailPage() {
  return <BlogDetailClient />;
}
