(function () {
  var firstLink = document.querySelector('#navbar-main .dropdown-item[href$="/people/#principal-investigators"]');
  if (!firstLink) return;

  var dropdown = firstLink.closest('.dropdown');
  var toggle = dropdown.querySelector('.dropdown-toggle');
  var menu = dropdown.querySelector('.dropdown-menu');

  menu.id = 'team-submenu';
  toggle.setAttribute('role', 'button');
  toggle.setAttribute('aria-controls', menu.id);

  // Bootstrap updates aria-expanded on clicks; the theme also opens on hover.
  function syncExpanded() {
    toggle.setAttribute('aria-expanded', String(menu.classList.contains('show')));
  }
  new MutationObserver(syncExpanded).observe(menu, { attributes: true, attributeFilter: ['class'] });
  syncExpanded();

  // A link with button semantics must support Space as well as Enter.
  toggle.addEventListener('keydown', function (event) {
    if (event.key === ' ') {
      event.preventDefault();
      toggle.click();
    }
  });
}());
