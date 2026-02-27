# Collaborative Text Editor

A production-grade, real-time collaborative text editor built with React, TypeScript, Yjs (CRDT), and Docker.

## Features

- ✅ **Real-time Collaboration**: Multiple users can edit the same document simultaneously
- ✅ **CRDT-based Synchronization**: Uses Yjs for conflict-free distributed state management
- ✅ **Local Persistence**: Automatic localStorage backup of document state
- ✅ **WebSocket Communication**: Real-time sync via ws (WebSocket library)
- ✅ **User Presence**: See who's editing in real-time with cursor positions and colors
- ✅ **Docker Support**: Complete Docker and Docker Compose setup for easy deployment
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Hot Reload**: Development mode with Vite hot module replacement
- ✅ **Tailwind CSS**: Modern, responsive UI styling
- ✅ **Production Ready**: Nginx configuration and production Docker setup included

## Tech Stack

### Frontend
- **React 18**: UI library
- **TypeScript 5**: Type-safe development
- **Vite 5**: Lightning-fast build tool
- **TailwindCSS 3**: Utility-first CSS framework
- **Zustand 4**: Lightweight state management
- **Lucide React**: Beautiful icon library

### Collaboration & State
- **Yjs 13.6**: CRDT library for conflict-free state management
- **y-websocket 1.5**: WebSocket provider for Yjs
- **y-prosemirror 1.15**: TipTap integration for collaborative editing

### Backend & Deployment
- **Node.js 18**: JavaScript runtime
- **WebSocket (ws 8.14)**: Real-time communication
- **Docker & Docker Compose**: Containerization
- **Nginx**: Production reverse proxy

## Getting Started

### Prerequisites
- Node.js 18+
- Docker & Docker Compose (for containerized deployment)
- Git

### Installation

#### Local Development (without Docker)

1. **Clone the repository**
   ```bash
   git clone https://github.com/Satya-D6/Collaborative-text-editor.git
   cd Collaborative-text-editor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **In another terminal, start WebSocket server**
   ```bash
   npm run server
   ```

5. **Open in browser**
   ```
   http://localhost:5173
   ```

#### Docker Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/Satya-D6/Collaborative-text-editor.git
   cd Collaborative-text-editor
   ```

2. **Start with Docker Compose (Development)**
   ```bash
   docker compose -f docker-compose.dev.yml up
   ```

3. **Open in browser**
   ```
   http://localhost:5173
   ```

#### Docker Production

1. **Build production images**
   ```bash
   docker compose build
   ```

2. **Start production containers**
   ```bash
   docker compose up
   ```

3. **Access via Nginx**
   ```
   http://localhost:80
   ```

## Project Structure

```
collaborative-text-editor/
├── src/
│   ├── components/          # React components
│   │   ├── CollaborativeEditor.tsx
│   │   ├── EditorToolbar.tsx
│   │   └── UserPresence.tsx
│   ├── store/              # Zustand state management
│   │   └── editorStore.ts
│   ├── server/             # WebSocket server
│   │   └── server.js
│   ├── styles/             # Tailwind CSS
│   │   └── globals.css
│   ├── App.tsx             # Main application component
│   └── main.tsx            # Entry point
├── index.html              # HTML template
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
├── Dockerfile              # Production frontend
├── Dockerfile.frontend.dev # Development frontend
├── Dockerfile.server       # WebSocket server
├── docker-compose.yml      # Production composition
├── docker-compose.dev.yml  # Development composition
└── nginx.conf             # Nginx configuration

```

## Usage

### Single User
1. Open the application in your browser
2. Start typing in the editor
3. Your content is automatically saved to localStorage

### Multi-User Collaboration

#### Testing with Multiple Tabs
1. Open the application in Tab 1: `http://localhost:5173`
2. Open the application in Tab 2: `http://localhost:5173`
3. Type in Tab 1 and observe updates in Tab 2 (real-time sync)
4. Type in Tab 2 and observe updates in Tab 1
5. Refresh either tab and see content persists via WebSocket sync

#### Testing with Multiple Browsers
Same as above but open in different browsers on the same machine, or on different machines if using a remote server.

## Available Scripts

