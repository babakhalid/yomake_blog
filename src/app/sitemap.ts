import type { MetadataRoute } from 'next';
import { getArticleTopic, getIndexableArticles, lastModified } from '@/utils/articles';
import { founderResources } from '@/data/founderResources';
import { templates } from '@/data/templates';
import { SITE_URL, absoluteUrl, topics } from '@/utils/site';

// Built from the same article index as the pages, so it can never list a URL that doesn't exist.
// noindex articles stay out: a sitemap should only list pages we want indexed.
export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getIndexableArticles();
  const newest = (list: typeof articles) => list.map(lastModified).sort().pop();
  const latest = newest(articles);

  return [
    { url: `${SITE_URL}/`, lastModified: latest },
    { url: `${SITE_URL}/articles`, lastModified: latest },
    { url: `${SITE_URL}/about`, lastModified: latest },
    { url: `${SITE_URL}/fde-roadmap`, lastModified: '2026-11-22' },
    { url: `${SITE_URL}/ai-news/apple-vs-openai`, lastModified: '2026-11-28' },
    { url: `${SITE_URL}/ai-news/riemann-hypothesis`, lastModified: '2026-11-28' },
    { url: `${SITE_URL}/ai-news/judge-a-prediction`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/pitch-guide`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/is-your-job-on-the-list`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/skills-companies-hire-back`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/ai-at-work-without-hiding`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/ai-skills-employers-want`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/index-funds-in-five-minutes`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/how-your-eyes-trick-you`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/ai-proof-trades`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/the-new-ai-interview`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/when-to-say-yes`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/ai-news/spotting-the-next-big-thing`, lastModified: '2026-11-29' },
    { url: `${SITE_URL}/founders`, lastModified: founderResources.map((resource) => resource.updated).sort().pop() },
    ...founderResources.map((resource) => ({ url: `${SITE_URL}/founders/${resource.slug}`, lastModified: resource.updated })),
    { url: `${SITE_URL}/templates`, lastModified: templates.map((template) => template.updated).sort().pop() },
    ...templates.map((template) => ({ url: `${SITE_URL}/templates/${template.slug}`, lastModified: template.updated })),
    ...topics.map((topic) => ({
      url: `${SITE_URL}/topics/${topic.slug}`,
      lastModified: newest(articles.filter((article) => getArticleTopic(article).slug === topic.slug)) ?? latest,
    })),
    ...articles.map((article) => ({
      url: `${SITE_URL}/articles/${article.slug}`,
      lastModified: lastModified(article),
      ...(article.frontmatter.image && { images: [absoluteUrl(article.frontmatter.image)] }),
    })),
  ];
}
