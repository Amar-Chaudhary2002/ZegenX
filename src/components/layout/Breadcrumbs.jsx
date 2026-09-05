import { Link } from "react-router-dom";

/**
 * Visible breadcrumb trail. Pass the SAME array you pass to <SEO breadcrumbs={...} />
 * so the visible trail and the BreadcrumbList schema always match.
 *
 * Usage:
 *   <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Web Development", path: "/services/web-development-services" }]} />
 */
export default function Breadcrumbs({ items = [] }) {
  if (items.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.path}>
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link to={item.path}>{item.name}</Link>
              )}
              {!isLast && <span aria-hidden="true"> / </span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
