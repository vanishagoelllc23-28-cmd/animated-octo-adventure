import { useEffect, useMemo, useRef, useState, type FormEvent, type RefObject } from 'react'
import {
  ArrowDownToLine,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  FileText,
  GraduationCap,
  MessageCircle,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  ThumbsUp,
  Upload,
  X,
} from 'lucide-react'
import {
  colleges,
  courses,
  seedNotes,
  subjects,
  type Comment,
  type Note,
} from './data/notes'

const STORAGE_KEY = 'lexnotes.notes.v1'
const semesters = Array.from({ length: 10 }, (_, index) => index + 1)
const focusableSelector =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function useDialogKeyboard<T extends HTMLElement>(
  dialogRef: RefObject<T | null>,
  onClose: () => void,
) {
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null
    dialogRef.current?.querySelector<HTMLElement>('.dialog-close')?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      const focusable = Array.from(
        dialog?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      ).filter((element) => element.getClientRects().length > 0)
      if (!focusable.length) {
        event.preventDefault()
        dialog?.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!dialog?.contains(document.activeElement)) {
        event.preventDefault()
        const nextFocus = event.shiftKey ? last : first
        nextFocus.focus()
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus()
    }
  }, [dialogRef])
}

function readNotes(): Note[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return seedNotes
    const parsed: unknown = JSON.parse(saved)
    return Array.isArray(parsed) ? (parsed as Note[]) : seedNotes
  } catch {
    return seedNotes
  }
}

function formatDate(date: string) {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000)
  if (days < 1) return 'Today'
  if (days === 1) return 'Yesterday'
  if (days < 7) return `${days} days ago`
  return new Date(date).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
  })
}

