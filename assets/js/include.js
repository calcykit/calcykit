(function () {
  function loadIncludes() {
    var nodes = document.querySelectorAll('[data-include]');
    var promises = Array.prototype.map.call(nodes, function (el) {
      var url = el.getAttribute('data-include');
      return fetch(url)
        .then(function (res) {
          if (!res.ok) throw new Error('Failed to load include: ' + url);
          return res.text();
        })
        .then(function (html) {
          el.outerHTML = html;
        })
        .catch(function (err) {
          console.error(err);
        });
    });
    Promise.all(promises).then(function () {
      document.dispatchEvent(new CustomEvent('includes:loaded'));
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadIncludes);
  } else {
    loadIncludes();
  }
})();
