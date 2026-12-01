import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, Clock, User, Heart, Eye, MessageCircle, Bookmark } from "lucide-react";
import { Link, useNavigate, useParams } from "@router";
import { addPostComment, formatDisplayDate, getBookmarkedPostIds, getCommentAuthorName, getLikedPostIds, getPostByIdOrSlug, isPostBookmarked, isPostLiked, likePost, markPostLiked, toggleBookmarkPost } from "./blogStorage";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";

const inputClass = "w-full rounded-xl border border-white/10 bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:border-brand/50 focus:outline-none focus:ring-2 focus:ring-brand/20";

export default function BlogDetail() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const [likedIds, setLikedIds] = useState(() => getLikedPostIds());
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedPostIds());

  useEffect(() => {
    let mounted = true;
    const loadPost = async () => {
      try {
        setIsLoading(true);
        const loaded = await getPostByIdOrSlug(postId);
        if (mounted) setPost(loaded);
      } catch {
        if (mounted) setPost(null);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    if (postId) loadPost();
    return () => { mounted = false; };
  }, [postId]);

  const onLike = async () => {
    if (!post) return;
    try {
      const updated = await likePost(post._id);
      setPost(updated);
      setLikedIds(markPostLiked(post._id));
    } catch (err) { console.error("Like failed:", err); }
  };
  const onBookmark = () => { if (post) setBookmarkedIds(toggleBookmarkPost(post._id)); };
  const onCommentSubmit = async (event) => {
    event.preventDefault();
    const cleanedComment = commentText.trim();
    if (!post || !cleanedComment) return;
    try {
      const updated = await addPostComment(post._id, { author: getCommentAuthorName(), content: cleanedComment });
      setPost(updated);
      setCommentText("");
    } catch (err) { console.error("Comment failed:", err); }
  };

  if (isLoading) return <main className="relative z-10 flex min-h-[60vh] items-center justify-center px-4 text-muted">Loading blog post...</main>;
  if (!post) return <main className="relative z-10 flex min-h-[60vh] items-center justify-center px-4"><div className="text-center"><p className="text-xl font-semibold text-text">Blog post not found.</p><Button onClick={() => navigate("/blog")} className="mt-5">Back to Blog</Button></div></main>;

  return (
    <main className="relative z-10 min-h-screen bg-transparent px-4 py-10 text-text sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link to="/blog" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-mint hover:text-brand"><ArrowLeft size={16} aria-hidden="true" /> Back to Blog</Link>
        <article>
          <GlassCard className="overflow-hidden">
            <div className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,151,.1),transparent_65%)] p-6 sm:p-10">
              <Badge>{post.category}</Badge>
              <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">{post.title}</h1>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted"><span className="inline-flex items-center gap-2"><Calendar size={14} />{formatDisplayDate(post.date)}</span><span className="inline-flex items-center gap-2"><Clock size={14} />{post.readTime}</span><span className="inline-flex items-center gap-2"><User size={14} />{post.author}</span></div>
            </div>
            <div className="p-6 sm:p-10">
              <p className="mb-8 border-l-2 border-brand/50 pl-4 text-base leading-7 text-text/80 sm:text-lg">{post.excerpt}</p>
              <div className="whitespace-pre-line text-sm leading-8 text-muted sm:text-base">{post.content}</div>
              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap items-center gap-4 text-xs text-muted"><span className="inline-flex items-center gap-1.5"><Eye size={14} />{(post.views || 0).toLocaleString()}</span><span className="inline-flex items-center gap-1.5"><Heart size={14} />{post.likes || 0}</span><span className="inline-flex items-center gap-1.5"><MessageCircle size={14} />{post.commentsList?.length || post.comments || 0}</span></div>
                <div className="flex w-full flex-wrap gap-2 sm:w-auto">
                  <button type="button" onClick={onLike} aria-pressed={likedIds.includes(post._id)} className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition sm:flex-none ${isPostLiked(post._id) ? "border-brand/40 bg-brand/10 text-mint" : "border-white/10 text-text hover:border-brand/30"}`}><Heart size={15} className="mr-2 inline" />{likedIds.includes(post._id) ? "Liked" : "Like article"}</button>
                  <button type="button" onClick={onBookmark} aria-pressed={bookmarkedIds.includes(post._id)} className={`flex-1 rounded-lg border px-4 py-2 text-sm font-medium transition sm:flex-none ${isPostBookmarked(post._id) ? "border-brand/40 bg-brand/10 text-mint" : "border-white/10 text-text hover:border-brand/30"}`}><Bookmark size={15} className="mr-2 inline" />{bookmarkedIds.includes(post._id) ? "Bookmarked" : "Bookmark"}</button>
                </div>
              </div>
              <div className="mt-10 border-t border-white/10 pt-7">
                <h2 className="text-2xl font-semibold text-text">Comments</h2>
                <form onSubmit={onCommentSubmit} className="mb-6 mt-4"><label htmlFor="blog-comment" className="sr-only">Write your comment</label><textarea id="blog-comment" value={commentText} onChange={(event) => setCommentText(event.target.value)} rows={3} placeholder="Write your comment..." className={inputClass} /><Button type="submit" className="mt-3">Post comment</Button></form>
                {(post.commentsList || []).length === 0 ? <p className="text-sm text-muted">No comments yet. Be the first to comment.</p> : <div className="space-y-3">{post.commentsList.map((comment) => <GlassCard key={comment._id || comment.id} className="p-4"><div className="mb-2 flex items-center justify-between gap-3"><p className="font-medium text-text">{comment.author}</p><time className="text-xs text-muted">{formatDisplayDate(comment.createdAt)}</time></div><p className="whitespace-pre-line text-sm leading-6 text-muted">{comment.content}</p></GlassCard>)}</div>}
              </div>
            </div>
          </GlassCard>
        </article>
      </div>
    </main>
  );
}
