# Video Demonstration Script: Interactive Wall Calendar

**Approximate Duration**: 2 - 2.5 Minutes
**Format**: Screen Recording with voiceover (or professional text overlays).
**Tone**: Professional, technical, and comprehensive.

---

### Segment 1: Introduction (0:00 - 0:25)

**Visual**: Start recording full-screen. Display the calendar interface, highlighting the clean typography, the dynamically loaded hero image, and the integrated notes panel on the left. Briefly move the cursor to demonstrate the live environment.

**Audio/Voiceover**: 
"Hello, and welcome to this demonstration of the Interactive Wall Calendar. The objective of this project was to rebuild the classic wall calendar into a highly interactive, modern web component. Architected entirely on Next.js 14 and utilizing Framer Motion for animations, the application prioritizes a seamless user experience, robust state management, and a highly polished UI."

### Segment 2: Dynamic Theming & Color Extraction (0:25 - 0:55)

**Visual**: Click the Theme Toggle button. Demonstrate the fluid CSS gradient view transition shifting the application between light and dark modes. Next, navigate to the following month. Emphasize the new hero image loading, and highlight how the active selection colors automatically adapt to match the new image's palette.

**Audio/Voiceover**: 
"A major focus was placed on the design system. The application features a native View Transitions API implementation for fluid light and dark mode toggling. Furthermore, as we navigate between months, the application fetches a new hero image context. Using automated color extraction, the calendar dynamically calculates and applies dominant colors from the current photograph to tint the active UI elements, ensuring a cohesive layout."

### Segment 3: Animations & Navigation (0:55 - 1:15)

**Visual**: Navigate through several months sequentially. Display the smooth 3D flipping and dissolve-pop transitions updating the calendar grid.

**Audio/Voiceover**: 
"Navigation is designed to feel native and responsive. By leveraging Framer Motion, transitions between months utilize hardware-accelerated 3D flip and dissolve animations. This ensures that visual updates to the grid are continuous and refined, completely avoiding abrupt layout shifts."

### Segment 4: Advanced Range Selection & Keyboard Navigation (1:15 - 1:45)

**Visual**: Click a specific date. Then, hold `Shift` and hover over a date later in the week to display the visual highlight trail. Click to finalize the range selection. Next, utilize the keyboard `Arrow Keys` to navigate the grid, followed by `Shift + Arrow Keys` to adjust the selection range without the mouse.

**Audio/Voiceover**: 
"Regarding interaction design, the calendar supports comprehensive date-range targeting. Selecting a start date and holding `Shift` provides immediate visual feedback, tracking your potential timeline before committing. Additionally, the component is highly accessible via keyboard controls. Users can navigate individual cells with arrow keys or accurately expand their selection range using `Shift` modifiers, ensuring an efficient, mouse-free experience."

### Segment 5: Persistent Notes System (1:45 - 2:10)

**Visual**: Input text into the Notes panel. Delete a portion of the text, then press `Cmd+Z` (or `Ctrl+Z`) to demonstrate the undo functionality. Finally, refresh the browser window to verify that the notes successfully persist.

**Audio/Voiceover**: 
"The application also features an integrated, context-aware notes system. Rather than providing a standard global text area, notes are strictly bound to your currently selected date or range. Memory state is serialized and saved instantly to Local Storage to prevent data loss. We have also engineered a custom history stack, granting full Undo and Redo capabilities so users can easily recover from unintended actions."

### Segment 6: Responsive Design & Conclusion (2:10 - 2:30)

**Visual**: Open the browser's Developer Tools and adjust the viewport to mobile dimensions. Scroll down through the vertically stacked layout to showcase the hero image, calendar grid, and note panel. Conclude the recording.

**Audio/Voiceover**: 
"Finally, the architecture is fully responsive. On smaller viewports, the desktop grid seamlessly collapses into a focused, touch-friendly structure, ensuring that the application remains fully functional across all devices. Thank you for your time, and please refer to the README and source code for further technical implementation details."
