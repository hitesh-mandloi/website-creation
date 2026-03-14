# Community Website — Full Project Prompt

> **Instructions:** Copy this entire prompt and paste it into any LLM (Claude, ChatGPT, Gemini, etc.) to scaffold and build the project. You can execute it in one shot or section by section.

---

## Role & Context

You are a senior full-stack developer. I need you to build a **community website for a residential neighborhood** using **Next.js (App Router)** with **TypeScript**, **Tailwind CSS**, and **Supabase** as the backend (database + file storage + auth).

The site will be hosted on **Vercel**. It should be production-ready, responsive (mobile-first), and support **bilingual content (English / Japanese)** in the future.

---

## Tech Stack (strict)

| Layer | Technology | Notes |
|-------|-----------|-------|
| Framework | Next.js 14+ (App Router) | Use `app/` directory, server components by default |
| Language | TypeScript | Strict mode enabled |
| Styling | Tailwind CSS | With `@tailwindcss/forms` and `@tailwindcss/typography` plugins |
| Database | Supabase (PostgreSQL) | Free tier. Use `@supabase/supabase-js` |
| File Storage | Supabase Storage | For gallery images and uploaded documents |
| Auth | Supabase Auth | Email/password for admin panel only |
| Hosting | Vercel | Auto-deploy from GitHub |
| Form Validation | React Hook Form + Zod | Client + server-side validation |
| Icons | Lucide React | Lightweight icon set |
| Image Optimization | Next.js `<Image />` | With Supabase storage URLs in `next.config.js` |

---

## Project Structure

Generate the following file/folder structure exactly:

```
community-site/
├── app/
│   ├── layout.tsx                    # Root layout: Navbar + Footer wrapper
│   ├── page.tsx                      # Homepage: hero banner, quick links, latest announcements
│   ├── globals.css                   # Tailwind imports + custom CSS variables
│   │
│   ├── about/
│   │   └── page.tsx                  # About: community info, rules, location map embed
│   │
│   ├── register/
│   │   └── page.tsx                  # Registration form (public-facing)
│   │
│   ├── members/
│   │   └── page.tsx                  # Resident directory (searchable, filterable list)
│   │
│   ├── events/
│   │   ├── page.tsx                  # Events listing (upcoming + past)
│   │   └── [id]/
│   │       └── page.tsx              # Single event detail page (dynamic route)
│   │
│   ├── gallery/
│   │   └── page.tsx                  # Photo gallery with lightbox
│   │
│   ├── announcements/
│   │   └── page.tsx                  # Community notices / bulletins
│   │
│   ├── admin/
│   │   ├── layout.tsx                # Admin layout with auth guard
│   │   ├── page.tsx                  # Admin dashboard overview
│   │   ├── members/
│   │   │   └── page.tsx              # Manage / approve registrations
│   │   ├── events/
│   │   │   └── page.tsx              # Create / edit / delete events
│   │   ├── announcements/
│   │   │   └── page.tsx              # Create / edit / delete announcements
│   │   └── gallery/
│   │       └── page.tsx              # Upload / manage gallery images
│   │
│   └── api/
│       ├── register/
│       │   └── route.ts              # POST: handle registration form submission
│       └── contact/
│           └── route.ts              # POST: handle contact form
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                # Responsive nav with mobile hamburger menu
│   │   └── Footer.tsx                # Footer with community contact info
│   ├── home/
│   │   ├── HeroBanner.tsx            # Full-width hero section
│   │   ├── QuickLinks.tsx            # Grid of icon cards (Register, Events, etc.)
│   │   └── LatestAnnouncements.tsx   # 3 most recent announcements preview
│   ├── forms/
│   │   ├── RegistrationForm.tsx      # Multi-field form with validation
│   │   └── ContactForm.tsx           # Simple contact/inquiry form
│   ├── cards/
│   │   ├── MemberCard.tsx            # Resident info card (name, unit, avatar)
│   │   ├── EventCard.tsx             # Event preview card with date badge
│   │   └── AnnouncementCard.tsx      # Announcement preview snippet
│   ├── gallery/
│   │   └── ImageGallery.tsx          # Grid layout with lightbox modal
│   └── ui/
│       ├── Button.tsx                # Reusable button component
│       ├── Input.tsx                 # Styled form input
│       ├── Modal.tsx                 # Generic modal/dialog
│       ├── Badge.tsx                 # Status/category badge
│       ├── SearchBar.tsx             # Search input with debounce
│       └── Pagination.tsx            # Page navigation
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts                 # Browser Supabase client (createBrowserClient)
│   │   ├── server.ts                 # Server Supabase client (createServerClient)
│   │   └── admin.ts                  # Service role client for admin operations
│   ├── validators/
│   │   ├── registration.ts           # Zod schema for registration form
│   │   └── event.ts                  # Zod schema for event creation
│   └── utils.ts                      # Helpers: date formatting, slug generation, etc.
│
├── types/
│   └── index.ts                      # TypeScript interfaces: Resident, Event, Announcement, GalleryImage
│
├── public/
│   ├── images/
│   │   ├── logo.svg                  # Community logo
│   │   ├── hero-banner.jpg           # Homepage hero image (placeholder)
│   │   └── placeholder-avatar.png    # Default member avatar
│   └── docs/                         # Static downloadable documents (community rules PDF, etc.)
│
├── .env.local.example                # Template for environment variables
├── next.config.js                    # Image domains config for Supabase
├── tailwind.config.ts                # Tailwind customization
├── tsconfig.json
├── package.json
└── README.md                         # Setup instructions, env var guide
```

