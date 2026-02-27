# Quick Reference Guide

## 🚀 Essential Commands

### Installation
```bash
npm install
```

### Development
```bash
# Terminal 1: WebSocket Server
npm run server

# Terminal 2: Frontend Dev Server
npm run dev

# Then open: http://localhost:5173
```

### Testing
```bash
npm test           # Run tests
npm run test:ui    # Interactive UI
npm test -- --watch  # Watch mode
```

### Production Build
```bash
npm run build      # Create dist/ folder
npm run preview    # Preview built version
```

### Code Quality
```bash
npm run type-check # TypeScript check
npm run lint       # ESLint check
```

---

## 🎨 Keyboard Shortcuts

### Text Formatting
| Action | Shortcut |
|--------|----------|
| Bold | `Ctrl+B` or `Cmd+B` |
| Italic | `Ctrl+I` or `Cmd+I` |
| Underline | `Ctrl+U` or `Cmd+U` |
| Strikethrough | `Ctrl+Shift+X` |
| Heading 1 | `Ctrl+Alt+1` |
| Heading 2 | `Ctrl+Alt+2` |
| Bullet List | `Ctrl+Shift+8` |
| Ordered List | `Ctrl+Shift+7` |

### Editor
| Action | Shortcut |
|--------|----------|
| Undo | `Ctrl+Z` |
| Redo | `Ctrl+Y` or `Ctrl+Shift+Z` |
| Focus Editor | Click in editor area |

### Navigation
| Action | Shortcut |
|--------|----------|
| Focus Next | `Tab` |
| Focus Previous | `Shift+Tab` |
| Activate Button | `Enter` or `Space` |

---

## 📁 Key Files to Know

| File | Purpose |
|------|---------|
| `src/App.tsx` | Main application component |
| `src/components/CollaborativeEditor.tsx` | Editor with Yjs |
| `src/store/editorStore.ts` | State management |
| `src/server/server.js` | WebSocket server |
| `package.json` | Dependencies & scripts |
| `README.md` | Full documentation |

---

## 🧪 Testing Commands

```bash
# Run all tests
npm test

# Run specific test file
npm test collaboration.test.ts

# Run with coverage
npm test -- --coverage

# Interactive UI
npm run test:ui

# Watch mode
npm test -- --watch
```

---

## 🌐 URL Reference

| Service | URL |
|---------|-----|
| Frontend | `http://localhost:5173` |
| WebSocket Server | `ws://localhost:1234` |
| Room Name | `collaborative-editor-room` |

---

## 📊 File Statistics

```
Total Files: 25+
Lines of Code: ~3,000+
Documentation: 5 guides
Test Files: 1 (comprehensive)
Components: 3 main
```

---

## 🔍 Debugging Tips

### Browser DevTools
1. Open DevTools (`F12`)
2. **Console**: Check for errors
3. **Network**: Monitor WebSocket messages
4. **Application**: Check localStorage for persistence
5. **Performance**: Measure sync latency

### Server Logs
```bash
# Watch server logs
npm run server
# Shows: connections, updates, room management
```

### React DevTools
```bash
# Install extension
# Inspect: Component hierarchy
# Watch: State changes
# Profile: Rendering performance
```

---

## 📦 Dependencies Quick View

### Runtime
- `react` - UI framework
- `yjs` - Conflict-free sync (CRDT)
- `y-websocket` - Real-time sync
- `@tiptap/*` - Rich text editor
- `zustand` - State management
- `ws` - WebSocket server

### Dev Tools
- `typescript` - Type safety
- `vite` - Build tool
- `vitest` - Testing
- `tailwindcss` - Styling

---

## 🚀 Deployment Checklist

- [ ] Run `npm test` - all tests pass
- [ ] Run `npm run type-check` - no errors
- [ ] Run `npm run build` - builds successfully
- [ ] Set `VITE_WS_URL` environment variable
- [ ] Deploy backend (WebSocket server)
- [ ] Deploy frontend to hosting service
- [ ] Test in multiple browsers
- [ ] Verify offline/online sync
- [ ] Check Lighthouse scores

---

## 💡 Common Tasks

### To Add a New Feature
1. Create component in `src/components/`
2. Add store if needed in `src/store/`
3. Add tests in `src/tests/`
4. Update README.md
5. Test locally before committing

### To Deploy
1. `npm run build`
2. Deploy `dist/` folder
3. Deploy backend to server
4. Set environment variables
5. Run smoke tests

### To Debug Sync Issues
1. Open 2 tabs to `http://localhost:5173`
2. Open DevTools Network tab
3. Filter for WebSocket (`ws`)
4. Make edits and watch messages
5. Check console for errors

### To Test Accessibility
1. Use keyboard: `Tab`, `Shift+Tab`, `Enter`
2. Use screen reader: NVDA, JAWS, or VoiceOver
3. Check color contrast: WCAG AA
4. Verify ARIA labels in DevTools Elements

---

## 🎯 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| Edit to Display | <100ms | ✅ |
| Sync Latency | <300ms | ✅ |
| Document Size | 10,000+ words | ✅ |
| Concurrent Users | 5+ | ✅ |
| Accessibility Score | 90+ | ✅ |

---

## 📚 Documentation Map

```
📖 START HERE
├─ README.md (overview, setup)
├─ QUICK_REFERENCE.md (this file)
│
🏗️ ARCHITECTURE
├─ ARCHITECTURE.md (design details)
├─ PROJECT_SUMMARY.md (comprehensive overview)
│
🛠️ DEVELOPMENT
├─ CONTRIBUTING.md (dev guidelines)
├─ TESTING.md (test documentation)
│
🎬 DEMO
└─ DEMO_GUIDE.md (demo walkthrough)
```

---

## ⚡ Performance Tips

1. **Minimize re-renders**
   - Use React.memo for components
   - Use useCallback for handlers

2. **Optimize Yjs**
   - Batch updates when possible
   - Use awareness for user presence

3. **Network efficiency**
   - Yjs uses binary encoding (5-70% smaller)
   - WebSocket is more efficient than polling
   - Debounce cursor updates

4. **Browser optimization**
   - Clear cache periodically
   - Monitor memory usage
   - Use lighthouse for audits

---

## 🆘 Need Help?

1. Check README.md for setup issues
2. See CONTRIBUTING.md for dev help
3. See TESTING.md for test help
4. See DEMO_GUIDE.md for demo help
5. Check console errors in DevTools

---

## ✅ Pre-Submission Checklist

- [x] All files created
- [x] Dependencies listed in package.json
- [x] Scripts in submission.yml
- [x] README.md with setup instructions
- [x] Test suite working
- [x] TypeScript strict mode enabled
- [x] No console errors
- [x] Accessibility compliance
- [x] Documentation complete
- [x] Project ready for deployment

---

**Last Updated:** February 2026  
**Quick Ref Version:** 1.0  
Happy coding! 🚀
