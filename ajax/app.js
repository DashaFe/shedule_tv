(function () {
  var list = document.getElementById('days');
  var status = document.getElementById('status');

  function fmtDate(iso) { // 2014-02-28 -> 28.02.2014
    return iso.slice(8, 10) + '.' + iso.slice(5, 7) + '.' + iso.slice(0, 4);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function render(events) {
    // группировка по дате
    var byDate = {};
    events.forEach(function (e) {
      var d = e.Date.trim();
      (byDate[d] = byDate[d] || []).push(e);
    });

    Object.keys(byDate).sort().forEach(function (date) {
      var li = el('li', 'day');
      var label = el('span', 'date', fmtDate(date));
      label.tabIndex = 0;
      var ul = el('ul', 'programs');

      byDate[date]
        .sort(function (a, b) { return a.Start.trim() < b.Start.trim() ? -1 : 1; })
        .forEach(function (e) {
          var item = el('li');
          item.appendChild(el('time', null, e.Start.trim().slice(0, 5)));
          var title = el('span', 'title', e.Title.trim());
          title.title = (e.Info || '').trim();
          item.appendChild(title);
          ul.appendChild(item);
        });

      li.appendChild(label);
      li.appendChild(ul);
      list.appendChild(li);
    });
    status.textContent = 'Наведите курсор на дату, чтобы увидеть передачи.';
  }

  // AJAX-подгрузка JSON
  fetch('tv.json')
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (data) { render([].concat(data.TVGrid.Event)); })
    .catch(function (err) {
      status.textContent = 'Не удалось загрузить tv.json: ' + err.message +
        ' (откройте страницу через локальный сервер, а не через file://)';
    });
})();
