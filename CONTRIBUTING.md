# Contributing Guide

## Development Workflow

### 1. Local Setup
```bash
git clone <repo-url>
cd collaborative-editor
npm install
```

### 2. Running Development Environment
```bash
# Terminal 1: Start WebSocket server
npm run server

# Terminal 2: Start Vite dev server
npm run dev
```

### 3. Making Changes

#### Frontend Changes
- Edit files in `src/components/`, `src/store/`, `src/styles/`
- Changes hot-reload automatically in Vite
- Test in multiple browser tabs

#### Test Changes
- Add tests in `src/tests/`
- Run tests: `npm test`
- Check coverage: `npm test -- --coverage`

### 4. Code Quality

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run lint -- --fix
```

## Architecture Guidelines

### Component Structure
- Keep components small and focused
- Use React hooks for state management
- Prop drill or use Zustand store for global state

### State Management
- Use Zustand for app-wide state
- Use React state for UI-only state
- Never mutate Yjs data directly

### Testing
- Unit tests for logic (utils, stores)
- Integration tests for components
- E2E tests for workflows
- Aim for >80% coverage

## Git Workflow

1. Create feature branch: `git checkout -b feature/name`
2. Make commits: `git commit -m "Clear description"`
3. Push to remote: `git push origin feature/name`
4. Create Pull Request with description

### Commit Messages
```
type(scope): description

- More detailed explanation
- Motivation for change
- Related issue numbers
```

Types: feat, fix, docs, style, refactor, test, chore

## Performance Considerations

- Monitor document size and edit frequency
- Use debouncing for cursor updates
- Optimize re-renders with React.memo
- Profile with Chrome DevTools

## Deployment

### Build for Production
```bash
npm run build
# Output in dist/ directory
```

### Deploy Frontend
- Vercel: Connect GitHub repo, auto-deploys on push
- Netlify: Same process as Vercel
- Traditional: Build locally, upload to web server

### Deploy Backend
Options:
1. **Heroku**: `git push heroku main`
2. **Railway**: Connect GitHub repo
3. **Replit**: Instant deployment
4. **Self-hosted**: Deploy to your own server

## Documentation

- Update README.md for major changes
- Add JSDoc comments for functions
- Document component props with TypeScript
- Include usage examples

## Release Process

1. Update version in package.json
2. Update CHANGELOG
3. Create git tag: `git tag v1.0.0`
4. Push tag: `git push --tags`
5. Create GitHub release with notes

## Code Review Checklist

- [ ] Code follows project style
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No console errors/warnings
- [ ] Performance impact considered
- [ ] Accessibility maintained
- [ ] Security implications reviewed

## Common Issues & Solutions

### WebSocket Connection Fails
```bash
# Check if server is running
npm run server

# Check port availability
lsof -i :1234  # macOS/Linux
netstat -ano | findstr :1234  # Windows
```

### Hot Reload Not Working
```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Restart dev server
npm run dev
```

### Type Errors
```bash
# Update TypeScript
npm install -D typescript@latest

# Run type check
npm run type-check
```

## Questions or Need Help?

- Check existing issues
- Create new issue with detailed description
- Include: steps to reproduce, expected behavior, actual behavior
- Attach screenshots/logs if relevant

Happy coding! 🚀
