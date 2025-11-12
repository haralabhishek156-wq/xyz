import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { toast } from "sonner";
import { Id } from "../../convex/_generated/dataModel";

interface MyPostsProps {
  onPostClick: (slug: string) => void;
  onBack: () => void;
}

export function MyPosts({ onPostClick, onBack }: MyPostsProps) {
  const myPosts = useQuery(api.posts.getMyPosts);
  const deletePost = useMutation(api.posts.remove);

  const handleDeletePost = async (postId: Id<"posts">) => {
    if (!confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await deletePost({ id: postId });
      toast.success("Post deleted successfully");
    } catch (error) {
      toast.error("Failed to delete post");
    }
  };

  if (myPosts === undefined) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onBack}
        className="text-blue-600 hover:text-blue-700 font-medium mb-6 flex items-center"
      >
        ← Back
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">My Posts</h1>
        <p className="text-gray-600">Manage your blog posts</p>
      </div>

      {myPosts.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">No posts yet</h2>
          <p className="text-gray-600">Start writing your first blog post!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {myPosts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{new Date(post._creationTime).toLocaleDateString()}</span>
                    <span className="mx-2">•</span>
                    <span>{post.readTime} min read</span>
                    <span className="mx-2">•</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      post.published 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {post.published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  
                  <h2 
                    className="text-xl font-bold text-gray-900 mb-2 cursor-pointer hover:text-blue-600"
                    onClick={() => onPostClick(post.slug)}
                  >
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="ml-4 flex flex-col gap-2">
                  <button
                    onClick={() => onPostClick(post.slug)}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleDeletePost(post._id)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
