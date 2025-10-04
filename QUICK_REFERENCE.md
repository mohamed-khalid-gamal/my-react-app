# ⚡ QUICK REFERENCE CARD

## 🎨 CSS Variables

```css
/* Colors */
--black-900   #0a0a0a      Deepest black
--black-800   #1a1a1a      Very dark (cards)
--black-700   #2a2a2a      Dark (inputs)
--white-100   #ffffff      High emphasis
--white-90    rgba(255,255,255,0.9)   Body text
--white-70    rgba(255,255,255,0.7)   Secondary text
--primary-accent  #D4AF37   Golden primary

/* Shadows */
--shadow-sm      Small card shadow
--shadow-md      Medium elevation
--shadow-lg      Large modal shadow
--shadow-gold    Golden button glow

/* Transitions */
--transition-fast   150ms   Hover effects
--transition-base   300ms   Standard
--transition-slow   500ms   Page transitions
```

---

## 🔧 UI Components

### Button
```tsx
import { Button } from './components/ui/Button';

<Button variant="primary" size="md" isLoading={false}>
  Click Me
</Button>

// Variants: primary, secondary, ghost, danger
// Sizes: sm, md, lg
```

### Input
```tsx
import { Input } from './components/ui/Input';

<Input
  label="Project Name"
  error="Required field"
  variant="admin"
  fullWidth
/>

// Variants: default, admin
```

### Loading Spinner
```tsx
import { LoadingSpinner } from './components/ui/LoadingSpinner';

<LoadingSpinner size="md" color="gold" text="Loading..." />

// Sizes: sm, md, lg, xl
// Colors: gold, white, black
```

### Empty State
```tsx
import { EmptyState } from './components/ui/EmptyState';

<EmptyState
  icon="📭"
  title="No Projects"
  description="Create your first project"
  action={{ label: "Create", onClick: handleCreate }}
/>
```

---

## 🔐 Permissions

### usePermissions Hook
```tsx
import { usePermissions } from './hooks/usePermissions';

function MyComponent() {
  const {
    role,                    // User role
    canAccessAdmin,          // Boolean checks
    canCreateProjects,
    canEditProjects,
    canDeleteProjects,
    canManageUsers,
    canManageAdmins,
    hasPermission,           // Check specific permission
  } = usePermissions();

  return (
    <>
      {canEditProjects && <button>Edit</button>}
      {canManageAdmins && <button>Add Admin</button>}
    </>
  );
}
```

### Role Capabilities
```
Admin:      ⚡ Everything
Editor:     ✏️ Projects + Content (no user management)
Moderator:  🛡️ View + Approve only
User:       👤 Public access only
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 640px) {
  /* Single column */
}

/* Tablet */
@media (min-width: 641px) and (max-width: 1024px) {
  /* 2 columns */
}

/* Desktop */
@media (min-width: 1025px) {
  /* Multi-column */
}

/* Large Desktop */
@media (min-width: 1440px) {
  /* Wide layouts */
}
```

---

## 🎯 Utility Classes

```css
.glass-morphism        Frosted glass effect
.text-contrast-high    White text (100%)
.text-contrast-medium  White text (90%)
.text-contrast-low     White text (70%)
.skeleton             Loading shimmer animation
```

---

## 🚨 Error Boundary

```tsx
import { ErrorBoundary } from './components/ErrorBoundary';

<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>

// Catches errors, shows friendly message
// Wrapped around entire app already
```

---

## 📦 Common Patterns

### Admin Page Structure
```tsx
import { AdminLayout } from './components/AdminLayout';

<AdminLayout
  title="Page Title"
  subtitle="Page description"
  showBreadcrumb={true}
>
  {/* Your content */}
</AdminLayout>
```

### Loading State
```tsx
{isLoading ? (
  <LoadingSpinner size="lg" text="Loading..." />
) : (
  <YourContent />
)}
```

### Empty State
```tsx
{items.length === 0 ? (
  <EmptyState
    title="No Items"
    description="Add your first item"
    action={{ label: "Add Item", onClick: handleAdd }}
  />
) : (
  <ItemList items={items} />
)}
```

### Permission-Gated Feature
```tsx
const { canEditProjects } = usePermissions();

{canEditProjects ? (
  <button onClick={handleEdit}>Edit</button>
) : (
  <span>View Only</span>
)}
```

---

## 🎨 Styling Patterns

### Card with Hover
```tsx
<div style={{
  background: 'var(--black-800)',
  border: '1px solid rgba(212, 175, 55, 0.15)',
  borderRadius: 'var(--radius-md)',
  padding: '1.5rem',
  boxShadow: 'var(--shadow-sm)',
  transition: 'all var(--transition-base)',
}}
onMouseEnter={(e) => {
  e.currentTarget.style.transform = 'translateY(-4px)';
  e.currentTarget.style.boxShadow = 'var(--shadow-gold)';
}}
onMouseLeave={(e) => {
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
}}>
  Content
</div>
```

### Text Hierarchy
```tsx
<h1 style={{ color: 'var(--white-100)' }}>Heading</h1>
<p style={{ color: 'var(--white-90)' }}>Body text</p>
<span style={{ color: 'var(--white-70)' }}>Secondary</span>
<small style={{ color: 'var(--white-50)' }}>Helper text</small>
```

### Golden Gradient Text
```tsx
<h2 style={{
  background: 'var(--gradient-primary)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
}}>
  Golden Heading
</h2>
```

---

## 📝 Development Commands

```bash
# Development
npm run dev              Start dev server
npm run build            Build for production
npm run preview          Preview production build

# Quality Checks
npx tsc --noEmit        Check TypeScript errors
npm run lint            Run ESLint

# Deployment
npm run build           Build to dist/
# Deploy dist/ folder to hosting
```

---

## 🔍 Debugging

### Console Errors
- Check browser console (F12)
- Look for red errors
- Check Network tab for API failures

### TypeScript Errors
```bash
npx tsc --noEmit
```

### Permission Issues
```tsx
const permissions = usePermissions();
console.log('Role:', permissions.role);
console.log('Can edit:', permissions.canEditProjects);
```

---

## 📚 Documentation Files

```
LAUNCH_IMPLEMENTATION.md     Full 10-phase plan
IMPLEMENTATION_STATUS.md     Current status
PROGRESS_REPORT.md           Detailed progress
VISUAL_IMPROVEMENTS.md       Design changes
LAUNCH_READY_SUMMARY.md      Launch readiness
QUICK_REFERENCE.md           This file
```

---

## 🚀 Quick Launch Checklist

- [ ] Run `npm run build`
- [ ] Test production build with `npm run preview`
- [ ] Check all admin pages work
- [ ] Test login/logout
- [ ] Test project CRUD
- [ ] Test on mobile device
- [ ] Deploy `dist/` folder
- [ ] Update API URL in production
- [ ] Test live site
- [ ] Monitor for errors

---

**Last Updated**: 2025-10-03  
**For Questions**: Check other documentation files

