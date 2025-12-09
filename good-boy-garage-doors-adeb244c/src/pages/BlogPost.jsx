import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";

export default function BlogPost() {
  const urlParams = new URLSearchParams(window.location.search);
  const slug = urlParams.get("slug");

  const { data: post, isLoading } = useQuery({
    queryKey: ["blogPost", slug],
    queryFn: async () => {
      const posts = await base44.entities.BlogPost.filter({ slug, status: "published" });
      return posts[0];
    },
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading post...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Post Not Found</h1>
          <Link to={createPageUrl("Blog")}>
            <Button className="bg-[#00BFFF]">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Section with Featured Image */}
      {post.featured_image && (
        <section
          className="relative h-96 bg-cover bg-center"
          style={{ backgroundImage: `url(${post.featured_image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        </section>
      )}

      {/* Article Content */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to={createPageUrl("Blog")}>
              <Button variant="ghost" className="mb-6 text-[#00BFFF] hover:text-[#0099CC]">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Button>
            </Link>

            <Badge className="bg-[#00BFFF] text-white mb-4">{post.category}</Badge>

            <h1 className="text-4xl sm:text-5xl font-bold text-[#001F3F] mb-6">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-gray-600 mb-8 pb-8 border-b">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                {post.publish_date && format(new Date(post.publish_date), "MMMM d, yyyy")}
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                {post.author}
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#001F3F] to-[#00BFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold">
              Need Garage Door Service?
            </h2>
            <p className="text-xl">
              Contact Good Boy Garage Doors for expert service throughout the Twin Cities!
            </p>
            <Link to={createPageUrl("Contact")}>
              <Button className="bg-[#FFD700] hover:bg-[#FFC700] text-[#001F3F] font-bold py-6 px-8 text-lg">
                Get Free Quote
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}