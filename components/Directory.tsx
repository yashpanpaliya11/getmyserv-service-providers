"use client";

import { useEffect, useRef, useState } from "react";
import { isProviderList, type Provider } from "@/lib/provider";
import { Icon } from "./Icon";
import { ProviderCard } from "./ProviderCard";

type DirectoryState =
  | { status: "loading" | "error" }
  | { status: "ready"; providers: Provider[] };

export function Directory() {
  const [state, setState] = useState<DirectoryState>({ status: "loading" });
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const search = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.status !== "loading") return;
    const controller = new AbortController();

    async function load() {
      try {
        const response = await fetch("/api/providers", { signal: controller.signal });
        if (!response.ok) throw new Error("Request failed");
        const providers: unknown = await response.json();
        if (!isProviderList(providers)) throw new Error("Unexpected response");
        setState({ status: "ready", providers });
      } catch {
        if (!controller.signal.aborted) setState({ status: "error" });
      }
    }

    load();
    return () => controller.abort();
  }, [state.status]);

  const providers = state.status === "ready" ? state.providers : [];
  const categories = [...new Set(providers.map((p) => p.category))].sort();
  const term = query.trim().toLowerCase();
  const matches = providers.filter((p) =>
    (!category || p.category === category) &&
    [p.name, p.category, p.city].some((field) => field.toLowerCase().includes(term))
  );

  function clearSearch() {
    setQuery("");
    search.current?.focus();
  }

  function reset() {
    setCategory("");
    clearSearch();
  }

  return (
    <div className="directory">
      <div className="filters" role="search" aria-label="Find providers">
        <div className="search-field">
          <Icon name="search" size={24} />
          <input
            ref={search}
            type="search"
            aria-label="Search by name, category, or city"
            placeholder="Search name, category or city"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button className="clear" aria-label="Clear search" onClick={clearSearch}>
              <Icon name="close" />
            </button>
          )}
        </div>
        <div className="category-field">
          <Icon name="categories" size={19} />
          <select
            aria-label="Category"
            disabled={state.status !== "ready"}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((choice) => <option key={choice}>{choice}</option>)}
          </select>
          <Icon name="down" size={18} />
        </div>
        <button className="button reset" onClick={reset}>
          <Icon name="reset" size={19} />
          Reset
        </button>
      </div>

      {state.status === "loading" && (
        <p className="message" role="status">Loading providers…</p>
      )}
      {state.status === "error" && (
        <div className="message" role="alert">
          <Icon name="info" size={36} />
          <h2>Couldn’t load providers</h2>
          <p>Check your connection and try again.</p>
          <button className="button" onClick={() => setState({ status: "loading" })}>
            <Icon name="reset" size={18} />
            Try again
          </button>
        </div>
      )}
      {state.status === "ready" && (
        <>
          <p className="count" role="status" aria-atomic="true">
            Showing <strong>{matches.length}</strong> of <strong>{providers.length}</strong> providers
          </p>
          {matches.length === 0 ? (
            <div className="message">
              <Icon name="search" size={36} />
              <h2>No providers found</h2>
              {providers.length > 0 ? (
                <>
                  <p>Try a different search or choose another category.</p>
                  <button className="button" onClick={reset}>Reset filters</button>
                </>
              ) : (
                <p>There are no listings yet. Please check back later.</p>
              )}
            </div>
          ) : (
            <div className="cards">
              {matches.map((provider) => <ProviderCard key={provider.id} provider={provider} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
