# Project rules
- Episode-page funnel tone is selected by the pure `episodeFunnelTone` helper, with readiness matching before direct matching, so topic rules remain independently testable.
- Blog articles use individual pages and the existing shared article components, with matching entries in blog data, answer summaries, sitemap, and prerender routes so readers and crawlers can discover complete articles.
- SEO article-image checks require either an emitted local file or a matching image asset pointer for Lovable-hosted URLs, because hosted media is not emitted into the build output.