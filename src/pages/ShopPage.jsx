import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Sparkles, RotateCcw, SearchX } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Tilt3DCard from "../components/Tilt3DCard";

export default function ShopPage({ searchQuery, setSearchQuery, onQuickView }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [priceFilter, setPriceFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("POPULAR");

  useEffect(() => {
    const catParam = searchParams.get("category");
    setSelectedCategory(catParam || "All");
  }, [searchParams]);

  const handleCategoryClick = (catName) => {
    setSelectedCategory(catName);
    if (catName === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: catName });
    }
  };

  const resetAllFilters = () => {
    handleCategoryClick("All");
    setPriceFilter("ALL");
    setSortBy("POPULAR");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory !== "All" ||
    priceFilter !== "ALL" ||
    sortBy !== "POPULAR" ||
    searchQuery.trim() !== "";

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());

      let matchesPrice = true;
      if (priceFilter === "UNDER_199") matchesPrice = item.price <= 199;
      if (priceFilter === "200_349")
        matchesPrice = item.price >= 200 && item.price <= 349;
      if (priceFilter === "350_PLUS") matchesPrice = item.price >= 350;

      return matchesCategory && matchesSearch && matchesPrice;
    });

    if (sortBy === "LOW_TO_HIGH") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "HIGH_TO_LOW") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, priceFilter, sortBy, searchQuery]);

  return (
    <div className="perspective-1000 overflow-hidden">
      {/* 1. 3D Royal Catalog Header Banner */}
      <section className="relative bg-gradient-to-br from-[#6B1D2F] via-[#4A111F] to-[#260810] text-white py-11 sm:py-14 px-4 overflow-hidden">
        <div className="absolute -top-20 left-1/4 w-72 h-72 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <Sparkles className="w-5 h-5 text-amber-300/75 absolute top-8 right-1/4 animate-twinkle pointer-events-none" />
        <Sparkles className="w-4 h-4 text-amber-200/60 absolute bottom-10 left-1/4 animate-twinkle-delayed pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center space-y-2.5 relative z-10">
          <span className="animate-hero-1 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-200 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Handcrafted Boutique Catalog
          </span>

          <h1 className="animate-hero-2 font-serif text-3xl sm:text-5xl font-bold">
            {selectedCategory === "All" ? (
              <>
                All <span className="text-amber-300">Jhumka</span> Collection
              </>
            ) : (
              <>
                <span className="text-amber-300">{selectedCategory}</span> Jhumkas
              </>
            )}
          </h1>

          <p className="animate-hero-3 text-xs sm:text-sm text-amber-100/85">
            Showing <strong>{filteredProducts.length}</strong> handcrafted designs •
            Direct WhatsApp order & live photo check available
          </p>
        </div>
      </section>

      {/* 2. Floating 3D Filter & Sort Control Bar */}
      <div className="max-w-7xl mx-auto px-4 -mt-7 pb-14 relative z-20">
        <Reveal>
          <div className="bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-3xl border border-[#C59B27]/30 shadow-[0_16px_36px_rgba(107,29,47,0.10)] mb-9 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.name;
                return (
                  <button
                    key={cat.name}
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`nav-item-3d px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-[#6B1D2F] to-[#87243B] text-white shadow-[0_6px_14px_rgba(107,29,47,0.28)]"
                        : "bg-[#FAF7F2] text-stone-700 border border-amber-900/10 hover:bg-amber-100/70 hover:text-[#6B1D2F]"
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            {/* Price & Sort Dropdowns */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-stone-600">
                <SlidersHorizontal className="w-4 h-4 text-[#6B1D2F]" />
                <span>Filter:</span>
              </div>

              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="bg-[#FAF7F2] border border-[#C59B27]/25 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-700 focus:outline-none focus:border-[#6B1D2F] cursor-pointer transition-colors"
              >
                <option value="ALL">All Prices</option>
                <option value="UNDER_199">Under ₹199</option>
                <option value="200_349">₹200 – ₹349</option>
                <option value="350_PLUS">₹350 & Above</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF7F2] border border-[#C59B27]/25 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold text-stone-700 focus:outline-none focus:border-[#6B1D2F] cursor-pointer transition-colors"
              >
                <option value="POPULAR">Sort: Featured</option>
                <option value="LOW_TO_HIGH">Price: Low to High</option>
                <option value="HIGH_TO_LOW">Price: High to Low</option>
              </select>

              {hasActiveFilters && (
                <button
                  onClick={resetAllFilters}
                  title="Reset all filters"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#6B1D2F] bg-amber-50 hover:bg-amber-100 border border-[#6B1D2F]/20 px-3 py-2 rounded-full transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* 3. 3D Product Grid / Empty State */}
        {filteredProducts.length === 0 ? (
          <Reveal direction="zoom">
            <Tilt3DCard maxTilt={5} className="max-w-md mx-auto">
              <div className="text-center py-14 px-6 bg-white/95 backdrop-blur-md rounded-3xl border border-[#C59B27]/25 shadow-[0_16px_36px_rgba(107,29,47,0.08)] space-y-4 preserve-3d">
                <div className="pop-z-25 w-14 h-14 rounded-2xl bg-amber-50 text-[#6B1D2F] flex items-center justify-center mx-auto">
                  <SearchX className="w-7 h-7" />
                </div>
                <div className="pop-z-15 space-y-1">
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    No Jhumkas Found
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500">
                    No designs match your current filter or search.
                  </p>
                </div>
                <div className="pop-z-25 pt-1">
                  <button
                    onClick={resetAllFilters}
                    className="btn-3d shine-effect inline-flex items-center gap-2 bg-[#6B1D2F] text-white text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset All Filters
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </Reveal>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
            {filteredProducts.map((product, idx) => (
              <Reveal
                key={`${selectedCategory}-${priceFilter}-${sortBy}-${product.id}`}
                delay={(idx % 4) * 80}
                className="h-full"
              >
                <Tilt3DCard maxTilt={8} className="h-full">
                  <ProductCard product={product} onQuickView={onQuickView} />
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}