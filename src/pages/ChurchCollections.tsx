import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, BookOpen, Plus, Search, Trash2, X } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import CelestialBackground from "@/components/CelestialBackground";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useHymns } from "@/hooks/useHymns";

type Membership = { church_id: string; role: string; churches: { name: string } | { name: string }[] | null };
type Collection = { id: string; name: string; description: string; created_at: string };
type CollectionHymn = { id: string; hymn_number: number; position: number };

const ChurchCollections = () => {
  const navigate = useNavigate();
  const { hymns, loading: hymnsLoading } = useHymns();
  const [churchId, setChurchId] = useState("");
  const [churchName, setChurchName] = useState("");
  const [role, setRole] = useState("");
  const [collections, setCollections] = useState<Collection[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [items, setItems] = useState<CollectionHymn[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadCollections = useCallback(async (targetChurchId: string) => {
    const { data, error: queryError } = await supabase
      .from("church_collections")
      .select("id, name, description, created_at")
      .eq("church_id", targetChurchId)
      .order("created_at", { ascending: false });
    if (queryError) throw queryError;
    const rows = (data ?? []) as Collection[];
    setCollections(rows);
    setSelectedId((current) => rows.some((row) => row.id === current) ? current : rows[0]?.id ?? "");
  }, []);

  const loadItems = useCallback(async (collectionId: string) => {
    if (!collectionId) { setItems([]); return; }
    const { data, error: queryError } = await supabase
      .from("church_collection_hymns")
      .select("id, hymn_number, position")
      .eq("collection_id", collectionId)
      .order("position", { ascending: true });
    if (queryError) throw queryError;
    setItems((data ?? []) as CollectionHymn[]);
  }, []);

  useEffect(() => {
    let active = true;
    const initialise = async () => {
      try {
        const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        if (!sessionData.session) { navigate("/church/login", { replace: true }); return; }
        const { data, error: membershipError } = await supabase
          .from("church_memberships")
          .select("church_id, role, churches(name)")
          .eq("user_id", sessionData.session.user.id)
          .limit(1)
          .maybeSingle();
        if (membershipError) throw membershipError;
        if (!data) throw new Error("No church workspace is linked to this account.");
        if (!active) return;
        const membership = data as Membership;
        const church = Array.isArray(membership.churches) ? membership.churches[0] : membership.churches;
        setChurchId(membership.church_id);
        setChurchName(church?.name ?? "Your church");
        setRole(membership.role);
        await loadCollections(membership.church_id);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Unable to load church collections.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void initialise();
    return () => { active = false; };
  }, [navigate, loadCollections]);

  useEffect(() => {
    void loadItems(selectedId).catch((err) => setError(err instanceof Error ? err.message : "Unable to load hymns."));
  }, [selectedId, loadItems]);

  const selected = collections.find((collection) => collection.id === selectedId);
  const selectedNumbers = new Set(items.map((item) => item.hymn_number));
  const filteredHymns = useMemo(() => {
    const term = search.trim().toLowerCase();
    return hymns.filter((hymn) => !term || String(hymn.number).includes(term) || hymn.title.toLowerCase().includes(term)).slice(0, 12);
  }, [hymns, search]);

  const createCollection = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!churchId || !name.trim()) return;
    setSaving(true); setError("");
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) throw new Error("Please sign in again.");
      const { data, error: insertError } = await supabase
        .from("church_collections")
        .insert({ church_id: churchId, name: name.trim(), description: description.trim(), created_by: userData.user.id })
        .select("id, name, description, created_at")
        .single();
      if (insertError) throw insertError;
      const created = data as Collection;
      setCollections((current) => [created, ...current]);
      setSelectedId(created.id);
      setName(""); setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create collection.");
    } finally { setSaving(false); }
  };

  const addHymn = async (hymnNumber: number) => {
    if (!selectedId || selectedNumbers.has(hymnNumber)) return;
    setError("");
    const nextPosition = items.length ? Math.max(...items.map((item) => item.position)) + 1 : 0;
    const { data, error: insertError } = await supabase
      .from("church_collection_hymns")
      .insert({ collection_id: selectedId, hymn_number: hymnNumber, position: nextPosition })
      .select("id, hymn_number, position")
      .single();
    if (insertError) { setError(insertError.message); return; }
    setItems((current) => [...current, data as CollectionHymn]);
  };

  const removeHymn = async (item: CollectionHymn) => {
    const { error: deleteError } = await supabase.from("church_collection_hymns").delete().eq("id", item.id);
    if (deleteError) { setError(deleteError.message); return; }
    setItems((current) => current.filter((entry) => entry.id !== item.id));
  };

  const deleteCollection = async () => {
    if (!selected || !window.confirm(`Delete "${selected.name}" and its hymn list?`)) return;
    const { error: deleteError } = await supabase.from("church_collections").delete().eq("id", selected.id);
    if (deleteError) { setError(deleteError.message); return; }
    const remaining = collections.filter((collection) => collection.id !== selected.id);
    setCollections(remaining);
    setSelectedId(remaining[0]?.id ?? "");
    setItems([]);
  };

  return (
    <>
      <CelestialBackground />
      <AppHeader />
      <main className="container relative z-10 min-h-[75dvh] px-4 py-8 pb-24 animate-fade-in">
        <div className="mx-auto max-w-5xl">
          <Link to="/church" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Church workspace</Link>
          <header className="mt-4 rounded-3xl border border-[#c9b77e]/35 bg-[#183629] p-6 text-[#f8f3e6] shadow-elevated sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e8d59e]">Church Edition · Collections</p>
            <h1 className="mt-2 font-display text-3xl font-semibold">Hymn collections</h1>
            <p className="mt-2 text-sm text-[#e3e8df]/80">{churchName} · Your role: <span className="capitalize text-[#e8d59e]">{role}</span></p>
          </header>

          {error && <p role="alert" className="mt-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
          {loading ? (
            <div className="mt-6 rounded-2xl border border-border bg-card/70 p-8 text-center text-muted-foreground">Loading your collections…</div>
          ) : (
            <div className="mt-6 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <section className="space-y-5">
                <form onSubmit={createCollection} className="rounded-2xl border border-border bg-card/80 p-5">
                  <h2 className="font-display text-xl font-semibold text-foreground">Create a collection</h2>
                  <label className="mt-4 block text-sm font-medium text-foreground">Collection name</label>
                  <Input required maxLength={120} value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Sunday service" className="mt-2 bg-background" />
                  <label className="mt-3 block text-sm font-medium text-foreground">Description <span className="font-normal text-muted-foreground">(optional)</span></label>
                  <Input maxLength={500} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="A short note about this collection" className="mt-2 bg-background" />
                  <Button type="submit" disabled={saving || !name.trim()} className="mt-4 w-full rounded-full"><Plus className="h-4 w-4" /> {saving ? "Creating…" : "Create collection"}</Button>
                </form>

                <section className="rounded-2xl border border-border bg-card/80 p-5">
                  <div className="flex items-center justify-between gap-3"><h2 className="font-display text-xl font-semibold text-foreground">Your collections</h2><span className="text-xs text-muted-foreground">{collections.length} total</span></div>
                  {collections.length === 0 ? <p className="mt-4 rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">No collections yet. Create your first one above.</p> : (
                    <ul className="mt-4 space-y-2">
                      {collections.map((collection) => (
                        <li key={collection.id}>
                          <button type="button" onClick={() => setSelectedId(collection.id)} className={`w-full rounded-xl border p-3 text-left transition ${selectedId === collection.id ? "border-[#bda76c] bg-[#eae2cc] text-[#263b30]" : "border-border bg-background/70 text-foreground hover:border-[#bda76c]"}`}>
                            <span className="block text-sm font-semibold">{collection.name}</span>
                            <span className="mt-1 block text-xs opacity-70">{collection.description || "No description"}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </section>

              <section className="rounded-2xl border border-border bg-card/80 p-5 sm:p-6">
                {selected ? (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div><p className="text-xs font-semibold uppercase tracking-wider text-brand">Selected collection</p><h2 className="mt-1 font-display text-2xl font-semibold text-foreground">{selected.name}</h2><p className="mt-1 text-sm text-muted-foreground">{selected.description || "Build the hymn order for this collection."}</p></div>
                      {role === "owner" || role === "admin" ? <Button type="button" variant="ghost" size="icon" onClick={() => void deleteCollection()} aria-label="Delete collection"><Trash2 className="h-4 w-4 text-destructive" /></Button> : null}
                    </div>
                    <div className="mt-5 flex items-center gap-2"><BookOpen className="h-4 w-4 text-brand" /><h3 className="text-sm font-semibold text-foreground">Hymns in this collection ({items.length})</h3></div>
                    {items.length === 0 ? <p className="mt-3 rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted-foreground">No hymns added yet. Find hymns below.</p> : (
                      <ol className="mt-3 space-y-2">
                        {items.map((item, index) => {
                          const hymn = hymns.find((entry) => entry.number === item.hymn_number);
                          return <li key={item.id} className="flex items-center gap-3 rounded-xl border border-border bg-background/70 p-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#234536] text-sm font-semibold text-[#f3e6bd]">{item.hymn_number}</span><span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{hymn?.title ?? "Hymn"}</span><Button type="button" size="icon" variant="ghost" onClick={() => void removeHymn(item)} aria-label={`Remove hymn ${item.hymn_number}`}><X className="h-4 w-4" /></Button></li>;
                        })}
                      </ol>
                    )}
                    <div className="mt-6 border-t border-border pt-5">
                      <h3 className="text-sm font-semibold text-foreground">Add from the hymnal</h3>
                      <div className="relative mt-3"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by hymn number or title…" className="bg-background pl-9" /></div>
                      <ul className="mt-3 space-y-2">
                        {filteredHymns.map((hymn) => <li key={hymn.number} className="flex items-center gap-3 rounded-xl border border-border/70 bg-background/60 p-2.5"><span className="w-8 shrink-0 text-center text-xs font-semibold text-brand">{hymn.number}</span><span className="min-w-0 flex-1 truncate text-sm text-foreground">{hymn.title}</span><Button type="button" size="sm" variant={selectedNumbers.has(hymn.number) ? "secondary" : "default"} disabled={selectedNumbers.has(hymn.number) || hymnsLoading} onClick={() => void addHymn(hymn.number)} className="rounded-full">{selectedNumbers.has(hymn.number) ? "Added" : "Add"}</Button></li>)}
                      </ul>
                    </div>
                  </>
                ) : (
                  <div className="flex min-h-64 flex-col items-center justify-center text-center"><BookOpen className="h-10 w-10 text-brand" /><h2 className="mt-4 font-display text-xl font-semibold text-foreground">Choose a collection</h2><p className="mt-2 max-w-xs text-sm text-muted-foreground">Create a collection or select one from the list to start organising hymns.</p></div>
                )}
              </section>
            </div>
          )}
          <p className="mt-8 text-center text-xs text-muted-foreground">Your collections are private to members of {churchName}.</p>
        </div>
      </main>
    </>
  );
};

export default ChurchCollections;
