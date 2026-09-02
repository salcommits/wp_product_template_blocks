# WP Product Template Blocks

Open source Gutenberg block library for the WordPress product template.

This plugin ships the custom blocks used to build product pages. It is one part of a three-repo stack:

| Repo | Role |
| --- | --- |
| **This repo** — [wp-product-template-blocks](https://github.com/salcommits/wp-product-template-blocks) | Gutenberg block plugin |
| [wp_product_template_parent](https://github.com/salcommits/wp_product_template_parent) | Parent theme |
| [wp_product_template_child](https://github.com/salcommits/wp_product_template_child) | Child theme |

Use all three together for a full product template. Each repo can also be reused on its own.

## Blocks

Blocks appear in the editor under **Carno CMS**.

| Block | Description |
| --- | --- |
| Section | Layout wrapper with background image or color |
| Button | Styled call-to-action link |
| Intro | Intro / heading format |
| Accordion | Expandable title and content |
| Signpost | Card with background image and optional iframe |
| Iframe | Embed an iframe |
| Carousel | Logo / image carousel |
| Counter | Animated number / stat |

## Requirements

- WordPress 5.8+
- PHP 7.0+
- Node.js and npm (for development)

## Install

1. Clone or download this plugin into `wp-content/plugins/wp-product-template-blocks`.
2. Activate **Carno Blocks** in **Plugins**.
3. Optionally install the [parent theme](https://github.com/salcommits/wp_product_template_parent) and [child theme](https://github.com/salcommits/wp_product_template_child).

Composer:

```bash
composer require carno-cms/carno-blocks
```

## Development

```bash
npm install
npm start          # watch / rebuild blocks
npm run build      # production build
```

Source lives in `blocks/<name>/src`. Compiled assets go to `build/`.

## Contributing

Issues and pull requests are welcome. This project is open source — fork it, adapt it, and share improvements.

1. Fork the repo
2. Create a branch
3. Open a pull request

## License

GPL-2.0-or-later. Same license as WordPress.
