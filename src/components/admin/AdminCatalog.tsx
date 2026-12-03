import React, { useState } from 'react';
import { BookOpen, Edit3, Eye, EyeOff, GraduationCap, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CourseItem, CourseLesson, EbookItem } from '../../types/app';
import { ConfirmDialog, MediaCover, TopAppBar } from '../ui/MobilePrimitives';

export function AdminCatalogModule({ onBack }: { onBack?: () => void }) {
  const {
    data,
    adminSaveCourse,
    adminDeleteCourse,
    adminSaveEbook,
    adminDeleteEbook,
  } = useApp();

  const [section, setSection] = useState<'courses' | 'ebooks'>('courses');
  const [editingCourse, setEditingCourse] = useState<CourseItem | null>(null);
  const [editingEbook, setEditingEbook] = useState<EbookItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'course' | 'ebook';
    id: string;
    title: string;
  } | null>(null);

  const openNewCourse = () => {
    setEditingCourse({
      id: `course-${Date.now()}`,
      title: '',
      category: 'Lifestyle',
      price: 1499,
      description: '',
      thumbnail: '/src/assets/images/course_diabetes_reversal_1796219431821.jpg',
      instructor: 'Institute Faculty',
      published: true,
      purchasesCount: 0,
      lessons: [
        {
          id: `l-${Date.now()}`,
          title: 'Module 01: Introduction',
          duration: '12:00',
          summary: 'Core educational overview and daily routine guidance.',
          videoLabel: 'Module 01 · Video Lecture',
          keyTakeaways: ['Actionable everyday step'],
        },
      ],
    });
  };

  const openNewEbook = () => {
    setEditingEbook({
      id: `ebook-${Date.now()}`,
      title: '',
      author: 'Healthy Lifestyle Institute',
      price: 299,
      description: '',
      coverImage: '/src/assets/images/ebook_stress_tips_1796219431558.jpg',
      pdfFileName: 'new-ebook.pdf',
      published: true,
      purchasesCount: 0,
      pagesCount: 64,
      chapters: [
        {
          title: 'Chapter 1: Foundations',
          content: 'Introductory reading content managed by Super Admin.',
        },
      ],
    });
  };

  const handleFileDataUrl = (file: File | undefined, cb: (url: string) => void) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') cb(reader.result);
    };
    reader.readAsDataURL(file);
  };

  if (editingCourse) {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar
          title={editingCourse.title ? 'Edit Course' : 'Add Course'}
          onBack={() => setEditingCourse(null)}
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            adminSaveCourse(editingCourse);
            setEditingCourse(null);
          }}
          className="px-4 pt-4 space-y-3"
        >
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Course Title</label>
              <input
                required
                value={editingCourse.title}
                onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                placeholder="Course Title"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Category</label>
                <select
                  value={editingCourse.category}
                  onChange={(e) =>
                    setEditingCourse({
                      ...editingCourse,
                      category: e.target.value as CourseItem['category'],
                    })
                  }
                  className="w-full min-h-[44px] px-2.5 rounded-xl border border-[#DCEAF4] text-sm bg-white"
                >
                  <option value="Lifestyle">Lifestyle</option>
                  <option value="Wellness">Wellness</option>
                  <option value="Stress Management">Stress Management</option>
                  <option value="Personal Development">Personal Development</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Price (INR)</label>
                <input
                  required
                  type="number"
                  min={0}
                  value={editingCourse.price}
                  onChange={(e) =>
                    setEditingCourse({ ...editingCourse, price: Number(e.target.value) })
                  }
                  placeholder="Price (INR)"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Instructor</label>
              <input
                value={editingCourse.instructor}
                onChange={(e) => setEditingCourse({ ...editingCourse, instructor: e.target.value })}
                placeholder="Instructor Name"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Thumbnail Image (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleFileDataUrl(e.target.files?.[0], (url) =>
                    setEditingCourse({ ...editingCourse, thumbnail: url })
                  )
                }
                className="w-full text-xs text-[#47647B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Description</label>
              <textarea
                required
                rows={3}
                value={editingCourse.description}
                onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                placeholder="Course description…"
                className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0D4F83]">
                Video Lessons ({editingCourse.lessons.length})
              </span>
              <button
                type="button"
                onClick={() => {
                  const nextLesson: CourseLesson = {
                    id: `l-${Date.now()}`,
                    title: `Lesson ${editingCourse.lessons.length + 1}`,
                    duration: '10:00',
                    summary: 'Guided educational video module.',
                    videoLabel: `Module 0${editingCourse.lessons.length + 1}`,
                    keyTakeaways: ['Key lifestyle habit'],
                  };
                  setEditingCourse({
                    ...editingCourse,
                    lessons: [...editingCourse.lessons, nextLesson],
                  });
                }}
                className="text-xs font-semibold text-[#1679B9]"
              >
                + Add Video Lesson
              </button>
            </div>
            {editingCourse.lessons.map((l, idx) => (
              <div key={l.id} className="p-2.5 rounded-xl bg-[#F8FCFF] border border-[#DCEAF4] space-y-1.5">
                <div className="flex gap-2">
                  <input
                    value={l.title}
                    onChange={(e) => {
                      const copy = [...editingCourse.lessons];
                      copy[idx] = { ...l, title: e.target.value };
                      setEditingCourse({ ...editingCourse, lessons: copy });
                    }}
                    placeholder="Lesson title"
                    className="flex-1 min-w-0 min-h-[38px] px-2.5 rounded-lg border border-[#DCEAF4] text-xs bg-white"
                  />
                  <input
                    value={l.duration}
                    onChange={(e) => {
                      const copy = [...editingCourse.lessons];
                      copy[idx] = { ...l, duration: e.target.value };
                      setEditingCourse({ ...editingCourse, lessons: copy });
                    }}
                    placeholder="12:00"
                    className="w-16 shrink-0 min-h-[38px] px-2 rounded-lg border border-[#DCEAF4] text-xs bg-white text-center"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm"
          >
            Save Course
          </button>
        </form>
      </div>
    );
  }

  if (editingEbook) {
    return (
      <div className="pb-8 animate-screen-in">
        <TopAppBar
          title={editingEbook.title ? 'Edit eBook' : 'Add eBook'}
          onBack={() => setEditingEbook(null)}
        />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            adminSaveEbook(editingEbook);
            setEditingEbook(null);
          }}
          className="px-4 pt-4 space-y-3"
        >
          <div className="bg-white rounded-2xl border border-[#DCEAF4] p-4 space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">eBook Title</label>
              <input
                required
                value={editingEbook.title}
                onChange={(e) => setEditingEbook({ ...editingEbook, title: e.target.value })}
                placeholder="eBook Title"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Author</label>
                <input
                  required
                  value={editingEbook.author}
                  onChange={(e) => setEditingEbook({ ...editingEbook, author: e.target.value })}
                  placeholder="Author"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Price (INR)</label>
                <input
                  required
                  type="number"
                  min={0}
                  value={editingEbook.price}
                  onChange={(e) =>
                    setEditingEbook({ ...editingEbook, price: Number(e.target.value) })
                  }
                  placeholder="Price (INR)"
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#DCEAF4] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Cover Image (Optional)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleFileDataUrl(e.target.files?.[0], (url) =>
                    setEditingEbook({ ...editingEbook, coverImage: url })
                  )
                }
                className="w-full text-xs text-[#47647B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">
                Attach PDF File
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setEditingEbook({ ...editingEbook, pdfFileName: f.name });
                }}
                className="w-full text-xs text-[#47647B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#3D5B73] mb-1">Description</label>
              <textarea
                required
                rows={3}
                value={editingEbook.description}
                onChange={(e) => setEditingEbook({ ...editingEbook, description: e.target.value })}
                placeholder="eBook description…"
                className="w-full p-3 rounded-xl border border-[#DCEAF4] text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] rounded-2xl bg-[#1679B9] hover:bg-[#0D4F83] text-white font-semibold text-sm"
          >
            Save eBook
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pb-6 animate-screen-in">
      <TopAppBar
        title="Courses & eBooks"
        onBack={onBack}
        rightAction={
          <button
            type="button"
            onClick={section === 'courses' ? openNewCourse : openNewEbook}
            className="min-h-[38px] px-3 rounded-xl bg-[#1679B9] text-white text-xs font-semibold inline-flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            {section === 'courses' ? 'Add Course' : 'Add eBook'}
          </button>
        }
      />

      <div className="px-4 pt-4 space-y-4">
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#F1F8FD] rounded-xl border border-[#DCEAF4]">
          <button
            type="button"
            onClick={() => setSection('courses')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
              section === 'courses' ? 'bg-white text-[#0D4F83] shadow-xs' : 'text-[#47647B]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Courses ({data.courses.length})
          </button>
          <button
            type="button"
            onClick={() => setSection('ebooks')}
            className={`min-h-[40px] rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 ${
              section === 'ebooks' ? 'bg-white text-[#0D4F83] shadow-xs' : 'text-[#47647B]'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            eBooks ({data.ebooks.length})
          </button>
        </div>

        {section === 'courses' ? (
          <div className="space-y-3">
            {data.courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-[#DCEAF4] p-3.5 space-y-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MediaCover
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-[#47647B] truncate">
                      {course.category} · {course.lessons.length} lessons ·{' '}
                      {course.published ? 'Published' : 'Unpublished'}
                    </p>
                    <h3 className="text-sm font-bold text-[#0D4F83] truncate">{course.title}</h3>
                    <p className="text-xs font-semibold text-[#1679B9] tabular-nums">
                      ₹{course.price.toLocaleString('en-IN')} · {course.purchasesCount} sales
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => adminSaveCourse({ ...course, published: !course.published })}
                    className="min-h-[38px] px-3 rounded-xl bg-[#F1F8FD] text-[#0D4F83] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    {course.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {course.published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingCourse(course)}
                    className="min-h-[38px] px-3 rounded-xl bg-[#EAF5FC] text-[#1679B9] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({ type: 'course', id: course.id, title: course.title })
                    }
                    className="min-h-[38px] px-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {data.ebooks.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-2xl border border-[#DCEAF4] p-3.5 space-y-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <MediaCover
                    src={book.coverImage}
                    alt={book.title}
                    className="w-14 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-[#47647B] truncate">
                      {book.pdfFileName} · {book.published ? 'Published' : 'Unpublished'}
                    </p>
                    <h3 className="text-sm font-bold text-[#0D4F83] truncate">{book.title}</h3>
                    <p className="text-xs font-semibold text-[#059669] tabular-nums">
                      ₹{book.price.toLocaleString('en-IN')} · {book.purchasesCount} sales
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => adminSaveEbook({ ...book, published: !book.published })}
                    className="min-h-[38px] px-3 rounded-xl bg-[#F1F8FD] text-[#0D4F83] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    {book.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {book.published ? 'Unpublish' : 'Publish'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingEbook(book)}
                    className="min-h-[38px] px-3 rounded-xl bg-[#EAF5FC] text-[#1679B9] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeleteTarget({ type: 'ebook', id: book.id, title: book.title })
                    }
                    className="min-h-[38px] px-3 rounded-xl bg-[#FEF2F2] text-[#B91C1C] text-xs font-semibold inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete ${deleteTarget?.type === 'course' ? 'Course' : 'eBook'}?`}
        message={`Are you sure you want to remove "${deleteTarget?.title}"?`}
        confirmLabel="Delete"
        destructive
        onConfirm={() => {
          if (deleteTarget?.type === 'course') adminDeleteCourse(deleteTarget.id);
          if (deleteTarget?.type === 'ebook') adminDeleteEbook(deleteTarget.id);
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
