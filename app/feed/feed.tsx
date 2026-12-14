"use client";

import { useEffect, useState } from "react";
import { Colors } from "@/components/Colors";
import Link from "next/link";
import { IoMdArrowRoundForward, IoMdArrowBack } from "react-icons/io";
import {
  FiSearch,
  FiHeart,
  FiMessageSquare,
  FiBookmark,
  FiShare2,
  FiClock,
  FiTrendingUp,
  FiPlus,
} from "react-icons/fi";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase";

interface FeedPost {
  id: string;
  author: string;
  image: string;
  timestamp: string;
  category: string;
  title: string;
  body: string;
  likes: number;
  comments: number;
  liked?: boolean;
  bookmarked?: boolean;
}

const categories = [
  "All",
  "Artificial Intelligence",
  "Smartphones & Hardware",
  "Startups & Innovation",
  "Gaming & Web3",
];

const trendingTopics = [
  { tag: "#EdgeAI", posts: "1.4K posts" },
  { tag: "#SolidStateBatteries", posts: "890 posts" },
  { tag: "#AfricanFintech", posts: "740 posts" },
  { tag: "#NextJS16", posts: "620 posts" },
];

export default function FeedPage() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleFetch = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "news"));
        const postArr: FeedPost[] = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            author: data.author ?? "Anonymous",
            image: data.image ?? "/logo.png",
            timestamp: data.timestamp ?? "Recently",
            category: data.category ?? "General",
            title: data.title ?? "",
            body: data.body ?? "",
            likes: typeof data.likes === "number" ? data.likes : 0,
            comments: typeof data.comments === "number" ? data.comments : 0,
            liked: false,
            bookmarked: false,
          };
        });

        setPosts(postArr);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setIsLoading(false);
      }
    };

    handleFetch();
  }, []);

  const handleToggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const handleToggleBookmark = (id: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, bookmarked: !post.bookmarked } : post
      )
    );
  };

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.body.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 flex flex-col justify-between">
      <div>
        {/* Top Header Banner */}
        <section
          style={{ backgroundColor: Colors.blue }}
          className="text-white py-12"
        >
          <div className="lg:w-3/4 mx-auto max-lg:px-4 space-y-5">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
              >
                <IoMdArrowBack /> Back to Home
              </Link>
              <Link
                href="/post"
                style={{ backgroundColor: Colors.orange }}
                className="text-white text-sm font-medium rounded-full px-5 py-2 inline-flex items-center gap-1.5 hover:opacity-90 transition"
              >
                <FiPlus /> New Post
              </Link>
            </div>

            <div className="space-y-2">
              <p
                style={{ color: Colors.orange }}
                className="font-semibold uppercase tracking-wider text-xs"
              >
                Live Stream
              </p>
              <h1 className="font-bold text-3xl md:text-5xl">
                Techpulse{" "}
                <span style={{ color: Colors.orange }} className="italic">
                  Feed
                </span>
              </h1>
              <p className="text-slate-300 font-light text-base md:text-lg max-w-2xl">
                Real-time dispatches, engineering breakdowns, and founder
                insights from across the global tech ecosystem.
              </p>
            </div>
          </div>
        </section>

        {/* Sticky Filter & Search Bar */}
        <section className="py-5 bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="lg:w-3/4 mx-auto max-lg:px-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    style={
                      isActive
                        ? {
                            backgroundColor: Colors.orange,
                            borderColor: Colors.orange,
                          }
                        : undefined
                    }
                    className={`px-4 py-1.5 rounded-full text-xs font-medium border transition shrink-0 cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts or authors..."
                className="w-full bg-slate-50 border border-slate-300 rounded-full pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-500"
              />
            </div>
          </div>
        </section>

        {/* Main Feed Grid */}
        <section className="py-10">
          <div className="lg:w-3/4 mx-auto max-lg:px-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Posts Column (2/3 width on desktop) */}
            <div className="lg:col-span-2 space-y-6">
              {isLoading ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-slate-500 text-sm">
                  Loading latest posts...
                </div>
              ) : filteredPosts.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
                  <h2
                    style={{ color: Colors.blue }}
                    className="font-bold text-xl"
                  >
                    No posts found
                  </h2>
                  <p className="text-slate-600 font-light text-sm">
                    Try adjusting your search query or switching topic filters.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory("All");
                      setSearchQuery("");
                    }}
                    style={{ backgroundColor: Colors.orange }}
                    className="text-white text-xs font-medium rounded-full px-5 py-2.5 cursor-pointer"
                  >
                    Reset Feed
                  </button>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white border border-slate-200 rounded-2xl p-6 md:p-7 space-y-5 hover:shadow-md transition"
                  >
                    {/* Author Header: Image, Name & Timestamp */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={post.image || "/logo.png"}
                          alt={post.author}
                          className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <h3
                            style={{ color: Colors.blue }}
                            className="font-bold text-base leading-tight"
                          >
                            {post.author}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                            <span className="flex items-center gap-1">
                              <FiClock /> {post.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span
                        style={{
                          backgroundColor: `${Colors.blue}10`,
                          color: Colors.blue,
                        }}
                        className="hidden sm:inline-block text-xs font-semibold px-3 py-1 rounded-full shrink-0"
                      >
                        {post.category}
                      </span>
                    </div>

                    {/* Post Title & Body */}
                    <div className="space-y-2.5">
                      <Link href="/">
                        <h2
                          style={{ color: Colors.blue }}
                          className="font-bold text-xl md:text-2xl leading-snug hover:underline"
                        >
                          {post.title}
                        </h2>
                      </Link>
                      <p className="text-slate-600 font-light text-base leading-relaxed">
                        {post.body}
                      </p>
                    </div>

                    {/* Engagement & Action Footer */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-5 text-sm text-slate-500">
                        <button
                          onClick={() => handleToggleLike(post.id)}
                          style={
                            post.liked ? { color: Colors.orange } : undefined
                          }
                          className="inline-flex items-center gap-1.5 hover:text-slate-900 transition cursor-pointer"
                        >
                          <FiHeart
                            className={post.liked ? "fill-current" : ""}
                          />
                          <span>{post.likes}</span>
                        </button>

                        <Link
                          href="/"
                          className="inline-flex items-center gap-1.5 hover:text-slate-900 transition"
                        >
                          <FiMessageSquare />
                          <span>{post.comments}</span>
                        </Link>

                        <button
                          onClick={() => handleToggleBookmark(post.id)}
                          aria-label="Bookmark post"
                          style={
                            post.bookmarked
                              ? { color: Colors.orange }
                              : undefined
                          }
                          className="inline-flex items-center gap-1.5 hover:text-slate-900 transition cursor-pointer"
                        >
                          <FiBookmark
                            className={post.bookmarked ? "fill-current" : ""}
                          />
                        </button>

                        <button
                          type="button"
                          aria-label="Share post"
                          className="inline-flex items-center gap-1.5 hover:text-slate-900 transition cursor-pointer"
                        >
                          <FiShare2 />
                        </button>
                      </div>

                      <Link
                        href="/"
                        style={{ color: Colors.orange }}
                        className="text-xs sm:text-sm font-semibold inline-flex items-center gap-1 hover:gap-1.5 transition-all"
                      >
                        Read Full Post <IoMdArrowRoundForward />
                      </Link>
                    </div>
                  </article>
                ))
              )}
            </div>

            {/* Right Sidebar (1/3 width on desktop) */}
            <aside className="space-y-6">
              {/* Trending Tags Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <FiTrendingUp style={{ color: Colors.orange }} />
                  <h3
                    style={{ color: Colors.blue }}
                    className="font-bold text-lg"
                  >
                    Trending Pulse
                  </h3>
                </div>
                <div className="divide-y divide-slate-100">
                  {trendingTopics.map((topic) => (
                    <button
                      key={topic.tag}
                      onClick={() => setSearchQuery(topic.tag.replace("#", ""))}
                      className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between text-left hover:opacity-80 transition cursor-pointer"
                    >
                      <span
                        style={{ color: Colors.blue }}
                        className="font-semibold text-sm"
                      >
                        {topic.tag}
                      </span>
                      <span className="text-xs text-slate-400">
                        {topic.posts}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Daily Briefing Promo Card */}
              <div
                style={{ backgroundColor: Colors.blue }}
                className="text-white rounded-2xl p-6 space-y-4"
              >
                <p
                  style={{ color: Colors.orange }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Stay Curious
                </p>
                <h3 className="font-bold text-xl leading-snug">
                  Want the top 5 stories in your inbox every morning?
                </h3>
                <p className="text-slate-300 font-light text-sm">
                  Curated by our editors across Lagos, San Francisco, and
                  London.
                </p>
                <Link
                  href="/auth"
                  style={{ backgroundColor: Colors.orange }}
                  className="w-full text-white text-sm font-medium rounded-full px-5 py-3 flex items-center justify-center gap-1.5 hover:opacity-90 transition"
                >
                  Join Techpulse <IoMdArrowRoundForward />
                </Link>
              </div>
            </aside>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer
        style={{ backgroundColor: Colors.blue }}
        className="text-white py-12 mt-8"
      >
        <div className="lg:w-3/4 mx-auto max-lg:px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <span className="font-bold text-xl tracking-tight">
            Tech<span style={{ color: Colors.orange }}>pulse</span>
          </span>
          <p className="text-slate-300 font-light text-xs">
            © {new Date().getFullYear()} Techpulse. Tech never sleeps, stay
            curious.
          </p>
        </div>
      </footer>
    </main>
  );
}