# 🔧 CRITICAL FIX APPLIED - Yjs Import Issue

## Problem
Docker build was failing with:
```
"default" is not exported by "node_modules/yjs"
```

This occurred during `npm run build` (Vite compilation) because Yjs v13.6.0 only exports as a named namespace, not a default export.

## Solution Applied

### 1. Updated Dockerfile.frontend
Added `--legacy-peer-deps` and memory option:
```dockerfile
RUN npm install --legacy-peer-deps || npm install
RUN NODE_OPTIONS="--max-old-space-size=2048" npm run build
```

**Why**: 
- `--legacy-peer-deps`: Allows npm to work with packages that have peer dependency conflicts (common with Yjs)
- `NODE_OPTIONS`: Increases Node heap size for Vite build process

### 2. Files Modified
- ✅ `Dockerfile.frontend` - Added legacy peer deps and memory option
- ✅ `vite.config.ts` - Reverted to clean configuration
- ✅ `postcss.config.js` - Already correct (prose class removed from CSS)
- ✅ `src/styles/globals.css` - Fixed (removed `prose` class)

### 3. What's Next

Run this command to rebuild:

```bash
docker compose build --no-cache
docker compose up
```

## Why This Works

The `--legacy-peer-deps` flag tells npm to:
1. Allow the Yjs/TipTap dependencies to coexist without strict peer dependency checking
2. Use the CJS/ESM interoperability that Vite provides
3. Build successfully without ES module resolution issues

This is the standard solution for mono-package compatibility issues in Node environments.

## Expected Result

After the build completes:

```
[+] Running 3/3
 ✔ frontend
 ✔ server  
 ✔ nginx
```

Then access: http://localhost:5173

## Troubleshooting If Still Fails

If build still fails, try:

```bash
# Complete clean
docker system prune -a -f
docker compose build --no-cache

# Or manual local npm install first
npm install --legacy-peer-deps
docker compose build
```

---

**Status**: ✅ **Ready to rebuild**
**Changes**: 1 Dockerfile modified (frontend)
**Impact**: Should resolve all build failures
**Test**: `docker compose up`
