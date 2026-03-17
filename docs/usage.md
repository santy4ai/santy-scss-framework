# Usage Guide - Santy SCSS Framework

This guide explains how to use, customize, and extend the Santy SCSS Framework.

## 1. Installation

This project uses **pnpm** for package management.

```bash
pnpm install
```

## 2. Compiling CSS

To build the CSS once:
```bash
pnpm run build
```

To watch for changes during development:
```bash
pnpm run watch
```

The output will be generated in `dist/main.css`.

## 3. Importing Styles

In your HTML file, link the compiled CSS:
```html
<link rel="stylesheet" href="dist/main.css">
```

If you are using Sass in your own project, you can import the entry point:
```scss
@use "path/to/santy-scss-framework/scss/main";
```

## 4. Using BEM Components

All components follow the BEM (Block Element Modifier) convention.

### Buttons
```html
<button class="btn btn--primary">Primary Button</button>
<button class="btn btn--secondary">Secondary Button</button>
```

### Cards
```html
<div class="card">
	<div class="card__header">Card Title</div>
	<div class="card__body">This is the card content.</div>
	<div class="card__footer">Footer info</div>
</div>
```

### Badges
```html
<span class="badge badge--primary">New</span>
<span class="badge badge--success">Finished</span>
```

## 5. Using Utility Classes

Single-purpose classes are available for quick styling:

- **Spacing**: `.m-1`, `.p-2`, `.mt-4`, `.mb-0` (Values based on `abstracts/_spacing.scss`)
- **Flexbox**: `.d-flex`, `.justify-center`, `.align-center`
- **Colors**: `.text-primary`, `.bg-success`
- **Typography**: `.fs-xl`, `.fw-bold`, `.text-center`

## 6. Customization (Abstracts)

To customize the framework, modify the files in `scss/abstracts/`:

*   `_colors.scss`: Change the primary/secondary palette.
*   `_spacing.scss`: Adjust the spacing scale.
*   `_typography.scss`: Change font families and sizes.
*   `_breakpoints.scss`: Define your own responsive tiers.

### Accessing Values in SCSS
Instead of hardcoding values, use the helper functions:
```scss
.my-custom-element {
	color: clr("primary");
	padding: spc(4);
	font-size: fs("lg");
}
```

## 7. Adding New Components

When adding new components:
1. Create a new file in `scss/components/_my-component.scss`.
2. Use BEM naming.
3. Import variables/functions using `@use "../abstracts/..." as *;`.
4. Register the new component in `scss/main.scss`.
