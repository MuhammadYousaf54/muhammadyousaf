import { useEffect, useMemo, useState } from "react";
import { Search, Calendar, Clock, User, ArrowRight, Bookmark, Eye, MessageCircle, Shield, Heart } from "lucide-react";
import { Link, useNavigate } from "@router";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";
import Reveal3D from "../ui/Reveal3D";
import Section from "../ui/Section";
import { categories, formatDisplayDate, getBookmarkedPostIds, getLikedPostIds, getStoredPosts, isAdminUser, likePost, markPostLiked, normalizeCategory, toggleBookmarkPost, incrementPostView } from "./blogStorage";

export default function Blog() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState(() => getBookmarkedPostIds());
  const [likedIds, setLikedIds] = useState(() => getLikedPostIds());
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const allCategories = useMemo(() => ["All", ...categories], []);
  const admin = isAdminUser();
  const favoriteCount = useMemo(() => new Set([...likedIds, ...bookmarkedIds]).size, [likedIds, bookmarkedIds]);

  useEffect(() => {
    let mounted = true;
    const loadPosts = async () => {
      try {
        setIsLoading(true);
        setError("");
        const nextPosts = await getStoredPosts({ published: true });
        if (mounted) setPosts(nextPosts);
      } catch (err) {
        if (mounted) setError(err.message || "Failed to load blog posts.");
      } finally {
        if (mounted) setIsLoading(false);
      }
    };
    loadPosts();
    return () => { mounted = false; };
  }, []);

  const filteredPosts = useMemo(() => posts.filter((post) => post.published).filter((post) => {
    const categoryMatch = selectedCategory === "all" || normalizeCategory(post.category) === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const searchMatch = !query || post.title.toLowerCase().includes(query) || post.excerpt.toLowerCase().includes(query) || post.content.toLowerCase().includes(query);
    return categoryMatch && searchMatch;
  }).sort((a, b) => new Date(b.date) - new Date(a.date)), [posts, searchQuery, selectedCategory]);
  const featuredPost = filteredPosts.find((post) => post.featured) || filteredPosts[0];

  const toggleBookmark = (postId) => setBookmarkedIds(toggleBookmarkPost(postId));
  const openPost = async (postId) => {
    try {
      const updated = await incrementPostView(postId);
      setPosts((prev) => prev.map((post) => post._id === updated._id ? updated : post));
    } catch (err) {
      console.error("View tracking failed:", err);
    } finally {
      navigate(`/blog/${postId}`);
    }
  };
  const likeArticle = async (postId) => {
    try {
      const updated = await likePost(postId);
      setPosts((prev) => prev.map((post) => post._id === updated._id ? updated : post));
      setLikedIds(markPostLiked(postId));
    } catch (err) {
      console.error("Like failed:", err);
    }
  };

  return (
    <main className="relative z-10 min-h-screen bg-transparent text-text">
      <Section className="pb-8 pt-12 sm:pt-16">
        <div className="text-center">
          <Badge className="mb-4">Notes &amp; ideas</Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-text sm:text-5xl">The latest insights</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted sm:text-base">Explore articles on AI, web development, automation, and digital transformation.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <Link to="/blog/favorites" className="inline-flex items-center gap-2 text-sm font-medium text-mint hover:text-brand"><Heart size={16} aria-hidden="true" /> Favorite Blogs ({favoriteCount})</Link>
            {admin && <Link to="/blog/admin" className="inline-flex items-center gap-2 text-sm font-medium text-mint hover:text-brand"><Shield size={16} aria-hidden="true" /> Open Admin Dashboard</Link>}
          </div>
        </div>
        <div className="mx-auto mt-9 max-w-2xl">
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} aria-hidden="true" /><input id="blog-search" type="search" placeholder="Search articles..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} className="w-full rounded-xl border border-white/10 bg-surface/80 py-3.5 pl-11 pr-4 text-sm text-text placeholder:text-muted focus:border-brand/50 focus:outline-none focus:ring-2 focus:ring-brand/20" /></div>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Filter posts by category">
          {allCategories.map((category) => {
            const value = category === "All" ? "all" : category;
            return <button key={category} type="button" aria-pressed={selectedCategory === value} onClick={() => setSelectedCategory(value)} className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${selectedCategory === value ? "border-brand/40 bg-brand/10 text-mint" : "border-white/10 text-muted hover:border-white/20 hover:text-text"}`}>{category}</button>;
          })}
        </div>
      </Section>

      {featuredPost && <Section className="py-5">
        <GlassCard className="overflow-hidden border-brand/20 bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,151,.13),transparent_60%)] p-6 sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1.3fr_.7fr]">
            <div><Badge className="mb-5">Featured article</Badge><h2 className="text-3xl font-semibold leading-tight text-text sm:text-4xl">{featuredPost.title}</h2><p className="mt-4 text-sm leading-7 text-muted sm:text-base">{featuredPost.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted"><span className="inline-flex items-center gap-2"><Calendar size={14} />{formatDisplayDate(featuredPost.date)}</span><span className="inline-flex items-center gap-2"><Clock size={14} />{featuredPost.readTime}</span><span className="inline-flex items-center gap-2"><User size={14} />{featuredPost.author}</span></div>
              <Button onClick={() => openPost(featuredPost._id)} className="mt-6">Read article <ArrowRight size={16} aria-hidden="true" /></Button>
            </div>
            <div className="hidden items-center justify-center md:flex"><div className="flex h-48 w-48 items-center justify-center rounded-full border border-brand/20 bg-brand/5 p-6 text-center font-mono text-sm uppercase tracking-widest text-mint">{featuredPost.category}</div></div>
          </div>
        </GlassCard>
      </Section>}

      <Section className="pt-8">
        {isLoading ? <GlassCard className="p-8 text-center text-muted">Loading blog posts...</GlassCard> : error ? <GlassCard role="alert" className="p-8 text-center text-red-200">{error}</GlassCard> : filteredPosts.length ? <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post, index) => <Reveal3D key={post._id} index={index}>
            <GlassCard className="flex h-full flex-col overflow-hidden transition-colors hover:border-brand/35">
              <div className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(61,220,151,.1),transparent_65%)] p-5"><Badge>{post.category}</Badge><p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">{post.excerpt}</p></div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold leading-snug text-text">{post.title}</h3><p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-muted">{post.excerpt}</p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-[11px] text-muted"><span className="inline-flex items-center gap-1.5"><Calendar size={13} />{formatDisplayDate(post.date)}</span><span className="inline-flex items-center gap-1.5"><Clock size={13} />{post.readTime}</span><span>{post.author}</span></div>
                <div className="mt-4 flex items-center gap-4 border-t border-white/10 py-3 text-xs text-muted"><span className="inline-flex items-center gap-1.5"><Eye size={14} />{(post.views || 0).toLocaleString()}</span><span className="inline-flex items-center gap-1.5"><Heart size={14} />{post.likes || 0}</span><span className="inline-flex items-center gap-1.5"><MessageCircle size={14} />{post.commentsList?.length || post.comments || 0}</span></div>
                <div className="flex gap-2"><button onClick={() => openPost(post._id)} className="flex-1 rounded-lg bg-brand px-3 py-2.5 text-sm font-semibold text-bg transition hover:bg-mint">Read more</button><button type="button" onClick={() => toggleBookmark(post._id)} aria-pressed={bookmarkedIds.includes(post._id)} aria-label={bookmarkedIds.includes(post._id) ? "Remove bookmark" : "Bookmark post"} className={`rounded-lg border px-3 text-mint ${bookmarkedIds.includes(post._id) ? "border-brand/50 bg-brand/10" : "border-white/10 hover:border-brand/30"}`}><Bookmark size={17} aria-hidden="true" /></button><button type="button" onClick={() => likeArticle(post._id)} aria-pressed={likedIds.includes(post._id)} aria-label={likedIds.includes(post._id) ? "Unlike post" : "Like post"} className={`rounded-lg border px-3 text-mint ${likedIds.includes(post._id) ? "border-brand/50 bg-brand/10" : "border-white/10 hover:border-brand/30"}`}><Heart size={17} aria-hidden="true" /></button></div>
              </div>
            </GlassCard>
          </Reveal3D>)}
        </div> : <GlassCard className="p-8 text-center text-muted">No articles found matching your search.</GlassCard>}
      </Section>
    </main>
  );
}
