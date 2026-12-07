import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seoRoutes from './seo-routes.json';

const SITE = 'https://rvatacontigo.com';

function setMeta(selector, attr, value) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Keeps the page title, description and canonical URL in step with the current route,
// so each page shows its own details in search results and link previews.
export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const key = pathname.replace(/\/+$/, '') || '/';
    const meta = seoRoutes[key] || seoRoutes['404'];
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:url"]', 'content', SITE + (key === '/' ? '/' : key));
    setMeta('link[rel="canonical"]', 'href', SITE + (key === '/' ? '/' : key));
  }, [pathname]);

  return null;
}
