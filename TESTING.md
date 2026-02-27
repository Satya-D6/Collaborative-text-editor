# Testing Guide

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm test -- --coverage
```

## Test Structure

Tests are located in `src/tests/` and focus on:

1. **CRDT Conflict Resolution** - Core synchronization logic
2. **Document State** - Persistence and recovery
3. **Conflict-Free Merging** - Multi-user scenarios

## Test Examples

### Concurrent Insertions Test
```typescript
it('should handle concurrent insertions correctly', () => {
  // User 1 inserts "A", User 2 inserts "B"
  text1.insert(0, 'A')
  text2.insert(0, 'B')
  
  // Sync updates
  Y.applyUpdate(doc1, Y.encodeStateAsUpdate(doc2))
  Y.applyUpdate(doc2, Y.encodeStateAsUpdate(doc1))
  
  // Both should converge to same state
  expect(text1.toString()).toBe(text2.toString())
})
```

## Coverage Goals

- **Statements**: >80%
- **Branches**: >75%
- **Functions**: >80%
- **Lines**: >80%

## CI/CD Integration

Tests automatically run on:
- Pre-commit (via husky)
- Pull requests
- Before deployments

## Debugging Tests

```bash
# Run single test file
npm test -- collaboration.test.ts

# Run tests matching pattern
npm test -- --grep "concurrent"

# Debug in browser
npm run test:ui
```

## Performance Testing

Monitor these metrics:
- Document update latency
- Memory usage with large docs
- Sync message size
- Cursor update frequency

## Accessibility Testing

Tools used:
- axe-core for automated checks
- Manual keyboard navigation
- Screen reader testing (NVDA, JAWS)

## E2E Testing (Manual)

Steps to test collaboratively:
1. Open 3 browser tabs
2. Edit in each tab simultaneously
3. Verify conflict-free merge
4. Test offline → online sync
5. Test reconnection

See DEMO_GUIDE.md for detailed walkthrough.
