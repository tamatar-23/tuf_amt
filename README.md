# Interactive Wall Calendar Component

A production-ready, highly interactive calendar component built for the web. The implementation focuses strictly on frontend engineering, prioritizing component architecture, aesthetic design systems, robust interaction models, and state management.

## Architecture & Technology Stack

The project utilizes a modern React ecosystem: 

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 & custom CSS meshes
- **Animations**: Framer Motion & Native View Transitions API
- **Date Utilities**: date-fns
- **Color Extraction**: color-thief-react
- **Theming**: next-themes
- **Icons**: lucide-react

### Component Composition

The application is architected around a compound component model managed by a shared React Context.

- `CalendarContext`: Acts as the central state manager. It handles date selection edge tracking, active anchor dates for ranges, Undo/Redo historical stacks for notes, and controls `Shift` key selection math.
- `WallCalendar`: The primary layout orchestrator. It manages the responsive structural layout and leverages `color-thief-react` to extract dominant colors directly from the dynamically fetched `picsum.photos` hero image based on the active month.
- `CalendarGrid`: Handles the complex logic of generating the monthly day grid. It employs `framer-motion` to construct a seamless "Dissolve Pop" animation when transferring between months, and binds native keyboard navigation hooks for `Shift+Arrow` date targeting.
- `NotesPanel`: A resilient text entry system holding an encapsulated Undo/Redo memory stack. It bounds dynamically to whichever specific isolated date, range of dates, or active month you are browsing, persisting instantly to `localStorage`.
- `CalendarHeader`: Contains chronological navigation to increment/decrement the month and dynamically features the current year mapped to an embedded typography variant.

## Interaction & State Management Models

- **Zero-Lag Native Selection**: Implements standard OS-style date targeting. 
  - A plain `Click` locks an isolated Date to your cursor instantly (clearing past ranges). 
  - Holding `Shift + Click` generates a fluid timeline spanning from your established anchor forward (or backward).
  - Hovering the mouse across dates while actively holding `Shift` physically traces potential timelines through active visual styling before committing.
- **Keyboard Mastery**: Binds standard Arrow Key operations for cell-jumping, paired beautifully with `Shift` modifications for rapid date scaling. `Cmd+Z` / `Cmd+Shift+Z` are bound internally preventing disastrous loss of saved notes.
- **Persistency Mechanism**: The `NotesData` is serialized mapping ISO date formats (e.g., `yyyy-MM-dd_yyyy-MM-dd`) to text strings.

## Refined Design System

The layout abandons generic templates in favor of a polished, bespoke profile:

- **Theme Toggling**: Features deep OS-linking light/dark mode implementations toggled alongside a gorgeous, animated fluid CSS gradient `View Transition`.
- **Dynamic Hue Coloring**: The rigid `VS Code Dark+` boundary constraints have been elevated; instead of static `#007acc`, each new month dynamically generates its core aesthetic palette mathematically by scanning its respective Hero photograph block, tinting the active selection backgrounds appropriately.
- **Top Tier Typography**: Anchors modern styles using strict Next/Font imports natively (Google's `Outfit` for display and `Inter` for technical text.)

## Running the Web App Locally

1. Clone or download the repository.
2. Ensure you have Node.js installed on your system.
3. Install dependencies from the project root:

```bash
npm install
```

4. Spin up the Next.js development server:

```bash
npm run dev
```

5. Access the component directly at `http://localhost:3000`.