---

## Database Schema (Supabase SQL)

Generate a `supabase/schema.sql` file with the following tables. Use Row Level Security (RLS) policies.

```sql
-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- RESIDENTS (registration data)
-- ============================================================
CREATE TABLE residents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  unit_number TEXT NOT NULL,          -- apartment/house number
  building_name TEXT,                 -- optional building identifier
  move_in_date DATE,
  household_size INTEGER DEFAULT 1,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  avatar_url TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- EVENTS
-- ============================================================
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  event_date TIMESTAMPTZ NOT NULL,
  end_date TIMESTAMPTZ,
  location TEXT NOT NULL,             -- e.g., "Community Hall, Building A"
  image_url TEXT,
  category TEXT DEFAULT 'general' CHECK (category IN ('general', 'meeting', 'festival', 'maintenance', 'social')),
  is_published BOOLEAN DEFAULT true,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ANNOUNCEMENTS
-- ============================================================
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  body TEXT NOT NULL,                 -- supports markdown
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
  is_pinned BOOLEAN DEFAULT false,
  is_published BOOLEAN DEFAULT true,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- GALLERY IMAGES
-- ============================================================
CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  url TEXT NOT NULL,                  -- Supabase Storage URL
  caption TEXT,
  album TEXT DEFAULT 'general',       -- group photos by album
  uploaded_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- CONTACT MESSAGES
-- ============================================================
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Residents: anyone can insert (register), only admins can read/update
ALTER TABLE residents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can register" ON residents FOR INSERT WITH CHECK (true);
CREATE POLICY "Only approved residents are publicly visible" ON residents FOR SELECT USING (status = 'approved');

-- Events: public read, admin write
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published events are public" ON events FOR SELECT USING (is_published = true);
CREATE POLICY "Admins can manage events" ON events FOR ALL USING (auth.role() = 'authenticated');

-- Announcements: public read, admin write
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published announcements are public" ON announcements FOR SELECT USING (is_published = true);
CREATE POLICY "Admins can manage announcements" ON announcements FOR ALL USING (auth.role() = 'authenticated');

-- Gallery: public read, admin write
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Gallery is public" ON gallery_images FOR SELECT USING (true);
CREATE POLICY "Admins can manage gallery" ON gallery_images FOR ALL USING (auth.role() = 'authenticated');

-- Contact messages: anyone can insert, admin can read
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send message" ON contact_messages FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can read messages" ON contact_messages FOR SELECT USING (auth.role() = 'authenticated');

-- ============================================================
-- INDEXES
-- ============================================================
CREATE INDEX idx_events_date ON events(event_date DESC);
CREATE INDEX idx_announcements_created ON announcements(created_at DESC);
CREATE INDEX idx_residents_status ON residents(status);
CREATE INDEX idx_gallery_album ON gallery_images(album);

-- ============================================================
-- STORAGE BUCKETS (run in Supabase dashboard or via API)
-- ============================================================
-- Create buckets: 'gallery' (public), 'avatars' (public), 'documents' (public)
```

