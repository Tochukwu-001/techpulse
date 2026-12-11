"use client";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Colors } from "@/components/Colors";
import { IoMdArrowRoundForward } from "react-icons/io";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/config/firebase";

const categories = [
  "Artificial Intelligence",
  "Smartphones & Hardware",
  "Startups & Innovation",
  "Gaming & Web3",
] as const;

const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(120, "Title must be 120 characters or fewer"),
  category: z.string().min(1, "Please select a category"),
  body: z.string().trim().min(20, "Post body must be at least 20 characters"),
});

type FormValues = z.infer<typeof postSchema>;

export default function PostClient({session}: any) {
  const [submittedPost, setSubmittedPost] = useState<FormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      body: "",
      category: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setSubmittedPost(data);
    // console.log("Validated post payload:", data);
    const docRef = await addDoc(collection(db, "news"), {
      author: session?.user?.name,
      image: session?.user?.image,
      timestamp: new Date().toLocaleDateString(),
      ...data
    });
    reset();
  };

  return (
    <main className="min-h-dvh bg-slate-50 text-slate-900 py-14">
      <div className="lg:w-3/4 max-w-2xl mx-auto px-4 space-y-8">
        <div className="space-y-2">
          <p
            style={{ color: Colors.orange }}
            className="font-semibold uppercase tracking-wider text-xs"
          >
            Publish to Techpulse
          </p>
          <h1
            style={{ color: Colors.blue }}
            className="font-bold text-3xl md:text-4xl"
          >
            Create a new{" "}
            <span style={{ color: Colors.orange }} className="italic">
              post
            </span>
          </h1>
          <p className="text-slate-600 font-light text-sm">
            Share news, engineering notes, or startup insights with the
            community.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 shadow-xs"
        >
          {/* Post Title */}
          <div className="space-y-1.5">
            <label
              htmlFor="title"
              style={{ color: Colors.blue }}
              className="block text-sm font-semibold"
            >
              Post Title
            </label>
            <input
              id="title"
              type="text"
              placeholder="Your title goes here"
              {...register("title")}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-500 transition"
            />
            {errors.title && (
              <p className="text-xs font-medium text-red-600">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <label
              htmlFor="category"
              style={{ color: Colors.blue }}
              className="block text-sm font-semibold"
            >
              Category
            </label>
            <select
              id="category"
              {...register("category")}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-slate-500 transition"
            >
              <option value="">Select a topic</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-xs font-medium text-red-600">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Post Body */}
          <div className="space-y-1.5">
            <label
              htmlFor="body"
              style={{ color: Colors.blue }}
              className="block text-sm font-semibold"
            >
              Post Body
            </label>
            <textarea
              id="body"
              rows={6}
              placeholder="Write your story, breakdown, or update..."
              {...register("body")}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-500 transition"
            />
            {errors.body && (
              <p className="text-xs font-medium text-red-600">
                {errors.body.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{ backgroundColor: Colors.orange }}
            className="text-white font-medium rounded-full px-8 py-3 inline-flex items-center gap-1.5 text-sm hover:opacity-90 transition disabled:opacity-60 cursor-pointer"
          >
            Publish Post <IoMdArrowRoundForward />
          </button>
        </form>

        {submittedPost && (
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Submitted Preview
            </p>
            <h2 style={{ color: Colors.blue }} className="font-bold text-lg">
              {submittedPost.title}
            </h2>
            <p className="text-xs text-slate-500">{submittedPost.category}</p>
            <p className="text-sm text-slate-600 font-light">
              {submittedPost.body}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
