import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metadata, pages } from "../seo.mjs";

function headElement(tag, attribute, value) {
  const current = document.head.querySelector(`${tag}[${attribute}="${value}"]`);
  if (current) return current;
  const element = document.createElement(tag);
  element.setAttribute(attribute, value);
  document.head.appendChild(element);
  return element;
}

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const route = pathname.replace(/\/+$/, "").toLowerCase() || "/";
    if (!pages[route]) return;
    const { title, url, tags, schema } = metadata(route);
    document.title = title;
    headElement("link", "rel", "canonical").href = url;
    for (const [key, value] of Object.entries(tags)) {
      headElement("meta", key.startsWith("og:") ? "property" : "name", key).content = value;
    }
    headElement("script", "type", "application/ld+json").textContent = JSON.stringify(schema);
  }, [pathname]);
  return null;
}
