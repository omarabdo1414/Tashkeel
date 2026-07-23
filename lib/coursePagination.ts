export const COURSES_PER_PAGE = 12;

type RequestedPage = string | string[] | undefined;

export function paginateItems<T>(
  items: readonly T[],
  requestedPage: RequestedPage,
  pageSize = COURSES_PER_PAGE
) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const parsedPage = typeof requestedPage === 'string' ? Number(requestedPage) : 1;
  const currentPage =
    Number.isInteger(parsedPage) && parsedPage >= 1 && parsedPage <= totalPages
      ? parsedPage
      : 1;
  const startIndex = (currentPage - 1) * pageSize;

  return {
    currentPage,
    totalPages,
    items: items.slice(startIndex, startIndex + pageSize),
  };
}
