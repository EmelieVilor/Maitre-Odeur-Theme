# Maître Odeur — WordPress Theme & Plugins

Custom WordPress theme and Gutenberg block plugins for Maître Odeur AB.

## Structure

```
maitre-odeur-repo/
├── maitre-odeur/        # WordPress block theme
├── create-prototype/    # Gutenberg block plugin
└── filter-block/        # Gutenberg block plugin
```

## maitre-odeur

A custom WordPress block theme built for Maître Odeur AB. Uses Cormorant Garamond as the primary typeface.

**Install:** Upload the `maitre-odeur` folder to `/wp-content/themes/` and activate it in WordPress.

## create-prototype

A custom Gutenberg block for displaying prototypes.

**Install:** Upload the `create-prototype` folder to `/wp-content/plugins/` and activate it in WordPress.

## filter-block

A custom Gutenberg block for filtering content.

**Install:** Upload the `filter-block` folder to `/wp-content/plugins/` and activate it in WordPress.

## Development

Each plugin uses `@wordpress/scripts`. To work on a plugin:

```bash
cd create-prototype   # or filter-block
npm install
npm run start         # development
npm run build         # production build
```
