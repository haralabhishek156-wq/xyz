import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";

interface BlogPostProps {
  slug: string;
  onBack: () => void;
}

export function BlogPost({ slug, onBack }: BlogPostProps) {
  const post = useQuery(api.posts.getBySlug, { slug });
  const comments = useQuery(api.comments.getByPost, post ? { postId: post._id } : "skip");
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const addComment = useMutation(api.comments.create);
  const deleteComment = useMutation(api.comments.remove);

  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !post) return;

    setIsSubmitting(true);
    try {
      await addComment({
        postId: post._id,
        content: newComment.trim(),
      });
      setNewComment("");
      toast.success("Comment added!");
    } catch (error) {
      toast.error("Failed to add comment");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: Id<"comments">) => {
    try {
      await deleteComment({ id: commentId });
      toast.success("Comment deleted");
    } catch (error) {
      toast.error("Failed to delete comment");
    }
  };

  if (post === undefined) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (post === null) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Post not found</h2>
        <button
          onClick={onBack}
          className="text-blue-600 hover:text-blue-700 font-medium"
        >
          ← Back to posts
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="text-blue-600 hover:text-blue-700 font-medium mb-6 flex items-center"
      >
        ← Back to posts
      </button>

      <article className="bg-white rounded-lg shadow-sm border p-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{post.title}</h1>
          
          <div className="flex items-center text-gray-500 mb-6">
            <span>{post.authorName}</span>
            <span className="mx-2">•</span>
            <span>{new Date(post._creationTime).toLocaleDateString()}</span>
            <span className="mx-2">•</span>
            <span>{post.readTime} min read</span>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          {post.content.split('\n').map((paragraph, index) => {
            if (paragraph.startsWith('# ')) {
              return (
                <h1 key={index} className="text-3xl font-bold mt-8 mb-4 text-gray-900">
                  {paragraph.slice(2)}
                </h1>
              );
            }
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={index} className="text-2xl font-bold mt-6 mb-3 text-gray-900">
                  {paragraph.slice(3)}
                </h2>
              );
            }
            if (paragraph.startsWith('### ')) {
              return (
                <h3 key={index} className="text-xl font-bold mt-4 mb-2 text-gray-900">
                  {paragraph.slice(4)}
                </h3>
              );
            }
            if (paragraph.startsWith('```')) {
              return (
                <pre key={index} className="bg-gray-100 p-4 rounded-lg overflow-x-auto my-4">
                  <code className="text-sm">{paragraph.slice(3)}</code>
                </pre>
              );
            }
            if (paragraph.startsWith('- ')) {
              return (
                <li key={index} className="ml-4 mb-1">
                  {paragraph.slice(2)}
                </li>
              );
            }
            if (paragraph.trim() === '') {
              return <br key={index} />;
            }
            return (
              <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                {paragraph}
              </p>
            );
          })}
        </div>
      </article>

      {/* Comments Section */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Comments ({comments?.length || 0})
        </h3>

        {loggedInUser ? (
          <form onSubmit={handleSubmitComment} className="mb-8">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
              required
            />
            <button
              type="submit"
              disabled={isSubmitting || !newComment.trim()}
              className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Posting..." : "Post Comment"}
            </button>
          </form>
        ) : (
          <p className="text-gray-600 mb-8">Sign in to leave a comment.</p>
        )}

        <div className="space-y-6">
          {comments?.map((comment) => (
            <div key={comment._id} className="bg-white p-6 rounded-lg border">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center text-sm text-gray-500">
                  <span className="font-medium">{comment.authorName}</span>
                  <span className="mx-2">•</span>
                  <span>{new Date(comment._creationTime).toLocaleDateString()}</span>
                </div>
                {loggedInUser?._id === comment.authorId && (
                  <button
                    onClick={() => handleDeleteComment(comment._id)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                )}
              </div>
              <p className="text-gray-700">{comment.content}</p>
            </div>
          ))}
        </div>

        {comments?.length === 0 && (
          <p className="text-gray-500 text-center py-8">
            No comments yet. Be the first to comment!
          </p>
        )}
      </div>
    </div>
  );
}