---

## Page-by-Page Implementation Requirements

### 1. Homepage (`app/page.tsx`)
- Full-width **hero banner** with community name, tagline, and a CTA button ("Register Now")
- **Quick Links** section: 4-6 icon cards linking to Register, Events, Gallery, About
- **Latest Announcements**: fetch 3 most recent from Supabase, show title + date + truncated body
- **Upcoming Events**: fetch next 3 events, show EventCard components
- Responsive: stacks vertically on mobile

### 2. About Page (`app/about/page.tsx`)
- Static content sections: community history, rules & guidelines, facilities
- Embedded Google Map showing community location (use iframe embed)
- Contact information block
- Optional: downloadable PDF of community rules from `/public/docs/`

### 3. Registration Page (`app/register/page.tsx`)
- **RegistrationForm** component using React Hook Form + Zod validation
- Fields: Full Name*, Email*, Phone, Unit Number*, Building Name, Move-in Date, Household Size, Emergency Contact (name + phone)
- Client-side validation with inline error messages
- On submit: POST to `/api/register/route.ts` → insert into `residents` table with status='pending'
- Show success message with "Your registration is pending approval" notice
- Prevent duplicate submissions (disable button, show loading spinner)

### 4. Members Directory (`app/members/page.tsx`)
- Fetch only `status='approved'` residents from Supabase
- Display as a grid of **MemberCard** components (avatar, name, unit, building)
- **SearchBar** to filter by name or unit number (client-side filtering)
- Do NOT show email/phone publicly (privacy) — only name, unit, building
- Pagination if > 20 members

### 5. Events Listing (`app/events/page.tsx`)
- Fetch all published events, sorted by date descending
- Split into "Upcoming" and "Past" sections with visual separator
- Each event shows: **EventCard** with title, date badge, location, category badge, image thumbnail
- Category filter tabs: All / Meeting / Festival / Social / Maintenance
- Click card → navigate to `/events/[id]`

### 6. Event Detail (`app/events/[id]/page.tsx`)
- Fetch single event by ID (server component)
- Full image display, complete description (render markdown if present)
- Date, time, location details
- "Back to Events" link
- Generate static params for published events (SSG)

### 7. Gallery (`app/gallery/page.tsx`)
- Fetch images from `gallery_images` table
- Display as responsive masonry/grid layout
- Filter by album (tabs or dropdown)
- Click image → lightbox modal (ImageGallery component with prev/next navigation)
- Lazy load images with blur placeholder

### 8. Announcements (`app/announcements/page.tsx`)
- Fetch all published announcements, newest first
- Pinned announcements always appear at top with a visual indicator (pin icon, colored border)
- Priority badges: urgent (red), high (orange), normal (blue), low (gray)
- Expandable content: show first 2 lines, click to expand full body
- Pagination

### 9. Admin Panel (`app/admin/`)
- **Auth guard**: redirect to login if not authenticated (Supabase Auth)
- **Dashboard** (`admin/page.tsx`): summary cards showing counts (pending registrations, upcoming events, unread messages)
- **Manage Members** (`admin/members/page.tsx`): table of all residents with status filter, approve/reject buttons
- **Manage Events** (`admin/events/page.tsx`): CRUD interface — create new event with form, edit existing, delete with confirmation
- **Manage Announcements** (`admin/announcements/page.tsx`): CRUD interface — create/edit/delete, toggle pinned/published
- **Manage Gallery** (`admin/gallery/page.tsx`): upload images to Supabase Storage, set captions and albums, delete images

---

## Design & Styling Requirements

- **Color palette**: Use a warm, community-friendly palette:
  - Primary: `#2563EB` (blue-600) — trust, reliability
  - Secondary: `#059669` (emerald-600) — community, growth
  - Accent: `#F59E0B` (amber-500) — warmth, welcome
  - Neutrals: Tailwind gray scale
  - Urgent/alert: `#DC2626` (red-600)
