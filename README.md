# Seven Yards Back

Jekyll site for [www.sevenyardsback.com](https://www.sevenyardsback.com), built and served by GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).

## Writing a post

Add a file to `_posts/` named `YYYY-MM-DD-url-slug.md`:

```markdown
---
title: "My Post Title"
date: 2025-10-09
read_time: 5
image: /assets/images/covers/url-slug.jpg
image_alt: Short description of the cover image
---
Post body in Markdown.
```

The post is published at `/post/url-slug/`. Put cover images in `assets/images/covers/` and inline images in `assets/images/posts/<slug>/`.

## Local preview

```sh
brew install ruby
export PATH="/opt/homebrew/opt/ruby/bin:/opt/homebrew/lib/ruby/gems/4.0.0/bin:$PATH"
bundle install
bundle exec jekyll serve          # http://127.0.0.1:4000
```

## Analytics

Set `goatcounter` or `google_analytics` in `_config.yml`. Tracking only loads in the production build.