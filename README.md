# LinkedIn Automation Platform - Cursor Agent Instructions

## Project Overview
Next.js 14 LinkedIn automation platform with TypeScript, Tailwind CSS, and comprehensive backend integration. Features authentication, LinkedIn OAuth, media management, post scheduling, and multi-platform posting.

## Backend API Integration
- **Base URL**: `https://backend.postsiva.com`
- **Authentication**: Bearer token (JWT)
- **Test Credentials**: `uzair1@postiva.com` / `123123123`

## Architecture Requirements

### Feature-Based Folder Structure
```
src/hooks/
├── auth/
│   ├── types.ts          # User, AuthState, LoginRequest, SignupRequest, AuthResponse
│   ├── reducer.ts        # authReducer with LOGIN_START/SUCCESS/FAILURE actions
│   ├── api.ts           # authApi: login, signup, getCurrentUser
│   ├── useAuth.ts       # Custom hook with login, signup, logout methods
│   └── AuthContext.tsx  # Context provider with localStorage token management
├── linkedin/
│   ├── types.ts         # LinkedInToken, LinkedInState, LinkedInAuthResponse
│   ├── reducer.ts       # linkedInReducer with CONNECT/DISCONNECT actions
│   ├── api.ts          # linkedInApi: createToken, getTokens, deleteToken
│   ├── useLinkedIn.ts  # Custom hook with connectLinkedIn, disconnectLinkedIn
│   └── LinkedInContext.tsx
├── media/
│   ├── types.ts        # MediaItem, MediaState, UploadResponse
│   ├── reducer.ts      # mediaReducer for upload/list/delete operations
│   ├── api.ts         # mediaApi: upload, list, delete, bulkDelete
│   └── useMedia.ts    # Custom hook for media management
└── scheduledPosts/
    ├── types.ts       # ScheduledPost, ScheduledPostState
    ├── reducer.ts     # scheduledPostsReducer
    ├── api.ts        # scheduledPostsApi: list, create, update, delete
    └── useScheduledPosts.ts
```

## Backend API Endpoints

### Authentication
```typescript
POST /auth/login
Body: { email: string, password: string }
Response: { access_token: string, token_type: "bearer", user: User }

POST /auth/signup  
Body: { email: string, username: string, full_name: string, password: string }
Response: { access_token: string, token_type: "bearer", user: User }

GET /auth/me
Headers: { Authorization: "Bearer <token>" }
Response: User
```

### LinkedIn OAuth
```typescript
POST /oauth/linkedin/create-token
Headers: { Authorization: "Bearer <token>" }
Response: { success: boolean, data: { auth_url: string, user_id: string } }

GET /oauth/tokens
Headers: { Authorization: "Bearer <token>" }
Response: { tokens: { linkedin: LinkedInToken | null, ... } }

DELETE /oauth/linkedin/delete-token
Headers: { Authorization: "Bearer <token>" }
```

### Media Management
```typescript
POST /media/upload
Headers: { Authorization: "Bearer <token>" }
Body: FormData with media file, media_type, platform
Response: { media_id: string, public_url: string, ... }

GET /media/
Headers: { Authorization: "Bearer <token>" }
Query: ?platform=linkedin&media_type=image&limit=50&offset=0
Response: { media: MediaItem[], total: number }

DELETE /media/{media_id}
Headers: { Authorization: "Bearer <token>" }
```

### All-in-One Posting
```typescript
POST /post/all-in-one
Headers: { Authorization: "Bearer <token>" }
Body: {
  media_id?: string,
  media_ids?: string[],
  platforms: ["linkedin", "instagram", "twitter", "tiktok", "facebook"],
  text: string,
  scheduled_time?: "2025-01-20T10:00:00",
  linkedin_params?: {
    post_type: "post" | "video" | "carousel",
    visibility: "PUBLIC" | "CONNECTIONS",
    text?: string,
    title?: string
  }
}
Response: {
  success: boolean,
  results: { [platform]: { success: boolean, post_id: string, post_url: string } }
}
```

### Scheduled Posts
```typescript
GET /scheduled-posts/my-scheduled-posts
Headers: { Authorization: "Bearer <token>" }
Query: ?platform=linkedin&status=scheduled&limit=20&offset=0
Response: { scheduled_posts: ScheduledPost[], total: number }

PATCH /scheduled-posts/{scheduled_post_id}
Headers: { Authorization: "Bearer <token>" }
Body: { scheduled_time?: string, post_data?: object, status?: string }

DELETE /scheduled-posts/{scheduled_post_id}
Headers: { Authorization: "Bearer <token>" }
```

## Implementation Guidelines

### 1. Type Definitions
Create comprehensive TypeScript interfaces for all API responses and state management:

```typescript
// hooks/auth/types.ts
export interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export type AuthAction = 
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_USER'; payload: User }
  | { type: 'CLEAR_ERROR' };
```

### 2. Reducer Pattern
Use useReducer for predictable state management:

