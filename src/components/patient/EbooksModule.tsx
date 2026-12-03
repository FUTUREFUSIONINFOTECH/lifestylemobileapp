import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, FileText, Lock, Search, Type } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { EbookItem, PurchaseOrder } from '../../types/app';
import { CheckoutSheet, InvoiceModal, MediaCover, TopAppBar } from '../ui/MobilePrimitives';

export function EbooksTab({
  onOpenEbook,
  onBack,
}: {
  onOpenEbook: (ebook: EbookItem) => void;
  onBack?: () => void;
}) {
  const { data, hasPurchased } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'mine'>('all');

  const books = data.ebooks.filter((b) => {
    if (!b.published) return false;
    if (filter === 'mine' && !hasPurchased(b.id)) return false;
    const q = search.trim().toLowerCase();
    if (q && !b.title.toLowerCase().includes(q) && !b.author.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar title="eBook Library" onBack={onBack} />
      <div className="max-w-5xl mx-auto px-4 pt-4 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-[#47647B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search eBooks by title or author…"
            className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl border border-[#DCEAF4] bg-white text-sm focus:outline-none focus:border-[#1679B9]"
          />
        </div>

        <div className="flex items-center gap-2 p-1 bg-[#F1F8FD] rounded-xl border border-[#DCEAF4] max-w-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold transition ${
              filter === 'all' ? 'bg-white text-[#0D4F83] shadow-xs' : 'text-[#47647B]'
            }`}
          >
            All eBooks
          </button>
          <button
            type="button"
            onClick={() => setFilter('mine')}
            className={`flex-1 min-h-[38px] rounded-lg text-xs font-semibold transition ${
              filter === 'mine' ? 'bg-white text-[#0D4F83] shadow-xs' : 'text-[#47647B]'
            }`}
          >
            My eBooks
          </button>
        </div>

        {books.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-8 text-center">
            <BookOpen className="w-8 h-8 text-[#1679B9] mx-auto mb-2" />
            <p className="text-sm font-bold text-[#0D4F83]">No eBooks found</p>
            <p className="text-xs text-[#47647B] mt-1">
              {filter === 'mine'
                ? 'Purchase an eBook from the library to read it here.'
                : 'Try adjusting your search query.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {books.map((book) => {
              const owned = hasPurchased(book.id);
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onOpenEbook(book)}
                  className="bg-white rounded-2xl border border-[#DCEAF4] p-4 text-left hover:border-[#1679B9] transition flex gap-4"
                >
                  <MediaCover
                    src={book.coverImage}
                    alt={book.title}
                    className="w-24 h-36 rounded-xl object-cover shrink-0 border border-[#EDF4F9]"
                    fallbackTitle={book.title}
                  />
                  <div className="min-w-0 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#47647B]">
                        Digital PDF · {book.pagesCount} pages
                      </p>
                      <h2 className="text-base font-bold text-[#0D4F83] mt-1">{book.title}</h2>
                      <p className="text-xs text-[#47647B] mt-0.5">By {book.author}</p>
                      <p className="text-xs text-[#3D5B73] mt-2 line-clamp-2">{book.description}</p>
                    </div>
                    <div className="mt-3 pt-2.5 border-t border-[#EDF4F9] flex items-center justify-between">
                      {owned ? (
                        <span className="text-xs font-bold text-[#059669]">Purchased · Unlocked</span>
                      ) : (
                        <span className="text-base font-bold text-[#1679B9] tabular-nums">
                          ₹{book.price.toLocaleString('en-IN')}
                        </span>
                      )}
                      <span className="text-xs font-semibold text-[#1679B9]">
                        {owned ? 'Open Reader →' : 'View & Buy →'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function EbookDetailScreen({
  ebookId,
  onBack,
}: {
  ebookId: string;
  onBack: () => void;
}) {
  const { data, hasPurchased } = useApp();
  const book = data.ebooks.find((b) => b.id === ebookId);
  const owned = book ? hasPurchased(book.id) : false;

  const [readerOpen, setReaderOpen] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [largeFont, setLargeFont] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState<PurchaseOrder | null>(null);

  if (!book) {
    return (
      <div>
        <TopAppBar title="eBook Not Found" onBack={onBack} />
        <div className="p-6 text-center text-sm text-[#47647B]">eBook unavailable.</div>
      </div>
    );
  }

  if (readerOpen) {
    const chapter = book.chapters[chapterIndex] || book.chapters[0];
    return (
      <div className="min-h-full bg-[#FAFBFD] pb-8 animate-screen-in">
        <TopAppBar
          title={book.title}
          onBack={() => setReaderOpen(false)}
          rightAction={
            <button
              type="button"
              onClick={() => setLargeFont((v) => !v)}
              aria-label="Toggle font size"
              className="min-h-[44px] px-3 rounded-xl text-xs font-semibold text-[#1679B9] inline-flex items-center gap-1"
            >
              <Type className="w-4 h-4" />
              {largeFont ? 'A-' : 'A+'}
            </button>
          }
        />

        <div className="max-w-2xl mx-auto px-4 pt-5 space-y-4">
          <div className="flex items-center justify-between text-xs text-[#47647B]">
            <span className="font-mono">{book.pdfFileName}</span>
            <span className="tabular-nums">
              Section {chapterIndex + 1} of {book.chapters.length}
            </span>
          </div>

          <article className="bg-white rounded-2xl border border-[#DCEAF4] p-5 sm:p-7 space-y-4 shadow-xs">
            <h2 className="text-lg sm:text-xl font-bold text-[#0D4F83]">
              {chapter?.title || 'Sample Preview'}
            </h2>
            <div
              className={`text-[#102A43] whitespace-pre-line leading-relaxed ${
                largeFont ? 'text-base sm:text-lg' : 'text-sm sm:text-base'
              }`}
            >
              {chapter?.content}
            </div>
            {!owned && (
              <div className="p-4 rounded-xl bg-[#F1F8FD] border border-[#DCEAF4] text-xs text-[#315B7A] flex items-center justify-between gap-3">
                <span>Previewing Chapter 1. Purchase this eBook to unlock all chapters.</span>
                <button
                  type="button"
                  onClick={() => {
                    setReaderOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="shrink-0 min-h-[38px] px-3 rounded-xl bg-[#1679B9] text-white font-semibold"
                >
                  Buy ₹{book.price}
                </button>
              </div>
            )}
          </article>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={chapterIndex === 0}
              onClick={() => setChapterIndex((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 rounded-xl border border-[#DCEAF4] bg-white text-xs font-semibold text-[#0D4F83] disabled:opacity-40 inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button
              type="button"
              disabled={!owned || chapterIndex >= book.chapters.length - 1}
              onClick={() => setChapterIndex((i) => Math.min(book.chapters.length - 1, i + 1))}
              className="min-h-[44px] px-4 rounded-xl bg-[#1679B9] text-white text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8 animate-screen-in">
      <TopAppBar title="eBook Details" onBack={onBack} />
      <div className="max-w-3xl mx-auto px-4 pt-4 space-y-5">
        <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 flex flex-col gap-4">
          <MediaCover
            src={book.coverImage}
            alt={book.title}
            className="w-36 h-52 rounded-2xl object-cover mx-auto shrink-0 border border-[#EDF4F9]"
            fallbackTitle={book.title}
          />
          <div className="flex-1 flex flex-col justify-between space-y-3">
            <div>
              <p className="text-xs text-[#47647B]">
                Digital eBook · {book.pagesCount} pages · {book.pdfFileName}
              </p>
              <h2 className="text-xl font-bold text-[#0D4F83] mt-1">{book.title}</h2>
              <p className="text-xs font-medium text-[#059669] mt-1">By {book.author}</p>
              <p className="text-sm text-[#3D5B73] mt-3 leading-relaxed">{book.description}</p>
            </div>

            <div className="pt-3 border-t border-[#EDF4F9] flex flex-wrap items-center gap-3">
              {owned ? (
                <button
                  type="button"
                  onClick={() => {
                    setChapterIndex(0);
                    setReaderOpen(true);
                  }}
                  className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white font-semibold text-sm inline-flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Read Full eBook
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="flex-1 min-h-[48px] px-5 rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm"
                  >
                    Buy eBook · ₹{book.price.toLocaleString('en-IN')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setChapterIndex(0);
                      setReaderOpen(true);
                    }}
                    className="min-h-[48px] px-4 rounded-2xl border border-[#DCEAF4] text-sm font-semibold text-[#0D4F83]"
                  >
                    Read Sample
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <section className="bg-white rounded-2xl border border-[#DCEAF4] p-4 sm:p-5 space-y-2.5">
          <h3 className="text-sm font-bold text-[#0D4F83]">
            Chapters Included ({book.chapters.length})
          </h3>
          <div className="divide-y divide-[#EDF4F9]">
            {book.chapters.map((ch, idx) => {
              const unlocked = owned || idx === 0;
              return (
                <button
                  key={ch.title}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    setChapterIndex(idx);
                    setReaderOpen(true);
                  }}
                  className="w-full py-3 flex items-center justify-between gap-3 text-left disabled:opacity-60 min-h-[48px]"
                >
                  <span className="text-sm font-medium text-[#102A43]">{ch.title}</span>
                  {unlocked ? (
                    <span className="text-xs font-semibold text-[#1679B9] shrink-0">
                      {idx === 0 && !owned ? 'Preview' : 'Read'} →
                    </span>
                  ) : (
                    <Lock className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <CheckoutSheet
        item={
          checkoutOpen
            ? { id: book.id, title: book.title, type: 'eBook', amount: book.price }
            : null
        }
        onClose={() => setCheckoutOpen(false)}
        onSuccess={(order) => {
          setCheckoutOpen(false);
          setInvoiceOrder(order);
        }}
      />

      <InvoiceModal order={invoiceOrder} onClose={() => setInvoiceOrder(null)} />
    </div>
  );
}
