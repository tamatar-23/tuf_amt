# Interactive Wall Calendar Component

A production-ready, highly interactive calendar component built for the web. The implementation focuses strictly on frontend engineering, prioritizing component architecture, CSS layout structures, state management, and interaction design over backend persistence frameworks.

## Architecture & Technology Stack

The project utilizes a modern React ecosystem. 

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Date Utilities**: date-fns
- **Icons**: lucide-react

### Component Composition

The application is architected around a compound component model managed by a shared React Context.

- `CalendarContext`: Acts as the central state manager. It handles the local state for the current viewing month, the specific date selection range (start and end edges), the actively hovered day for drag-selection rendering, and note manipulation.
- `WallCalendar`: The primary layout orchestrator. It manages the responsive structural shifts (stacked layout on mobile vs. split view on desktop) and dynamically fetches hero imagery from `picsum.photos` based on the month.
- `CalendarGrid`: Handles the complex logic of generating the monthly day grid. It calculates the padding for days extending from the previous and upcoming months to maintain a constant 7-column layout. It utilizes framer-motion for `AnimatePresence` layout transitions when navigating between months.
- `NotesPanel`: A dynamic text entry component. It utilizes `localStorage` for frontend-only state persistence. The context of the note taking automatically bounds to either the entire active month or the explicit date range currently selected in the calendar grid.
- `CalendarHeader`: Contains standard chronological navigation functionality to increment or decrement the active month view.

## Interaction & State Management Models

- **Date Range Selection**: The user interacts with the `CalendarGrid` to establish a boundary range. A single click defines `selection.start`. Subsequent hover events update the `hoveredDay` state to calculate and render the active path trace highlighting before establishing `selection.end` on a secondary click. 
- **Persistency Mechanism**: The `NotesData` is serialized mapping ISO date formats (or combination string ranges like `yyyy-MM-dd_yyyy-MM-dd`) to text strings. The values are automatically serialized into `localStorage` stringified JSON objects during the component lifecycle via an effect hook. 

## Design System Integration (VS Code Dark+)

The styling architecture abandons typical generic primary colors in favor of a specific dark mode variant modeled entirely after the VS Code Default Dark+ aesthetic. TailwindCSS variables are deeply mapped globally:

- Editor Background: `#1e1e1e`
- Sidebar/Layer Background: `#252526`
- Interface Borders: `#333333`
- Dominant Accent: `#007acc`
- Reading Text: `#cccccc`

## Running the Application Locally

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

5. Access the component natively at `http://localhost:3000`.
