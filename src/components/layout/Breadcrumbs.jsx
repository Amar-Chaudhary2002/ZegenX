import { Link } from "react-router-dom";

/**
 * Visible breadcrumb navigation.
 *
 * IMPORTANT:
 * Pass the same breadcrumb array to:
 *
 * <Breadcrumbs items={items} />
 * <SEO breadcrumbs={items} />
 *
 * This keeps the visible breadcrumb trail and
 * BreadcrumbList structured data synchronized.
 *
 * Example:
 *
 * const breadcrumbs = [
 *   { name: "Home", path: "/" },
 *   {
 *     name: "Web Development",
 *     path: "/services/web-development-services",
 *   },
 * ];
 */

function normalizePath(path = "/") {
  if (!path || path === "/") {
    return "/";
  }

  const cleanPath = String(path).trim().replace(/^\/+/, "").replace(/\/+$/, "");

  return `/${cleanPath}`;
}

export default function Breadcrumbs({ items = [] }) {
  // A breadcrumb trail should contain at least
  // a parent and the current page.
  if (!Array.isArray(items) || items.length < 2) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, index) => {
          if (!item?.name) {
            return null;
          }

          const isLast = index === items.length - 1;
          const path = normalizePath(item.path);

          return (
            <li key={`${path}-${index}`}>
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link to={path}>{item.name}</Link>
              )}

              {!isLast && (
                <span aria-hidden="true" className="breadcrumbs__separator">
                  {" / "}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
