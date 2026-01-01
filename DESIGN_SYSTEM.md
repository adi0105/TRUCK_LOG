# 🎨 Design System & Visual Guide

## Truck ELD Planner - Design System Documentation

---

## 🎨 Color Palette

### Primary Colors
```
Background (Dark):    #0f172a (slate-950)
Surface:              #0f1729 (slate-900)
Border:               #1e293b (slate-800)
```

### Accent Colors
```
Primary (Cyan):       #06b6d4 (cyan-500)
Secondary (Teal):     #14b8a6 (teal-500)
Success (Green):      #10b981 (emerald-500)
Warning (Amber):      #f59e0b (amber-500)
Danger (Red):         #ef4444 (red-500)
```

### Text Colors
```
Primary:              #f1f5f9 (slate-100)
Secondary:            #cbd5e1 (slate-300)
Muted:                #94a3b8 (slate-400)
Subtle:               #64748b (slate-500)
```

### ELD Status Colors
```
Driving:              #ef4444 (Red)
On Duty:              #f59e0b (Amber)
Off Duty:             #64748b (Gray)
Sleeper:              #10b981 (Green)
```

---

## 📐 Typography

### Font Family
```
Font: Inter
Fallbacks: ui-sans-serif, system-ui
```

### Font Sizes & Weights
```
Heading 1:  2.25rem (36px) | bold (700)
Heading 2:  1.875rem (30px) | bold (700)
Heading 3:  1.5rem (24px) | semibold (600)
Heading 4:  1.25rem (20px) | semibold (600)
Body:       1rem (16px) | normal (400)
Small:      0.875rem (14px) | normal (400)
Tiny:       0.75rem (12px) | normal (400)
```

### Font Weights
```
Light:      300
Normal:     400
Medium:     500
Semibold:   600
Bold:       700
```

---

## 🧩 Spacing System

### Spacing Scale
```
0:   0px      (0)
1:   4px      (0.25rem)
2:   8px      (0.5rem)
3:   12px     (0.75rem)
4:   16px     (1rem)
6:   24px     (1.5rem)
8:   32px     (2rem)
12:  48px     (3rem)
16:  64px     (4rem)
```

### Common Spacing Patterns
```
Padding:      p-4, p-6
Margin:       m-4, mb-6, mt-8
Gap:          gap-2, gap-3, gap-4
```

---

## 🔘 Component Styles

### Buttons

#### Primary Button
```css
Background:   #06b6d4 (cyan-500)
Hover:        #0891b2 (cyan-600)
Text:         white
Padding:      px-4 py-2
Border:       none
Radius:       8px (rounded-lg)
```

#### Secondary Button
```css
Background:   #1e293b (slate-700)
Hover:        #0f172a (slate-600)
Text:         #e2e8f0 (slate-100)
Padding:      px-4 py-2
Border:       none
Radius:       8px (rounded-lg)
```

### Input Fields
```css
Background:   #1e293b (slate-800)
Border:       1px solid #334155 (slate-700)
Focus Border: 1px solid #06b6d4 (cyan-500)
Focus Ring:   2px #06b6d4 (cyan-500)
Text:         #f1f5f9 (slate-100)
Padding:      px-3 py-2
Radius:       8px (rounded-lg)
```

### Cards
```css
Background:   #0f1729 (slate-900)
Border:       1px solid #1e293b (slate-800)
Padding:      24px (p-6)
Radius:       8px (rounded-lg)
Shadow:       lg (box-shadow)
```

### Badges
```
Success:      bg-emerald-900/50 text-emerald-300
Warning:      bg-amber-900/50 text-amber-300
Danger:       bg-red-900/50 text-red-300
Info:         bg-blue-900/50 text-blue-300
Padding:      px-3 py-1
Radius:       9999px (rounded-full)
Font:         14px semibold
```

---

## 🎭 Shadows & Effects

### Shadow Levels
```css
sm:    0 1px 2px 0 rgba(0, 0, 0, 0.05)
md:    0 4px 6px -1px rgba(0, 0, 0, 0.1)
lg:    0 10px 15px -3px rgba(0, 0, 0, 0.1)
xl:    0 20px 25px -5px rgba(0, 0, 0, 0.1)
```

### Opacity
```css
Hover:        opacity-80
Disabled:     opacity-50
Subtle:       opacity-60
```

### Borders & Dividers
```css
Border:       1px solid #1e293b
Border Lg:    2px solid #1e293b
Divider:      1px solid #1e293b
```

---

## 📱 Responsive Design

### Breakpoints
```
Mobile:       < 640px (sm)
Tablet:       640px - 1024px (md/lg)
Desktop:      > 1024px (xl)
```

### Responsive Classes
```
sm:   applies at 640px+
md:   applies at 768px+
lg:   applies at 1024px+
xl:   applies at 1280px+
```

### Common Patterns
```
Grid:         grid-cols-1 md:grid-cols-2 lg:grid-cols-3
Text:         text-sm md:text-base lg:text-lg
Padding:      p-4 md:p-6 lg:p-8
Hidden:       hidden md:block lg:flex
```

---

## 🎬 Animations

### Transition Durations
```
Fast:         150ms (swift interactions)
Normal:       300ms (standard animations)
Slow:         500ms (emphasized effects)
```

### Animation Types
```
Fade In:      opacity transition 300ms
Slide Left:   transform translateX -20px 400ms
Pulse:        opacity pulse 2s infinite
Spin:         transform rotate infinite
```