function App() {
  const [notes, setNotes] = useState<Note[]>(readNotes)
  const [query, setQuery] = useState('')
  const [collegeFilter, setCollegeFilter] = useState('')
  const [courseFilter, setCourseFilter] = useState('')
  const [semesterFilter, setSemesterFilter] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('')
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null)
  const [showUpload, setShowUpload] = useState(false)
  const [toast, setToast] = useState('')
  const headerSearchRef = useRef<HTMLInputElement>(null)
  const resultsSearchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    } catch {
      setToast('Could not save changes in this browser.')
    }
  }, [notes])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timeout)
  }, [toast])

  useEffect(() => {
    function handleSearchShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (activeNoteId || showUpload) return
        const headerSearch = headerSearchRef.current
        const searchInput =
          headerSearch && headerSearch.offsetParent !== null
            ? headerSearch
            : resultsSearchRef.current
        searchInput?.focus()
      }
    }
    document.addEventListener('keydown', handleSearchShortcut)
    return () => document.removeEventListener('keydown', handleSearchShortcut)
  }, [activeNoteId, showUpload])

  const filteredNotes = useMemo(() => {
    const searchTerm = query.trim().toLowerCase()
    return notes.filter((note) => {
      const matchesSearch =
        !searchTerm ||
        [note.title, note.subject, note.description, ...note.syllabus]
          .join(' ')
          .toLowerCase()
          .includes(searchTerm)
      return (
        matchesSearch &&
        (!collegeFilter || note.college === collegeFilter) &&
        (!courseFilter || note.course === courseFilter) &&
        (!semesterFilter || note.semester === Number(semesterFilter)) &&
        (!subjectFilter || note.subject === subjectFilter)
      )
    })
  }, [collegeFilter, courseFilter, notes, query, semesterFilter, subjectFilter])

  const activeNote = notes.find((note) => note.id === activeNoteId)
  const hasFilters =
    Boolean(query || collegeFilter || courseFilter || semesterFilter || subjectFilter)

  function clearFilters() {
    setQuery('')
    setCollegeFilter('')
    setCourseFilter('')
    setSemesterFilter('')
    setSubjectFilter('')
  }

  function toggleUpvote(noteId: string) {
    setNotes((current) =>
      current.map((note) =>
        note.id === noteId
          ? {
              ...note,
              upvotes: note.upvotes + (note.upvoted ? -1 : 1),
              upvoted: !note.upvoted,
            }
          : note,
      ),
    )
  }

  function addComment(noteId: string, text: string) {
    const comment: Comment = {
      id: crypto.randomUUID(),
      author: 'You',
      initials: 'YO',
      text,
      createdAt: new Date().toISOString(),
    }
    setNotes((current) =>
      current.map((note) =>
        note.id === noteId
          ? { ...note, comments: [...note.comments, comment] }
          : note,
      ),
    )
  }

  function addNote(note: Note) {
    setNotes((current) => [note, ...current])
    setShowUpload(false)
    setToast('Your notes are live in the community.')
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="LexNotes home" onClick={clearFilters}>
            <span className="brand-mark"><BookOpen size={19} strokeWidth={2.2} /></span>
            <span>Lex<span className="brand-light">Notes</span></span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a className="nav-link active" href="#notes">Discover</a>
            <a className="nav-link" href="#how-it-works">How it works</a>
          </nav>
          <div className="header-actions">
            <label className="search-box header-search">
              <Search size={17} aria-hidden="true" />
              <input
                ref={headerSearchRef}
                aria-label="Search notes"
                placeholder="Search notes, subjects..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <kbd>⌘ K</kbd>
            </label>
            <button className="button button-primary header-upload" onClick={() => setShowUpload(true)}>
              <Upload size={16} />
              <span>Upload notes</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><Sparkles size={14} /> YOUR LAW SCHOOL, IN ONE PLACE</div>
            <h1>Good notes.<br /><span>Better law students.</span></h1>
            <p>Find the notes you need. Share what you know.<br className="desktop-break" /> Make the semester a little less stressful.</p>
            <a className="hero-link" href="#notes">Explore the library <ArrowUpRight size={16} /></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-book">
              <div className="book-spine" />
              <div className="book-content">
                <span className="book-kicker">THE ESSENTIALS</span>
                <div className="book-title">CONSTITUTIONAL<br />LAW</div>
                <div className="book-rule" />
                <span className="book-edition">STUDENT NOTES · VOL. 01</span>
              </div>
            </div>
            <div className="floating-note floating-note-top"><span className="floating-dot" /> A growing notes library</div>
            <div className="floating-note floating-note-bottom"><span className="avatar avatar-gold">AM</span><span>From students,<br /><b>for students.</b></span></div>
            <span className="hero-star star-one">✳</span>
            <span className="hero-star star-two">✦</span>
          </div>
          <div className="hero-stats">
            <div><strong>Made for law students</strong><span>One community. Better prepared.</span></div>
            <div className="stats-divider" />
            <div><strong>Find your semester</strong><span>Notes that match your syllabus.</span></div>
            <div className="stats-divider" />
            <div><strong>Learn together</strong><span>Ask questions, share insights.</span></div>
          </div>
        </section>

        <section className="library-section" id="notes">
          <div className="section-heading">
            <div>
              <div className="eyebrow eyebrow-muted">THE COMMUNITY LIBRARY</div>
              <h2>Find your next <span>aha moment.</span></h2>
              <p>Thoughtful notes, shared by students who get it.</p>
            </div>
            <button className="button button-secondary desktop-upload" onClick={() => setShowUpload(true)}>
              <Plus size={17} /> Share your notes
            </button>
          </div>

          <div className="library-layout">
            <aside className="filter-panel" aria-label="Filter notes">
              <div className="filter-heading">
                <span><SlidersHorizontal size={16} /> Refine your search</span>
                {hasFilters && <button className="text-button" onClick={clearFilters}>Clear all</button>}
              </div>
              <FilterSelect label="College / University" value={collegeFilter} options={colleges} onChange={setCollegeFilter} />
              <FilterSelect label="Course" value={courseFilter} options={courses} onChange={setCourseFilter} />
              <FilterSelect label="Semester" value={semesterFilter} options={semesters.map(String)} onChange={setSemesterFilter} formatOption={(value) => `Semester ${value}`} />
              <FilterSelect label="Subject / Syllabus" value={subjectFilter} options={subjects} onChange={setSubjectFilter} />
              <div className="filter-note"><GraduationCap size={16} /><span>Made for your<br /><b>next big exam.</b></span></div>
            </aside>

            <div className="results-area">
              <div className="results-toolbar">
                <div>
                  <h3>Popular this week</h3>
                  <span>{filteredNotes.length} {filteredNotes.length === 1 ? 'resource' : 'resources'} to explore</span>
                </div>
                <label className="search-box results-search">
                  <Search size={16} aria-hidden="true" />
                  <input
                    ref={resultsSearchRef}
                    aria-label="Search by subject or topic"
                    placeholder="Try “constitutional law”"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
              </div>

              {filteredNotes.length > 0 ? (
                <div className="note-grid">
                  {filteredNotes.map((note, index) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      featured={index === 0 && !hasFilters}
                      onOpen={() => setActiveNoteId(note.id)}
                      onUpvote={() => toggleUpvote(note.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span className="empty-icon"><Search size={22} /></span>
                  <h3>No notes found just yet</h3>
                  <p>Try a different search or clear your filters to see all resources.</p>
                  <button className="button button-secondary" onClick={clearFilters}>Clear filters</button>
                </div>
              )}
              <div className="community-callout" id="how-it-works">
                <div className="callout-icon"><BookOpen size={20} /></div>
                <div><strong>Have notes that helped you?</strong><span>Pass them on. Someone’s future self will thank you.</span></div>
                <button className="button button-primary" onClick={() => setShowUpload(true)}>Share a resource <ArrowUpRight size={15} /></button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" onClick={clearFilters}>
          <span className="brand-mark"><BookOpen size={17} /></span><span>Lex<span className="brand-light">Notes</span></span>
        </a>
        <span>A little less lost. A little more ready.</span>
        <span className="footer-note">Built for students, by students <span>✦</span></span>
      </footer>

      {activeNote && (
        <NoteDialog
          note={activeNote}
          onClose={() => setActiveNoteId(null)}
          onUpvote={() => toggleUpvote(activeNote.id)}
          onComment={(text) => addComment(activeNote.id, text)}
        />
      )}
      {showUpload && <UploadDialog onClose={() => setShowUpload(false)} onSubmit={addNote} />}
      {toast && <div className="toast" role="status"><Check size={17} />{toast}</div>}
    </div>
  )
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
  formatOption = (option) => option,
}: {
  label: string
  value: string
  options: string[]
  onChange: (value: string) => void
  formatOption?: (option: string) => string
}) {
  return (
    <label className="filter-select">
      <span>{label}</span>
      <span className="select-wrap">
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">All {label === 'Semester' ? 'semesters' : label === 'Course' ? 'courses' : label === 'Subject / Syllabus' ? 'subjects' : 'colleges'}</option>
          {options.map((option) => <option key={option} value={option}>{formatOption(option)}</option>)}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </span>
    </label>
  )
}

function NoteCard({
  note,
  featured,
  onOpen,
  onUpvote,
}: {
  note: Note
  featured: boolean
  onOpen: () => void
  onUpvote: () => void
}) {
  return (
    <article
      className={`note-card${featured ? ' note-card-featured' : ''}`}
      onClick={onOpen}
    >
      <div className="card-topline">
        <span className={`file-badge file-${note.fileType.toLowerCase()}`}>
          <FileText size={13} /> {note.fileType}
        </span>
        <span className="semester-badge">SEM {note.semester}</span>
      </div>
      <span className="subject-label">{note.subject}</span>
      <h3><button type="button" className="card-title-button">{note.title}</button></h3>
      <p className="note-description">{note.description}</p>
      <div className="syllabus-tags">
        {note.syllabus.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
        {note.syllabus.length > 2 && <span>+{note.syllabus.length - 2}</span>}
      </div>
      <div className="card-bottom">
        <div className="author-line">
          <span className={`avatar avatar-${note.initials.length > 0 ? note.initials.charCodeAt(0) % 4 : 0}`}>{note.initials}</span>
          <span><b>{note.author}</b><small>{note.college.split(',')[0]}</small></span>
        </div>
        <div className="card-actions">
          <button
            className={`card-action${note.upvoted ? ' is-upvoted' : ''}`}
            onClick={(event) => { event.stopPropagation(); onUpvote() }}
            aria-label={`${note.upvoted ? 'Remove upvote' : 'Upvote'} (${note.upvotes})`}
          >
            <ThumbsUp size={15} /> {note.upvotes}
          </button>
          <span className="card-action"><MessageCircle size={15} /> {note.comments.length}</span>
        </div>
      </div>
    </article>
  )
}

function NoteDialog({
  note,
  onClose,
  onUpvote,
  onComment,
}: {
  note: Note
  onClose: () => void
  onUpvote: () => void
  onComment: (text: string) => void
}) {
  const [comment, setComment] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const dialogRef = useRef<HTMLElement>(null)
  useDialogKeyboard(dialogRef, onClose)

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = comment.trim()
    if (!text) return
    onComment(text)
    setComment('')
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={dialogRef} className="dialog note-dialog" role="dialog" aria-modal="true" aria-labelledby="note-dialog-title" tabIndex={-1}>
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Close note details"><X size={19} /></button>
        <div className="dialog-scroll">
          <div className="detail-eyebrow"><span className={`file-badge file-${note.fileType.toLowerCase()}`}><FileText size={13} /> {note.fileType}</span><span>Shared {formatDate(note.createdAt)}</span></div>
          <span className="subject-label">{note.subject}</span>
          <h2 id="note-dialog-title">{note.title}</h2>
          <div className="detail-author">
            <span className="avatar avatar-0">{note.initials}</span>
            <span><b>{note.author}</b><small>{note.college}</small></span>
          </div>
          <p className="detail-description">{note.description}</p>
          <div className="metadata-grid">
            <div><span>COLLEGE / UNIVERSITY</span><b>{note.college}</b></div>
            <div><span>COURSE</span><b>{note.course}</b></div>
            <div><span>SEMESTER</span><b>Semester {note.semester}</b></div>
            <div><span>SUBJECT</span><b>{note.subject}</b></div>
          </div>
          <div className="detail-tags">{note.syllabus.map((tag) => <span key={tag}>{tag}</span>)}</div>
          <div className="detail-actions">
            <button className={`button ${note.upvoted ? 'button-upvoted' : 'button-secondary'}`} onClick={onUpvote}>
              <ThumbsUp size={16} /> {note.upvoted ? 'Upvoted' : 'Helpful'} · {note.upvotes}
            </button>
            <button className="button button-primary" onClick={() => setShowPreview((visible) => !visible)}>
              {showPreview ? <X size={16} /> : <ArrowDownToLine size={16} />}
              {showPreview ? 'Close preview' : 'Preview / download'}
            </button>
          </div>
          {showPreview && (
            <div className="preview-panel">
              <div className="preview-file"><FileText size={20} /><span><b>{note.fileName}</b><small>Student resource · Preview</small></span></div>
              <p>{note.description}</p>
              <div className="preview-outline"><b>Inside these notes</b>{note.syllabus.map((tag) => <span key={tag}><Check size={13} />{tag}</span>)}</div>
              <small className="preview-caption">This demo shows a preview card. File downloads will be available when storage is connected.</small>
            </div>
          )}
          <div className="discussion">
            <div className="discussion-heading"><div><h3>Discussion</h3><span>{note.comments.length} {note.comments.length === 1 ? 'thought' : 'thoughts'} from the community</span></div><MessageCircle size={19} /></div>
            <form className="comment-form" onSubmit={submitComment}>
              <span className="avatar avatar-gold">YO</span>
              <input aria-label="Write a comment" placeholder="Ask a question or share an insight..." value={comment} onChange={(event) => setComment(event.target.value)} />
              <button type="submit" className="send-button" aria-label="Post comment" disabled={!comment.trim()}><Send size={16} /></button>
            </form>
            <div className="comment-list">
              {note.comments.length ? note.comments.map((item) => (
                <div className="comment" key={item.id}>
                  <span className="avatar avatar-1">{item.initials}</span>
                  <div><div className="comment-meta"><b>{item.author}</b><span>{formatDate(item.createdAt)}</span></div><p>{item.text}</p></div>
                </div>
              )) : <p className="no-comments">No discussion yet. Be the first to share a thought.</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function UploadDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void
  onSubmit: (note: Note) => void
}) {
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const dialogRef = useRef<HTMLElement>(null)
  useDialogKeyboard(dialogRef, onClose)

  function submitNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const title = String(formData.get('title') ?? '').trim()
    const summary = String(formData.get('summary') ?? '').trim()
    const subject = String(formData.get('subject') ?? '')
    const college = String(formData.get('college') ?? '')
    const course = String(formData.get('course') ?? '')
    const semester = Number(formData.get('semester'))
    const syllabus = String(formData.get('syllabus') ?? '')
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    if (!title || !summary || !subject || !college || !course || !semester) {
      setError('Please complete each required field before sharing.')
      return
    }

    const extension = fileName.split('.').pop()?.toLowerCase()
    const fileType: Note['fileType'] =
      extension === 'pdf' ? 'PDF' : extension === 'doc' || extension === 'docx' ? 'DOC' : 'SUMMARY'
    onSubmit({
      id: crypto.randomUUID(),
      title,
      subject,
      semester,
      college,
      course,
      author: 'You',
      initials: 'YO',
      upvotes: 0,
      upvoted: false,
      fileType,
      fileName: fileName || 'study-notes-summary',
      description: summary,
      syllabus: syllabus.length ? syllabus : [subject],
      createdAt: new Date().toISOString(),
      comments: [],
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={dialogRef} className="dialog upload-dialog" role="dialog" aria-modal="true" aria-labelledby="upload-dialog-title" tabIndex={-1}>
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Close upload form"><X size={19} /></button>
        <div className="upload-heading">
          <span className="upload-icon"><Upload size={19} /></span>
          <div><div className="eyebrow eyebrow-muted">GIVE A LITTLE, GET A LOT</div><h2 id="upload-dialog-title">Share your notes</h2><p>Your notes could be someone’s exam-week breakthrough.</p></div>
        </div>
        <form className="upload-form" onSubmit={submitNote}>
          <label className="form-field form-full"><span>Note title <i>*</i></span><input name="title" placeholder="e.g. Constitutional Law — Fundamental Rights" required maxLength={100} /></label>
          <div className="form-row">
            <label className="form-field"><span>Subject <i>*</i></span><span className="select-wrap"><select name="subject" defaultValue="" required><option value="" disabled>Select subject</option>{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select><ChevronDown size={15} /></span></label>
            <label className="form-field"><span>Semester <i>*</i></span><span className="select-wrap"><select name="semester" defaultValue="" required><option value="" disabled>Select semester</option>{semesters.map((semester) => <option key={semester} value={semester}>Semester {semester}</option>)}</select><ChevronDown size={15} /></span></label>
          </div>
          <label className="form-field form-full"><span>College / University <i>*</i></span><span className="select-wrap"><select name="college" defaultValue="" required><option value="" disabled>Select your institution</option>{colleges.map((college) => <option key={college}>{college}</option>)}</select><ChevronDown size={15} /></span></label>
          <label className="form-field form-full"><span>Course <i>*</i></span><span className="select-wrap"><select name="course" defaultValue="" required><option value="" disabled>Select course</option>{courses.map((course) => <option key={course}>{course}</option>)}</select><ChevronDown size={15} /></span></label>
          <label className="form-field form-full"><span>Syllabus tags</span><input name="syllabus" placeholder="Separate topics with commas" maxLength={160} /></label>
          <label className="form-field form-full"><span>Short description <i>*</i></span><textarea name="summary" placeholder="What’s inside these notes? Who will they help?" required rows={3} maxLength={420} /></label>
          <label className="file-dropzone">
            <input type="file" accept=".pdf,.doc,.docx,.txt" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')} />
            {fileName ? <><span className="drop-icon drop-success"><Check size={19} /></span><span><b>{fileName}</b><small>Ready to share · file is simulated in this MVP</small></span></> : <><span className="drop-icon"><Upload size={19} /></span><span><b>Drop a file here, or <u>browse</u></b><small>PDF, DOC, or summary · file upload is simulated</small></span></>}
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-footer"><span><i>*</i> Required fields</span><button type="submit" className="button button-primary">Share with the community <ArrowUpRight size={16} /></button></div>
        </form>
      </section>
    </div>
  )
}

export default App
