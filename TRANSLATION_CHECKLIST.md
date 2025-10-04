# Component Translation Checklist

Use this checklist when updating components to support translations.

## 🔧 Step-by-Step Process

### Step 1: Import Dependencies
```tsx
import { useTranslation } from 'react-i18next';
```

### Step 2: Get Translation Function
```tsx
export function YourComponent() {
  const { t } = useTranslation();
  // ... rest of component
}
```

### Step 3: Extract Hardcoded Text
Identify all text strings in your component:
- [ ] Page titles (h1, h2, etc.)
- [ ] Button labels
- [ ] Paragraph text
- [ ] Link text
- [ ] Form labels
- [ ] Placeholder text
- [ ] Error messages
- [ ] Success messages
- [ ] Alt text for images
- [ ] Aria labels

### Step 4: Create Translation Keys
Add to `src/locales/en.json`:
```json
{
  "yourComponent": {
    "title": "Your Title",
    "description": "Your description",
    "button": "Click Me"
  }
}
```

### Step 5: Translate to Arabic
Add to `src/locales/ar.json`:
```json
{
  "yourComponent": {
    "title": "عنوانك",
    "description": "وصفك",
    "button": "انقر هنا"
  }
}
```

### Step 6: Replace Hardcoded Text
```tsx
// Before
<h1>Your Title</h1>

// After
<h1>{t('yourComponent.title')}</h1>
```

### Step 7: Test
- [ ] Switch to English - verify text displays
- [ ] Switch to Arabic - verify text displays
- [ ] Check RTL layout (if applicable)
- [ ] Verify no missing translation warnings in console

---

## 📝 Component-Specific Checklists

### Footer Component
- [ ] Company name and description
- [ ] "Quick Links" heading
- [ ] "Services" heading
- [ ] "Contact Info" heading
- [ ] All menu links
- [ ] Social media labels
- [ ] "All rights reserved" text
- [ ] "Privacy Policy" link
- [ ] "Terms of Service" link
- [ ] Copyright text

### AboutUs Component
- [ ] Page title
- [ ] Page subtitle
- [ ] Mission title and description
- [ ] Vision title and description
- [ ] Values section
- [ ] Features cards (all 4)
- [ ] Story paragraphs
- [ ] "Learn More" button
- [ ] Awards section title
- [ ] Stats labels

### Services Component
- [ ] Page title
- [ ] Page subtitle
- [ ] All service titles (8 services)
- [ ] All service descriptions
- [ ] All service features
- [ ] "Projects Completed" text
- [ ] "View All Services" button
- [ ] Featured projects section

### Consult Component
- [ ] Hero title
- [ ] Hero subtitle
- [ ] Hero description
- [ ] Form title
- [ ] Form subtitle
- [ ] All form field labels
- [ ] All form placeholders
- [ ] "Submit" button
- [ ] Success message
- [ ] Error message
- [ ] Validation messages
- [ ] "Why Choose Us" section

### ProjectForm Component
- [ ] Form field labels
- [ ] Placeholder text
- [ ] Button labels ("Save", "Cancel", etc.)
- [ ] Success notifications
- [ ] Error messages
- [ ] Validation messages
- [ ] Status options
- [ ] Helper text

---

## 🎨 RTL Considerations

When updating components for Arabic RTL:

### Layout Checks:
- [ ] Text aligns correctly (right for Arabic, left for English)
- [ ] Icons/images flip if directional
- [ ] Padding/margins work in both directions
- [ ] Flexbox/Grid layouts adapt correctly
- [ ] Navigation menu items align properly

### CSS Updates Needed:
```css
/* Replace directional properties with logical ones */

/* Before */
.element {
  margin-left: 1rem;
  text-align: left;
  left: 0;
}

/* After */
.element {
  margin-inline-start: 1rem;
  text-align: start;
  inset-inline-start: 0;
}
```

### Common RTL Issues:
- [ ] Icons next to text (should flip)
- [ ] Arrows/chevrons (should flip)
- [ ] Progress indicators (should reverse)
- [ ] Breadcrumbs (should reverse)
- [ ] Multi-column layouts (should reverse)

---

## 🧪 Testing Checklist

