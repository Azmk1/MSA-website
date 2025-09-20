import { posts } from '../../lib/data';
import PostCard from '../../components/PostCard';

export default function PostsPage() {
  return (
    <section className="max-w-3xl mx-auto p-8 mt-8 bg-white/10 rounded-2xl shadow-lg backdrop-blur-md animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-bold text-gradient bg-gradient-to-r from-[#2C2850] to-[#635CB6] bg-clip-text text-transparent mb-6">Latest Posts</h1>
      <div>
        {posts.length === 0 ? (
          <div className="text-gray-200 text-center">No posts yet. Stay tuned!</div>
        ) : (
          posts.map(post => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </section>
  );
}
