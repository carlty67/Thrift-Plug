// Category filter for the product grid.
// Clicking a filter button shows only items with a matching data-cat value.
const buttons = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('#product-grid .item');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    buttons.forEach(b => b.classList.toggle('active', b === btn));
    items.forEach(item => {
      item.style.display = (f === 'all' || item.dataset.cat === f) ? '' : 'none';
    });
  });
});