### CSS Classes
```css
.animate-fadeIn        /* 0.3s fade in */
.animate-slideInLeft   /* 0.4s slide from left */
.animate-pulse-glow    /* 2s pulse effect */
```

---

## 🌈 Status Indicators

### Colors by Context
```
Success/Green:    #10b981 (emerald-500)
Warning/Amber:    #f59e0b (amber-500)
Error/Red:        #ef4444 (red-500)
Info/Blue:        #3b82f6 (blue-500)
Loading/Spin:     #06b6d4 (cyan-500)
```

### Badge Usage
```
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Error</Badge>
<Badge variant="info">Info</Badge>
```

---

## 📏 Icon Guidelines

### Icon Library
```
Library:      Lucide React
Size:         24px (default)
Sizes:        sm (16), md (24), lg (32)
Color:        Inherit from text color
Stroke:       2px
```

### Icon Placement
```
Input Icons:      Left side (16px)
Button Icons:     Left of text (16px gap)
Status Icons:     Inline with text
Headlines:        Left or right aligned
```

### Common Icons Used
```
MapPin:           Location input
Clock:            Time/hours
Gauge:            Distance/speed
Calendar:         Date/duration
AlertCircle:      Warnings/errors
CheckCircle2:     Success
Map:              Route/navigation
Truck:            Application icon
Menu/X:           Mobile navigation
```

---

## 🎯 Layout Patterns

### Card Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</div>
```

### Sidebar Layout
```jsx
<div className="flex">
  <aside className="w-80 bg-slate-900">Sidebar</aside>
  <main className="flex-1">Content</main>
</div>
```

### Form Layout
```jsx
<form className="space-y-4">
  <Input label="Field 1" />
  <Input label="Field 2" />
  <Button className="w-full">Submit</Button>
</form>
```

---

## 🎨 Component States

### Button States
```
Normal:       bg-cyan-500 text-white
Hover:        bg-cyan-600 (darker)
Active:       ring-2 ring-cyan-300
Disabled:     opacity-50 cursor-not-allowed
Loading:      show spinner, disabled
```

### Input States
```
Empty:        slate-800 border
Focus:        cyan-500 ring-1
Error:        red-500 border
Valid:        border unchanged
```

### Card States
```
Normal:       slate-800 border
Hover:        slate-700 (slightly lighter)
Selected:     cyan-500 ring-2
Active:       bg-slate-900/50
```

---

## 📊 Data Visualization

### Timeline (ELD Log)
```
Grid Lines:       #334155 (slate-700)
Grid Opacity:     0.2 (light) to 0.5 (major)
Hour Labels:      12px gray text
Status Bars:      Colored with opacity 0.9
Labels on Bars:   white 11px text (if width > 25px)
```

### Map
```
Tiles:            CartoDB Dark All
Markers:          
  Start:          #10b981 (green)
  Waypoint:       #f59e0b (amber)
  End:            #ef4444 (red)
Polyline:         #06b6d4 (cyan) dash pattern
```

---

## 📱 Mobile-First Approach

### Mobile Layout
```
Sidebar:          Hidden (toggle with menu)
Map:              Full width, adjusted height
Forms:            Single column, full width
Cards:            Full width, stack vertically
Buttons:          Full width or stacked
```

### Tablet Layout
```
Sidebar:          Visible 260px width
Main Content:     Flexible
Grid:             2 columns max
Spacing:          Balanced
```

### Desktop Layout
```
Sidebar:          Fixed 320px width
Main:             Full responsive
Grid:             3 columns max
Spacing:          Generous
Spacing:          Optimized for 1920px+
```

---

## 🎓 Accessibility Colors

### Contrast Ratios
```
Text on Background:   4.5:1 (WCAG AA)
Large Text:           3:1 (WCAG AA)
UI Components:        3:1 (WCAG AA)
```

### Color Independence
```
✓ Not relying on color alone for meaning
✓ Icons always accompany color-based information
✓ Text labels provided for all badges
✓ Status indicators have text alternatives
```

---

## 🔄 Component Library Reference

### Quick Import
```jsx
import { 
  Card, 
  Button, 
  Input, 
  Badge, 
  Alert, 
  Spinner, 
  Skeleton 
} from './components/ui'
```

### Common Combinations
```jsx
/* Form Layout */
<Card>
  <form className="space-y-4">
    <Input label="Name" required />
    <Button variant="primary">Submit</Button>
  </form>
</Card>

/* Status Display */
<Card className="flex items-center justify-between">
  <span>Task Status</span>
  <Badge variant="success">Complete</Badge>
</Card>

/* Error State */
<Alert variant="error" title="Error">
  Something went wrong
</Alert>
```

---

## 📋 Design Checklist

When creating new features, ensure:
- [ ] Uses existing UI components
- [ ] Follows color palette
- [ ] Proper spacing (4px grid)
- [ ] Responsive at all breakpoints
- [ ] Accessible color contrast
- [ ] Keyboard navigable
- [ ] Clear focus states
- [ ] Smooth animations
- [ ] Error states handled
- [ ] Loading states included

---

## 🎯 Design Principles

1. **Simplicity**: Clean, uncluttered interface
2. **Consistency**: Standardized components and patterns
3. **Feedback**: Clear user feedback for actions
4. **Accessibility**: WCAG AA compliant
5. **Performance**: Smooth, responsive interactions
6. **Professional**: Modern, business-appropriate aesthetic

---

**Design System Version**: 1.0.0  
**Last Updated**: January 2026  
**Compatible with**: Tailwind CSS 3.4+
