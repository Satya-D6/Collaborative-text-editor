# Video Demo Script - Collaborative Editor

## Setup
1. Start WebSocket server: `npm run server`
2. Start dev server: `npm run dev`
3. Open 3 browser tabs to `http://localhost:5173`
4. Open with screen recording tool (OBS, ScreenFlow, etc.)

## Demo Walkthrough (2-5 minutes)

### Part 1: Introduction (30 seconds)
- Show title: "Collaborative Text Editor"
- Highlight key features on screen
- Show 3 browser tabs open

### Part 2: Real-Time Collaboration (1 minute)
- In Tab 1: Type "Welcome to our collaborative editor!"
- Watch it appear in Tab 2 and Tab 3 in real-time
- In Tab 2: Add some bold text "**Powerful**"
- Show formatting appears in all tabs
- In Tab 3: Create a bullet list

### Part 3: Concurrent Editing (1 minute)
- Position all 3 tabs side-by-side
- Type simultaneously in all tabs
- Show text appears in all without conflicts
- Highlight different user colors in user list
- Show typing indicators

### Part 4: User Presence (30 seconds)
- Show active users panel at top
- Highlight each user with unique color
- Show "User is typing" indicator
- Stop typing and show indicator disappears

### Part 5: Text Formatting (30 seconds)
- Demonstrate toolbar buttons
- Apply Bold, Italic, Underline
- Create headings (H1, H2)
- Create ordered and bullet lists
- Show formatting syncs across all users

### Part 6: Offline Sync (30 seconds)
- Disconnect internet on one tab
- Edit text in that tab
- Re-enable internet
- Show automatic sync without data loss
- Demonstrate no conflicts despite offline edits

### Part 7: Keyboard Navigation (30 seconds)
- Use Tab to navigate toolbar
- Use Ctrl+B for bold
- Use Ctrl+Shift+8 for bullet list
- Show full keyboard accessibility

### Part 8: Performance (30 seconds)
- Paste large text block
- Show character/word count update
- Demonstrate no lag with large documents
- Show smooth cursor updates across users

## Talking Points

1. **Architecture**: Built with Yjs CRDT for conflict-free collaboration
2. **Real-time**: WebSocket provides sub-300ms latency
3. **Scalable**: Handles 5+ concurrent users smoothly
4. **Resilient**: Automatic reconnection and offline support
5. **Accessible**: Full keyboard navigation and screen reader support

## Recording Tips
- Use 1080p or higher resolution
- Clear any sensitive information
- Test microphone audio levels
- Have a clean desktop
- Use readable font sizes
- Close unnecessary tabs/windows

## File Requirements
- Format: MP4 or WebM
- Duration: 2-5 minutes
- Resolution: 1080p minimum
- Audio: Clear narration recommended
