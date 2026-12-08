(function () {
  if (window.__scanLoaded) return;
  window.__scanLoaded = 1;
  // 掃描器網址＝這個檔案所在的資料夾，不用手動填
  var SCAN_URL = new URL('./', document.currentScript.src).href;
  var ORIGIN = new URL(SCAN_URL).origin;

  function fill(el, v) {
    var proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function opts(id) {
    return [].map.call(document.querySelectorAll('#' + id + ' option'), function (o) { return o.value; })
      .filter(Boolean);
  }

  window.addEventListener('message', function (e) {
    if (e.origin !== ORIGIN) return;           // 只接受自己的掃描器
    var d = e.data || {};
    if (d.type === 'ready') {                  // 把網頁上的名單交給掃描器比對
      e.source.postMessage({ type: 'lists', preachers: opts('preachers'), temple: opts('temple') }, e.origin);
    }
    if (d.type === 'result') {
      var v = d.values || {}, n = 0;
      ['name', 'introducer', 'guarantor', 'preachers', 'age', 'record', 'money', 'tel', 'address', 'temple']
        .forEach(function (k) {
          var el = document.querySelector('input[name="' + k + '"]');
          if (el && v[k]) { fill(el, v[k]); n++; }
        });
      if (v.sex) {
        var r = document.querySelector('input[name="sex"][value="' + v.sex + '"]');
        if (r) { r.click(); n++; }
      }
      alert('已填入 ' + n + ' 個欄位，請逐欄檢查後再按「送出存檔」');
    }
  });

  var b = document.createElement('button');
  b.type = 'button';
  b.textContent = '📷 掃描';
  b.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:99999;padding:14px 18px;font-size:18px;border:0;border-radius:10px;background:#2563eb;color:#fff';
  b.onclick = function () { window.open(SCAN_URL, 'ocrscan'); };
  document.body.appendChild(b);
})();