```bash
# Development
npm run dev              # Start Vite dev server (localhost:5173)
npm run server          # Start WebSocket server (localhost:1234)

# Production
npm run build           # Build production bundle
npm run preview         # Preview production build locally

# Type Checking
npm run type-check      # Run TypeScript type checker
npm run lint           # Run ESLint

# Testing
npm run test           # Run tests with Vitest
npm run test:ui        # Run tests with UI
```

## Docker Commands

### Development Mode
```bash
# Start all services with hot reload
docker compose -f docker-compose.dev.yml up

# Rebuild images
docker compose -f docker-compose.dev.yml up --build

# View logs
docker compose -f docker-compose.dev.yml logs -f

# Stop services
docker compose -f docker-compose.dev.yml down
```

### Production Mode
```bash
# Start all services
docker compose up

# Rebuild images
docker compose up --build

# Scale frontend (if needed)
docker compose up -d --scale frontend=3

# Stop services
docker compose down
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WS_URL=ws://localhost:1234
NODE_ENV=development
```

For production Docker:
```env
VITE_WS_URL=ws://your-domain.com
NODE_ENV=production
```

### TypeScript Configuration

Key settings in `tsconfig.json`:
- **target**: ES2020
- **module**: ESNext
- **moduleResolution**: bundler
- **strict**: true
- **jsx**: react-jsx

### Tailwind CSS

Configured with:
- Responsive design utilities
- Custom cursor colors
- Extended theme configuration

## Features in Detail

### Real-time Synchronization
- Uses WebSocket for instant communication
- Yjs handles conflict resolution automatically
- CRDT ensures eventual consistency

### User Presence
- See active users in the editor
- Display user colors and names
- Track user activity

### Document Persistence
- LocalStorage backup of document state
- Automatic recovery on page reload
- WebSocket sync for multi-tab consistency

### Responsive UI
- Mobile-friendly design
- Tailwind CSS utilities
- Icon-based toolbar buttons

## Troubleshooting

### Port Already in Use
```bash
# Check what's using port 5173
netstat -ano | findstr :5173

# Kill process (Windows)
taskkill /PID <PID> /F

# Or use different port in docker-compose.dev.yml
```

### WebSocket Connection Fails
- Check if server container is running: `docker ps`
- View server logs: `docker logs collab-editor-server-dev`
- Verify network: `docker network ls`

### Docker Build Fails
- Clear cache: `docker system prune -a`
- Rebuild: `docker compose up --build`
- Check Docker logs for specific errors

### Node Modules Issues
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

## Performance Optimization

### Frontend
- Vite for fast builds and HMR
- React lazy loading for components
- CSS minification in production

### Backend
- Efficient WebSocket server with ws library
- Yjs update compression
- Auto-cleanup of empty rooms

## Security Considerations

- ⚠️ **Authentication**: Add user authentication before production deployment
- ⚠️ **Authorization**: Implement document-level access control
- ⚠️ **Validation**: Add server-side validation for all inputs
- ⚠️ **HTTPS**: Use HTTPS/WSS in production (configure in nginx.conf)
- ⚠️ **Rate Limiting**: Add rate limiting on WebSocket connections

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions:
- GitHub Issues: [Report Issues](https://github.com/Satya-D6/Collaborative-text-editor/issues)
- Discussions: [Start Discussion](https://github.com/Satya-D6/Collaborative-text-editor/discussions)

## Deployment

### Deploy to Vercel (Frontend Only)
```bash
vercel
```

### Deploy to Heroku (Full Stack)
```bash
heroku login
heroku create your-app-name
git push heroku main
```

### Deploy to AWS
See `DOCKER_GUIDE.md` for detailed AWS deployment instructions.

## Roadmap

- [ ] User authentication with JWT
- [ ] Document-level permissions
- [ ] Rich text formatting (bold, italic, etc.)
- [ ] Comment system
- [ ] Version history / undo stack
- [ ] Mobile app (React Native)
- [ ] Offline support with service workers
- [ ] Export to PDF/Markdown

## Acknowledgments

- [Yjs](https://github.com/yjs/yjs) - CRDT library
- [React](https://react.dev) - UI library
- [TypeScript](https://www.typescriptlang.org) - Type safety
- [Vite](https://vitejs.dev) - Build tool
- [Tailwind CSS](https://tailwindcss.com) - Styling

---

**Last Updated**: February 27, 2026

**Version**: 1.0.0

**Status**: ✅ Production Ready
