/**
 * Builds the list of page buttons to render, inserting "ellipsis" markers for
 * gaps. Always keeps the first and last page visible plus a window around the
 * current page. e.g. (3, 99) -> [1, 2, 3, 4, "ellipsis", 99].
 */
export function getPaginationItems(
  current: number,
  totalPages: number,
  siblings = 1,
): (number | "ellipsis")[] {
  if (totalPages <= 1) return [1];

  const items: (number | "ellipsis")[] = [];
  const windowStart = Math.max(2, current - siblings);
  const windowEnd = Math.min(totalPages - 1, current + siblings);

  items.push(1);
  if (windowStart > 2) items.push("ellipsis");

  for (let page = windowStart; page <= windowEnd; page += 1) {
    items.push(page);
  }

  if (windowEnd < totalPages - 1) items.push("ellipsis");
  items.push(totalPages);

  return items;
}
