(function () {
  document.querySelectorAll('#navbar-main .dropdown').forEach(function (dropdown, index) {
    var toggle = dropdown.querySelector('.dropdown-toggle');
    var menu = dropdown.querySelector('.dropdown-menu');
    if (!toggle || !menu) return;

    menu.id = menu.id || 'navigation-submenu-' + index;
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
  });
}());
