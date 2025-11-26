import type { Metadata } from "next"
import ClientBlogPage from "./ClientBlogPage"

export const metadata: Metadata = {
  title: "Blog - B+ Digital Marketing & Web Development",
  description: "Insights, tips, and trends in digital marketing and web development from the B+ team.",
}

export default function BlogPage() {
  return <ClientBlogPage />
}