### Functionality Tests:
- [ ] Component renders in English
- [ ] Component renders in Arabic
- [ ] Switching languages updates text
- [ ] No console errors
- [ ] No missing translation warnings

### Visual Tests:
- [ ] Layout looks good in English (LTR)
- [ ] Layout looks good in Arabic (RTL)
- [ ] No text overflow
- [ ] No layout breaks
- [ ] Proper spacing in both directions

### Responsive Tests:
- [ ] Desktop view - English ✓
- [ ] Desktop view - Arabic ✓
- [ ] Tablet view - English ✓
- [ ] Tablet view - Arabic ✓
- [ ] Mobile view - English ✓
- [ ] Mobile view - Arabic ✓

---

## 📋 Common Translation Patterns

### Simple Text:
```tsx
<h1>{t('page.title')}</h1>
```

### With Variables:
```tsx
<p>{t('projects.showing', { from: 1, to: 10, total: 50 })}</p>
```

Translation key:
```json
{
  "projects": {
    "showing": "Showing {{from}} - {{to}} of {{total}} projects"
  }
}
```

### Pluralization:
```tsx
<p>{t('items', { count: itemCount })}</p>
```

Translation keys:
```json
{
  "items": "{{count}} item",
  "items_plural": "{{count}} items"
}
```

### Conditional Text:
```tsx
const status = isActive ? t('status.active') : t('status.inactive');
```

---

## ⚠️ Common Mistakes to Avoid

### ❌ DON'T:
1. Forget to add to both en.json AND ar.json
2. Use inconsistent key naming
3. Hardcode text in new components
4. Forget to test in both languages
5. Ignore RTL layout issues
6. Use complex HTML in translation strings

### ✅ DO:
1. Keep translation keys organized by feature
2. Use descriptive key names
3. Test immediately after adding translations
4. Consider RTL layout from the start
5. Keep translations simple and clear
6. Use interpolation for dynamic content

---

## 🎯 Priority Order

### High Priority (Do First):
1. User-facing text (navigation, hero, CTA buttons)
2. Form labels and validation messages
3. Error and success messages
4. Main content sections

### Medium Priority (Do Second):
1. Feature descriptions
2. About/Services content
3. Footer content
4. Secondary pages

### Low Priority (Do Last):
1. Admin panel
2. Debug messages
3. Developer tools
4. Error pages

---

## 📊 Progress Tracking

### Components Completed: 3/30
- [x] Navbar
- [x] Hero
- [x] LanguageSwitcher
- [ ] Footer
- [ ] AboutUs
- [ ] Services
- [ ] Consult
- [ ] ProjectForm
- [ ] ... (27 more)

### Translation Coverage: ~15%
Target: 100% user-facing text

---

## 🔄 Workflow

1. **Choose Component** from priority list
2. **Extract Text** - identify all hardcoded strings
3. **Create Keys** - add to en.json with descriptive keys
4. **Translate** - add Arabic translation to ar.json
5. **Integrate** - update component to use t()
6. **Test** - verify in both languages
7. **Commit** - save changes
8. **Repeat** for next component

---

## 💡 Pro Tips

### Tip 1: Organize Keys by Feature
```json
{
  "projectForm": {
    "title": "...",
    "fields": {
      "name": "...",
      "description": "..."
    },
    "buttons": {
      "save": "...",
      "cancel": "..."
    }
  }
}
```

### Tip 2: Reuse Common Translations
```json
{
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit"
  }
}
```

Use: `{t('common.save')}`

### Tip 3: Use Namespaces for Large Components
```tsx
const { t } = useTranslation('projectForm');
// Then use: t('title') instead of t('projectForm.title')
```

### Tip 4: Extract to Constants
```tsx
const TRANSLATIONS = {
  TITLE: 'page.title',
  SUBTITLE: 'page.subtitle'
} as const;

<h1>{t(TRANSLATIONS.TITLE)}</h1>
```

---

## 📞 Need Help?

1. Check `TRANSLATION_GUIDE.md` for detailed examples
2. Look at `Navbar.tsx` or `Hero.tsx` for working examples
3. Search translation files for similar patterns
4. Review [react-i18next docs](https://react.i18next.com/)

---

**Remember**: Every component you translate makes the application more accessible to Arabic speakers! 🌍
