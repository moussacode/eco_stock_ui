// shared/utils/pagination.util.ts
import { signal, computed, Signal } from '@angular/core';

export function createPagination<T>(source: Signal<T[]>, pageSize: number = 10) {
  const currentPage = signal(1);

  const totalItems = computed(() => source().length);
  const totalPages = computed(() => Math.max(1, Math.ceil(totalItems() / pageSize)));

  const paginatedItems = computed(() => {
    const start = (currentPage() - 1) * pageSize;
    return source().slice(start, start + pageSize);
  });

  const pages = computed(() =>
    Array.from({ length: totalPages() }, (_, i) => i + 1)
  );

  const displayRangeEnd = computed(() =>
    Math.min(currentPage() * pageSize, totalItems())
  );

  const displayRangeStart = computed(() =>
    totalItems() === 0 ? 0 : (currentPage() - 1) * pageSize + 1
  );

  function goToPage(page: number) {
    if (page < 1 || page > totalPages()) return;
    currentPage.set(page);
  }

  function previousPage() {
    goToPage(currentPage() - 1);
  }

  function nextPage() {
    goToPage(currentPage() + 1);
  }

  return {
    currentPage: currentPage.asReadonly(),
    totalItems,
    totalPages,
    paginatedItems,
    pages,
    displayRangeStart,
    displayRangeEnd,
    goToPage,
    nextPage,
    previousPage,
  };
}