/* ===== Sidebar Searchbar ===== */

export function setupSearch(): void {
  const search = document.getElementById("searchBar") as HTMLInputElement;
  const list = document.getElementById("errorList") as HTMLElement;
  search.addEventListener("input", () => {
    const term = search.value.toLowerCase();
    [...(list.children as HTMLCollectionOf<HTMLElement>)].forEach((i) => {
      i.style.display = i.textContent.toLowerCase().includes(term)
        ? ""
        : "none";
    });
  });
}
