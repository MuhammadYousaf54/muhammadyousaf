import { useEffect, useMemo, useState } from "react";
import { Link } from "@router";
import { ArrowLeft, Bookmark, Calendar, Heart } from "lucide-react";
import { formatDisplayDate, getBookmarkedPostIds, getLikedPostIds, getStoredPosts } from "./blogStorage";
import Badge from "../ui/Badge";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";

export default function FavoriteBlogs() {
  const [mode, setMode] = useState("all");
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const likedIds = useMemo(() => getLikedPostIds(), []);
  const bookmarkedIds = useMemo(() => getBookmarkedPostIds(), []);
  const totalUniqueFavorites = useMemo(() => new Set([...likedIds, ...bookmarkedIds]).size, [likedIds, bookmarkedIds]);

  useEffect(() => {
    let mounted = true;
    const loadPosts = async () => {
      try {
        setIsLoading(true);
        const data = await getStoredPosts({ published: true });
        if (mounted) setPosts(data);
      } catch {
        if (mounted) setPosts([]);
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    loadPosts();
    return () => { mounted = false; };
  }, []);

  const favoritePosts = useMemo(() => posts.filter((post) => {
    const liked = likedIds.includes(post._id);
    const bookmarked = bookmarkedIds.includes(post._id);
    if (mode === "liked") return liked;
    if (mode === "bookmarked") return bookmarked;
    return liked || bookmarked;
  }), [bookmarkedIds, likedIds, mode, posts]);
  const filters = [["all", `All (${totalUniqueFavorites})`], ["liked", `Liked (${likedIds.length})`], ["bookmarked", `Bookmarked (${bookmarkedIds.length})`]];

  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section className="pt-12 sm:pt-16">
        <Link to="/blog" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-mint hover:text-brand"><ArrowLeft size={16} aria-hidden="true" /> Back to Blog</Link>
        <Badge className="mb-4">Saved reading</Badge>
        <h1 className="text-3xl font-semibold text-text sm:text-4xl">Favorite blogs</h1>
        <p className="mt-3 text-sm text-muted sm:text-base">Your liked and bookmarked blog posts are listed here.</p>
        <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter favorite posts">
          {filters.map(([value, label]) => <button key={value} type="button" aria-pressed={mode === value} onClick={() => setMode(value)} className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${mode === value ? "border-brand/40 bg-brand/10 text-mint" : "border-white/10 text-muted hover:border-white/20 hover:text-text"}`}>{label}</button>)}
        </div>
        <div className="mt-8">
          {isLoading ? <GlassCard className="p-8 text-center text-muted">Loading favorite blogs...</GlassCard> : favoritePosts.length === 0 ? <GlassCard className="p-8 text-center text-muted">No favorite blogs yet. Like or bookmark posts from the blog page.</GlassCard> : <div className="grid gap-4 md:grid-cols-2">
            {favoritePosts.map((post, index) => <Reveal3D key={post._id} index={index}><GlassCard className="h-full p-5 sm:p-6">
              <Badge className="mb-4">{post.category}</Badge>
              <h2 className="text-xl font-semibold text-text">{post.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{post.excerpt}</p>
              <div className="my-5 flex flex-wrap gap-4 border-t border-white/10 pt-4 text-xs text-muted"><span className="inline-flex items-center gap-1.5"><Calendar size={13} />{formatDisplayDate(post.date)}</span><span className="inline-flex items-center gap-1.5"><Heart size={13} />{post.likes || 0}</span><span className="inline-flex items-center gap-1.5"><Bookmark size={13} />{bookmarkedIds.includes(post._id) ? "Bookmarked" : "Not bookmarked"}</span></div>
              <Link to={`/blog/${post._id}`} className="inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-bg transition hover:bg-mint">Open blog</Link>
            </GlassCard></Reveal3D>)}
          </div>}
        </div>
      </Section>
    </main>
  );
}
