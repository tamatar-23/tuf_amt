# Video Demonstration Script: Interactive Wall Calendar

**Approximate Duration**: 1.5 - 2 Minutes
**Format**: Screen Recording (Loom/YouTube) with voiceover (or text overlays).

---

### Segment 1: Introduction & Aesthetic Overview (0:00 - 0:25)

**Visual**: Start recording full-screen on the desktop version. Ensure the window is wide enough to show the split side-by-side layout (Notes on left, Image + Calendar on right). Idle on the screen for a moment to let the viewer absorb the visual.

**Audio/Voiceover**: 
"Hello! Today I'm walking through my implementation of the Interactive Wall Calendar component. The goal here was to bridge the tactile feel of a physical wall calendar with modern web functionality. The entire component is built on top of Next.js 14 using the App Router, with styling driven by Tailwind CSS and animations handled by Framer Motion. 

Visually, I decided to take creative liberty with the theming. Everything is meticulously styled using the classic Default Dark+ color palette from VS Code, giving it a premium, developer-centric aesthetic."

### Segment 2: Core Calendar Navigation (0:25 - 0:45)

**Visual**: Click the 'Next Month' arrows a few times. Point out how the hero image instantly changes to map to that specific month via a randomized seed from `picsum.photos`, keeping the visual anchor fresh. Watch the Framer Motion layout shift.

**Audio/Voiceover**: 
"At the top of the timeline, we have our prominent hero image. As we click through the months using the navigation arrows, you'll see two things: First, the grid smoothly animates between states thanks to Framer Motion. Second, the hero image dynamically fetches a fresh asset specific to the chosen month ensuring the design doesn't feel stagnant."

### Segment 3: Range Selection feature (0:45 - 1:10)

**Visual**: Mouse over the days inside the grid. Show the subtle hover effect. Click on the 4th of the month. Then slowly drag/move your mouse down to the 14th without clicking. Show the semi-transparent highlight trail mapping the trajectory. Finally, click on the 14th to lock the selection.

**Audio/Voiceover**: 
"Moving into interaction: the calendar supports dynamic date-range selection. By clicking a start date, the complex `date-fns` logic begins tracing your cursor, providing real-time visual feedback of the days spanning your selection. Clicking again definitively locks the end date. The state logic recalculates edges rapidly to ensure the UI feels snappy and responsive."

### Segment 4: Integrated Notes Logic (1:10 - 1:30)

**Visual**: Highlight the notes panel on the left sidebar. Type a quick arbitrary memo like "Design review week". Then, click back into the calendar grid on a *single* new day—notice the Notes panel resets. Type something else here. Refresh the entire page to show the notes don't disappear.

**Audio/Voiceover**: 
"On the left, we have the integrated notes panel. This isn't just a global notepad. The context here binds natively to whatever range you currently have selected inside the context state—meaning you can write memos for an entire month, or scope them uniquely down to a specific date interval. To keep the project heavily frontend-focused, all of this state is serialized directly to your browser's Local Storage, surviving un-intended refreshes."

### Segment 5: Mobile Responsiveness (1:30 - 1:50)

**Visual**: Open the browser's developer tools and toggle "Device Toolbar" to shrink the viewport down to an iPhone/mobile size. Scroll cleanly from the top (Hero Image), through the calendar grid, down to the Notes section at the bottom.

**Audio/Voiceover**: 
"Finally, focusing on responsiveness. The spatial arrangement of a wall calendar isn't ideal for vertical phone screens. By leveraging CSS grid layouts and flex boundaries, the desktop's side-by-side view gracefully collapses under mobile constraints. The hero image and calendar stack seamlessly on top, while the notes panel shifts to the bottom, ensuring the application remains totally functional and incredibly touch-friendly regardless of the device you are holding."

**Visual**: Give a quick scrub of the calendar grid one last time on mobile to show touch-friendly button sizes, then end recording.

**Audio/Voiceover**: 
"Thank you for reviewing the project. The source code and README are attached in the submission!"
