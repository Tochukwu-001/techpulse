"use client";

import { useState } from "react";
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

interface FeedPost {
  id: number;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  timestamp: string;
  readTime: string;
  category: string;
  title: string;
  body: string;
  likes: number;
  comments: number;
  liked?: boolean;
  bookmarked?: boolean;
}

const initialPosts: FeedPost[] = [
  {
    id: 1,
    author: {
      name: "Chinedu Okafor",
      role: "AI Systems Editor",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    },
    timestamp: "18 mins ago",
    readTime: "4 min read",
    category: "Artificial Intelligence",
    title: "Why Small, Domain-Specific Models Are Outperforming Giant LLMs in Production",
    body: "Enterprise engineering teams are shifting away from monolithic general-purpose models toward fine-tuned 8B–14B parameter models. Lower inference latency, predictable deployment costs, and strict data residency controls are making compact architectures the default choice for real-world fintech and healthcare pipelines.",
    likes: 142,
    comments: 29,
    liked: false,
    bookmarked: true,
  },
  {
    id: 2,
    author: {
      name: "Amara Nwosu",
      role: "Startups & Venture Correspondent",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=150&q=80",
    },
    timestamp: "2 hours ago",
    readTime: "6 min read",
    category: "Startups & Innovation",
    title: "Inside Lagos and Nairobi's New Wave of B2B Infrastructure Startups",
    body: "Rather than chasing consumer volume, a new generation of founders is quietly building the rails for cross-border treasury, automated tax compliance, and logistics intelligence. Here is how lean teams are reaching profitability before raising Series A capital.",
    likes: 218,
    comments: 44,
    liked: true,
    bookmarked: false,
  },
  {
    id: 3,
    author: {
      name: "Marcus Vance",
      role: "Hardware & Silicon Analyst",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    },
    timestamp: "5 hours ago",
    readTime: "5 min read",
    category: "Smartphones & Hardware",
    title: "Silicon-Carbon Anode Batteries Are Reshaping Foldable Phone Ergonomics",
    body: "For years, foldable smartphones forced buyers to choose between slim profiles and all-day battery life. High-density silicon-carbon cells are finally closing that gap, packing over 5,600mAh into chassis thinner than standard slab flagships.",
    likes: 96,
    comments: 17,
    liked: false,
    bookmarked: false,
  },
  {
    id: 4,
    author: {
      name: "Elena Rostova",
      role: "Spatial Computing Lead",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    },
    timestamp: "Yesterday at 6:15 PM",
    readTime: "7 min read",
    category: "Gaming & Web3",
    title: "Cloud Ray-Tracing Without Dedicated Consoles: Latency Benchmarks Tested",
    body: "Edge data centers paired with predictive frame interpolation have pushed input lag below 22 milliseconds on standard fiber connections. We stress-tested three next-gen streaming engines across multiplayer shooters and open-world RPGs.",
    likes: 175,
    comments: 38,
    liked: false,
    bookmarked: false,
  },
];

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
  const [posts, setPosts] = useState<FeedPost[]>(initialPosts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleToggleLike = (id: number) => {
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

  const handleToggleBookmark = (id: number) => {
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
      post.author.name.toLowerCase().includes(searchQuery.toLowerCase());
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
                href="/"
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
              {filteredPosts.length === 0 ? (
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
                    {/* Author Header: Img, Name, Role & Timestamp */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={post.author.avatar}
                          alt={post.author.name}
                          className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <h3
                            style={{ color: Colors.blue }}
                            className="font-bold text-base leading-tight"
                          >
                            {post.author.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                            <span>{post.author.role}</span>
                            <span>•</span>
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
                      onClick={() =>
                        setSearchQuery(topic.tag.replace("#", ""))
                      }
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
                  href="/signin"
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