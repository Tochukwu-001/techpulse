"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Colors } from "@/components/Colors";
import { IoMdArrowBack } from "react-icons/io";
import { FiClock, FiHeart, FiShare2, FiCheck } from "react-icons/fi";

interface PostDetail {
  id: string;
  author: string;
  image: string;
  timestamp: string;
  category: string;
  title: string;
  body: string;
  likes: number;
}

export default function FeedPostPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [post, setPost] = useState<PostDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!id) return;

    const fetchPost = async () => {
      setIsLoading(true);
      try {
        const docRef = doc(db, "news", id);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
          setNotFoundState(true);
          setPost(null);
          return;
        }

        const data = docSnap.data();
        setPost({
          id: docSnap.id,
          author: data.author ?? "Anonymous",
          image: data.image || "/logo.png",
          timestamp: data.timestamp ?? "Recently",
          category: data.category ?? "General",
          title: data.title ?? "Untitled Post",
          body: data.body ?? "",
          likes: typeof data.likes === "number" ? data.likes : 0,
        });
        setNotFoundState(false);
      } catch (error) {
        console.error("Error fetching post:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleLike = async () => {
    if (!post) return;
    const delta = liked ? -1 : 1;

    setLiked((prev) => !prev);
    setPost((prev) =>
      prev ? { ...prev, likes: Math.max(0, prev.likes + delta) } : prev
    );

    try {
      await updateDoc(doc(db, "news", post.id), {
        likes: increment(delta),
      });
    } catch (error) {
      console.error("Error updating likes:", error);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Error copying link:", error);
    }
  };

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 flex flex-col justify-between">
      <div>
        {/* Top Banner */}
        <section
          style={{ backgroundColor: Colors.blue }}
          className="text-white py-12"
        >
          <div className="lg:w-3/4 max-w-3xl mx-auto px-4 space-y-6">
            <Link
              href="/feed"
              className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition"
            >
              <IoMdArrowBack /> Back to Feed
            </Link>

            {post && (
              <>
                <span
                  style={{ backgroundColor: Colors.orange }}
                  className="inline-block text-white text-xs font-semibold px-3 py-1 rounded-full"
                >
                  {post.category}
                </span>

                <h1 className="font-bold text-3xl md:text-4xl leading-tight">
                  {post.title}
                </h1>

                <div className="flex items-center gap-3.5 pt-1">
                  <img
                    src={post.image || "/logo.png"}
                    alt={post.author}
                    className="w-11 h-11 rounded-full object-cover border border-white/20 shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-sm">{post.author}</p>
                    <p className="text-xs text-slate-300 flex items-center gap-1">
                      <FiClock /> {post.timestamp}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Post Body & Interactions */}
        <section className="lg:w-3/4 max-w-3xl mx-auto px-4 py-12">
          {isLoading ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center text-slate-500 text-sm">
              Loading post...
            </div>
          ) : notFoundState || !post ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-4">
              <h2
                style={{ color: Colors.blue }}
                className="font-bold text-2xl"
              >
                Post not found
              </h2>
              <p className="text-slate-600 font-light text-sm">
                This story may have been removed or the link is invalid.
              </p>
              <Link
                href="/feed"
                style={{ backgroundColor: Colors.orange }}
                className="inline-flex items-center gap-2 text-white text-sm font-medium rounded-full px-6 py-2.5 hover:opacity-90 transition"
              >
                Back to Feed
              </Link>
            </div>
          ) : (
            <article className="bg-white border border-slate-200 rounded-3xl p-6 md:p-10 shadow-xs space-y-8">
              <p className="text-slate-700 font-light text-base md:text-lg leading-relaxed whitespace-pre-line">
                {post.body}
              </p>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={handleLike}
                    style={liked ? { color: Colors.orange } : undefined}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition cursor-pointer"
                  >
                    <FiHeart className={liked ? "fill-current" : ""} />
                    <span>{post.likes}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <FiCheck className="text-emerald-600" />
                        <span className="text-emerald-600">Link copied</span>
                      </>
                    ) : (
                      <>
                        <FiShare2 />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>

                <Link
                  href="/feed"
                  style={{ color: Colors.orange }}
                  className="text-sm font-semibold hover:underline"
                >
                  More stories
                </Link>
              </div>
            </article>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer
        style={{ backgroundColor: Colors.blue }}
        className="text-white py-12"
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