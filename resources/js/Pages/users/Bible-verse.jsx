import { Head, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import ConfirmationDialog from '@/Components/ConfirmationDialog';
import { BookOpen, MoreHorizontal, Plus, Star } from 'lucide-react';

const initialFormData = {
  book: '',
  chapter: '',
  verse: '',
  verse_text: '',
};

const initialConfirmationState = {
  open: false,
  title: '',
  description: '',
  confirmLabel: 'Confirm',
  confirmVariant: 'destructive',
  onConfirm: null,
};

export default function BibleVersePage({ bibleVerses = [], supportsFeaturing = false }) {
  const { auth } = usePage().props;
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [selectedVerse, setSelectedVerse] = useState(null);
  const [confirmation, setConfirmation] = useState(initialConfirmationState);
  const permissions = auth?.permissions ?? [];
  const can = (permission) => permissions.includes(permission);
  const canCreateBibleVerses = can('bible_verses.create');
  const canEditBibleVerses = can('bible_verses.edit');
  const canDeleteBibleVerses = can('bible_verses.delete');
  const canFeatureBibleVerses = supportsFeaturing && canEditBibleVerses;
  const canManageBibleVerses = canEditBibleVerses || canDeleteBibleVerses;
  const featuredVerse = supportsFeaturing
    ? (bibleVerses.find((bibleVerse) => bibleVerse.is_featured) ?? null)
    : null;

  const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm(initialFormData);

  const closeModal = () => {
    setOpen(false);
    setDropdownOpen(null);
    setSelectedVerse(null);
    reset();
    clearErrors();
  };

  const openCreateModal = () => {
    setDropdownOpen(null);
    setSelectedVerse(null);
    reset();
    clearErrors();
    setOpen(true);
  };

  const handleEdit = (bibleVerse) => {
    setDropdownOpen(null);
    setSelectedVerse(bibleVerse);
    setData({
      book: bibleVerse.book,
      chapter: String(bibleVerse.chapter),
      verse: String(bibleVerse.verse),
      verse_text: bibleVerse.verse_text,
    });
    clearErrors();
    setOpen(true);
  };

  const closeConfirmation = () => {
    setConfirmation(initialConfirmationState);
  };

  const openConfirmation = ({
    title,
    description,
    confirmLabel = 'Confirm',
    confirmVariant = 'destructive',
    onConfirm,
  }) => {
    setConfirmation({
      open: true,
      title,
      description,
      confirmLabel,
      confirmVariant,
      onConfirm,
    });
  };

  const handleConfirmedAction = () => {
    const action = confirmation.onConfirm;
    closeConfirmation();
    action?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const options = {
      preserveScroll: true,
      onSuccess: () => closeModal(),
    };

    if (selectedVerse) {
      put(route('admin.bible-verses.update', selectedVerse.uuid), options);
      return;
    }

    post(route('admin.bible-verses.store'), options);
  };

  const handleDelete = (bibleVerse) => {
    setDropdownOpen(null);
    openConfirmation({
      title: 'Delete verse',
      description: `${bibleVerse.reference} will be permanently removed. This action cannot be undone.`,
      confirmLabel: 'Delete verse',
      confirmVariant: 'destructive',
      onConfirm: () => {
        router.delete(route('admin.bible-verses.destroy', bibleVerse.uuid), {
          preserveScroll: true,
        });
      },
    });
  };

  const handleToggleFeatured = (bibleVerse) => {
    setDropdownOpen(null);
    router.put(
      route('admin.bible-verses.feature', bibleVerse.uuid),
      {
        is_featured: !bibleVerse.is_featured,
      },
      {
        preserveScroll: true,
      },
    );
  };

  return (
    <>
      <Head title="Bible Verses" />

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Bible Verses</h1>
            <p className="mt-1 text-sm text-zinc-500">Curate verse of the day for the public website.</p>
          </div>
          {canCreateBibleVerses && (
            <button
              onClick={openCreateModal}
              className="flex items-center gap-2 px-4 py-2 bg-[#12097f] text-white rounded-lg hover:bg-[#0d0664] transition"
            >
              <Plus className="h-4 w-4" /> Add verse
            </button>
          )}
        </div>

        <section
          className="overflow-hidden rounded-xl px-8 py-8 text-white shadow-sm"
          style={{
            backgroundColor: '#1c2e7a',
            backgroundImage: 'linear-gradient(90deg, #1c2e7a 0%, #27418f 55%, #5165aa 100%)',
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/75">
            <BookOpen className="h-4 w-4" />
            Verse of the Day
          </div>

          {featuredVerse ? (
            <>
              <blockquote className="mt-5 max-w-5xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                "{featuredVerse.verse_text}"
              </blockquote>
              <p className="mt-5 text-lg font-medium text-white/85">- {featuredVerse.reference}</p>
            </>
          ) : !supportsFeaturing ? (
            <>
              <blockquote className="mt-5 max-w-4xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Verse featuring is not available yet.
              </blockquote>
              <p className="mt-5 text-lg text-white/80">
                Run the latest database migration to enable verse-of-the-day selection.
              </p>
            </>
          ) : (
            <>
              <blockquote className="mt-5 max-w-4xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                No featured verse selected yet.
              </blockquote>
              <p className="mt-5 text-lg text-white/80">
                Mark one of the verses below as featured to publish it as the verse of the day.
              </p>
            </>
          )}
        </section>

        <section className="space-y-4">
          {bibleVerses.length === 0 && (
            <div className="rounded-xl border border-zinc-200 bg-white px-6 py-12 text-center text-sm text-zinc-500 shadow-sm">
              No bible verses found.
            </div>
          )}

          {bibleVerses.map((bibleVerse) => (
            <div
              key={bibleVerse.uuid}
              className="relative flex items-start gap-4 rounded-xl border border-zinc-200 bg-white px-5 py-5 shadow-sm"
            >
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12097f]/10 text-[#12097f]">
                <BookOpen className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1 pr-6">
                <p className="text-lg leading-8 text-zinc-800">"{bibleVerse.verse_text}"</p>
                <p className="mt-2 text-base font-medium text-[#12097f]">{bibleVerse.reference}</p>
              </div>

              {canManageBibleVerses && (
                <div className="relative ml-auto shrink-0">
                  <div className="flex items-center gap-3">
                    {supportsFeaturing && bibleVerse.is_featured && (
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    )}
                    <button
                      type="button"
                      onClick={() => setDropdownOpen(dropdownOpen === bibleVerse.uuid ? null : bibleVerse.uuid)}
                      className="p-1 hover:bg-zinc-100 rounded"
                    >
                      <MoreHorizontal className="h-4 w-4 text-zinc-500" />
                    </button>
                  </div>

                  {dropdownOpen === bibleVerse.uuid && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(null)} />
                      <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg border border-zinc-200 shadow-lg z-20">
                        {canEditBibleVerses && (
                          <button
                            type="button"
                            onClick={() => handleEdit(bibleVerse)}
                            className={`w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 ${
                              !canFeatureBibleVerses && !canDeleteBibleVerses ? 'rounded-lg' : 'rounded-t-lg'
                            }`}
                          >
                            Edit verse
                          </button>
                        )}
                        {canFeatureBibleVerses && (
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(bibleVerse)}
                            className={`w-full text-left px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-50 ${
                              !canDeleteBibleVerses ? 'rounded-b-lg' : ''
                            }`}
                          >
                            {bibleVerse.is_featured ? 'Unfeature verse' : 'Mark as featured'}
                          </button>
                        )}
                        {canDeleteBibleVerses && (
                          <button
                            type="button"
                            onClick={() => handleDelete(bibleVerse)}
                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-b-lg"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </section>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={closeModal}>
          <div className="bg-white rounded-xl p-6 max-w-lg w-full mx-4" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-semibold text-zinc-900 mb-4">
              {selectedVerse ? 'Edit Verse' : 'Create Verse'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_140px_140px] gap-3">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Book</label>
                  <input
                    type="text"
                    placeholder="e.g. John"
                    value={data.book}
                    onChange={(e) => setData('book', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                  />
                  {errors.book && <p className="text-xs text-red-600 mt-1">{errors.book}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Chapter</label>
                  <input
                    type="number"
                    min="1"
                    value={data.chapter}
                    onChange={(e) => setData('chapter', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                  />
                  {errors.chapter && <p className="text-xs text-red-600 mt-1">{errors.chapter}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Verse</label>
                  <input
                    type="number"
                    min="1"
                    value={data.verse}
                    onChange={(e) => setData('verse', e.target.value)}
                    className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                  />
                  {errors.verse && <p className="text-xs text-red-600 mt-1">{errors.verse}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Verse Text</label>
                <textarea
                  rows={5}
                  placeholder="Enter the full scripture text"
                  value={data.verse_text}
                  onChange={(e) => setData('verse_text', e.target.value)}
                  className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm focus:outline-none focus:border-[#12097f] focus:ring-1 focus:ring-[#12097f]"
                />
                {errors.verse_text && <p className="text-xs text-red-600 mt-1">{errors.verse_text}</p>}
              </div>

              <div className="flex gap-2 mt-6 justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-zinc-200 rounded-lg text-sm hover:bg-zinc-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  className="px-4 py-2 bg-[#12097f] text-white rounded-lg text-sm hover:bg-[#0d0664] disabled:opacity-50"
                >
                  {selectedVerse ? 'Update verse' : 'Create verse'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmationDialog
        open={confirmation.open}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) {
            closeConfirmation();
          }
        }}
        title={confirmation.title}
        description={confirmation.description}
        confirmLabel={confirmation.confirmLabel}
        confirmVariant={confirmation.confirmVariant}
        onConfirm={handleConfirmedAction}
      />
    </>
  );
}

BibleVersePage.layout = (page) => <AdminLayout header="Bible Verses">{page}</AdminLayout>;
