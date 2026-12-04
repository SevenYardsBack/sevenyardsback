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
Use Jekyll's `relative_url` filter for inline images so they work under the site's base path:

```markdown
![Description]({{ '/assets/images/posts/url-slug/chart.png' | relative_url }})
```

## Local preview

```sh
brew install ruby
export PATH="/opt/homebrew/opt/ruby/bin:/opt/homebrew/lib/ruby/gems/4.0.0/bin:$PATH"
bundle install
bundle exec jekyll serve          # http://127.0.0.1:4000/sevenyardsback/
```

The GitHub Pages project site uses `/sevenyardsback` as its `baseurl`. When moving to the custom domain, change `url` to `https://www.sevenyardsback.com` and set `baseurl` to an empty string in `_config.yml`.

## Analytics

Set `goatcounter` or `google_analytics` in `_config.yml`. Tracking only loads in the production build.