- **Typography**: Use system font stack (`font-sans` in Tailwind). Headings should be bold and clearly hierarchical.
- **Spacing**: Consistent use of Tailwind spacing scale. Sections separated by `py-12` to `py-16`.
- **Cards**: Rounded corners (`rounded-xl`), subtle shadow (`shadow-md`), white background. Hover state with slight lift (`hover:shadow-lg hover:-translate-y-1 transition`).
- **Mobile-first**: All layouts must work on 320px width and up. Use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`).
- **Dark mode**: Not required for v1, but structure CSS variables so it's easy to add later.
- **Loading states**: Skeleton loaders for data-fetching pages. Spinner for form submissions.
- **Empty states**: Friendly messages when no events/announcements/members exist yet ("No upcoming events. Check back soon!")

---

## API Routes

### `POST /api/register` (`app/api/register/route.ts`)
```
Request body: { full_name, email, phone?, unit_number, building_name?, move_in_date?, household_size?, emergency_contact_name?, emergency_contact_phone? }
Validation: Zod schema (server-side)
Action: Insert into `residents` table with status='pending'
Response: { success: true, message: "Registration submitted" } or { success: false, errors: [...] }
Rate limit: Basic check (optional — store IP + timestamp)
```

### `POST /api/contact` (`app/api/contact/route.ts`)
```
Request body: { name, email, subject?, message }
Validation: Zod schema
Action: Insert into `contact_messages` table
Response: { success: true } or { success: false, errors: [...] }
```

---

## Environment Variables (`.env.local.example`)

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Site
NEXT_PUBLIC_SITE_NAME=Our Community
NEXT_PUBLIC_SITE_URL=https://your-community.vercel.app

# Optional: Google Maps embed
NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL=https://www.google.com/maps/embed?pb=...
```

---

## Implementation Order (step by step)

Follow this exact order. After each step, confirm the code compiles with `npm run build` before moving on.

1. **Project setup**: `npx create-next-app@latest community-site --typescript --tailwind --app --src-dir=false`
2. **Install dependencies**: `npm install @supabase/supabase-js @supabase/ssr react-hook-form @hookform/resolvers zod lucide-react`
3. **Configure**: `tailwind.config.ts`, `next.config.js` (image domains), `.env.local`
4. **Supabase clients**: Create `lib/supabase/client.ts`, `server.ts`, `admin.ts`
5. **Types**: Define all interfaces in `types/index.ts`
6. **Layout + UI components**: `Navbar`, `Footer`, `Button`, `Input`, `Badge`, `Modal`
7. **Homepage**: `HeroBanner`, `QuickLinks`, `LatestAnnouncements` + wiring
8. **About page**: Static content + map embed
9. **Registration**: `RegistrationForm` + API route + Zod schema
10. **Members directory**: `MemberCard` + search + pagination
11. **Events**: Listing page + detail page + `EventCard`
12. **Announcements**: Listing page + `AnnouncementCard`
13. **Gallery**: `ImageGallery` + lightbox
14. **Admin panel**: Auth guard + dashboard + CRUD pages for all entities
15. **Polish**: Loading states, error boundaries, empty states, SEO metadata
16. **Deploy**: Push to GitHub → connect to Vercel → set env vars → deploy

---

## Quality Checklist

Before considering the project complete, verify:

- [ ] All pages render without errors (`npm run build` succeeds)
- [ ] Registration form validates and submits correctly
- [ ] Members page only shows approved residents
- [ ] Events page splits upcoming vs past correctly
- [ ] Gallery lightbox opens/closes and navigates
- [ ] Admin panel requires authentication
- [ ] Admin can approve/reject registrations
- [ ] Admin can CRUD events, announcements, gallery images
- [ ] All pages are responsive (test at 320px, 768px, 1024px, 1440px)
- [ ] Images use Next.js `<Image />` with proper sizing
- [ ] No TypeScript errors in strict mode
- [ ] All Supabase queries have error handling
- [ ] Forms show loading state during submission
- [ ] Empty states display friendly messages
- [ ] SEO: each page has unique `<title>` and `<meta description>`

---

## Output Format

Please generate ALL files with complete, production-ready code. Do not use placeholder comments like `// TODO` or `// implement later`. Every component should be fully functional.

Start with Step 1 and proceed through Step 16 in order. After each major step, show me the files created and confirm readiness before moving to the next.