```typescript
// hooks/auth/reducer.ts
export const initialAuthState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, isLoading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    // ... other cases
    default:
      return state;
  }
}
```

### 3. API Layer
Separate API calls with proper error handling:

```typescript
// hooks/auth/api.ts
const API_BASE = 'https://backend.postsiva.com';

export const authApi = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Login failed');
    }
    
    return response.json();
  },
  // ... other methods
};
```

### 4. Custom Hooks
Create feature-specific hooks that encapsulate business logic:

```typescript
// hooks/auth/useAuth.ts
export const useAuth = () => {
  const context = useContext(AuthContext);
  const { state, dispatch } = context;
  
  const login = async (credentials: LoginRequest) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await authApi.login(credentials);
      localStorage.setItem('token', response.access_token);
      dispatch({ 
        type: 'LOGIN_SUCCESS', 
        payload: { user: response.user, token: response.access_token } 
      });
      return response;
    } catch (error: any) {
      dispatch({ type: 'LOGIN_FAILURE', payload: error.message });
      throw error;
    }
  };

  return { ...state, login, signup, logout };
};
```

### 5. Context Providers
Implement context providers for global state:

```typescript
// hooks/auth/AuthContext.tsx
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authApi.getCurrentUser(token)
        .then(user => dispatch({ type: 'SET_USER', payload: user }))
        .catch(() => localStorage.removeItem('token'));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### 6. Protected Routes
Implement middleware for route protection:

```typescript
// middleware.ts
export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  const protectedRoutes = ['/dashboard'];
  const authRoutes = ['/login', '/signup'];

  if (protectedRoutes.some(route => pathname.startsWith(route)) && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (authRoutes.includes(pathname) && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}
```

## Page Integration Examples

### Login Page
```typescript
// app/login/page.tsx
'use client';
import { useAuth } from '@/hooks/auth/useAuth';

export default function LoginPage() {
  const { login, isLoading, error } = useAuth();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      router.push('/dashboard');
    } catch (error) {
      // Error handled by reducer
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      {error && <p className="text-red-500">{error}</p>}
      <button disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### Dashboard Profile Page
```typescript
// app/dashboard/profile/page.tsx
'use client';
import { useAuth } from '@/hooks/auth/useAuth';
import { useLinkedIn } from '@/hooks/linkedin/useLinkedIn';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { isConnected, connectLinkedIn, disconnectLinkedIn } = useLinkedIn();
  
  return (
    <div>
      <h1>Welcome, {user?.full_name}</h1>
      <button onClick={isConnected ? disconnectLinkedIn : connectLinkedIn}>
        {isConnected ? 'Disconnect LinkedIn' : 'Connect LinkedIn'}
      </button>
    </div>
  );
}
```

## Development Instructions

### Phase 1: Authentication System
1. Create `hooks/auth/` folder with all files
2. Implement types, reducer, API layer
3. Create useAuth hook and AuthContext
4. Update login/signup pages
5. Add middleware for protected routes
6. Test authentication flow

### Phase 2: LinkedIn Integration
1. Create `hooks/linkedin/` folder
2. Implement LinkedIn OAuth flow
3. Add LinkedIn connection UI to profile page
4. Test OAuth callback handling

### Phase 3: Media Management
1. Create `hooks/media/` folder
2. Implement media upload/list/delete
3. Update storage page with media management
4. Add drag-and-drop upload functionality

### Phase 4: Scheduled Posts
1. Create `hooks/scheduledPosts/` folder
2. Implement scheduled posts CRUD operations
3. Update scheduled posts page
4. Add post scheduling UI

### Phase 5: All-in-One Posting
1. Create posting interface
2. Integrate with media selection
3. Add platform-specific parameters
4. Implement scheduling functionality

## Code Quality Standards
- ✅ TypeScript strict mode enabled
- ✅ Proper error handling with try/catch
- ✅ Loading states for all async operations
- ✅ Responsive design with Tailwind CSS
- ✅ Accessibility compliance (ARIA labels, keyboard navigation)
- ✅ Clean component separation
- ✅ Consistent naming conventions
- ✅ Comprehensive error messages
- ✅ Token refresh handling
- ✅ Optimistic UI updates where appropriate

## Testing Requirements
- Unit tests for reducers and API functions
- Integration tests for authentication flow
- E2E tests for critical user journeys
- Error boundary implementation
- Loading skeleton components

## Performance Optimizations
- React.memo for expensive components
- useMemo/useCallback for expensive computations
- Image optimization with Next.js Image component
- Lazy loading for dashboard components
- Debounced search inputs
- Pagination for large data sets

## Security Considerations
- JWT token stored in httpOnly cookies (production)
- CSRF protection
- Input validation and sanitization
- Rate limiting on API calls
- Secure headers configuration
- Environment variable protection

---

**Agent Instructions**: When implementing features, always follow the feature-based architecture, create comprehensive TypeScript types, use reducers for state management, implement proper error handling, and maintain consistency with the existing codebase. Prioritize user experience with loading states, error messages, and responsive design.
