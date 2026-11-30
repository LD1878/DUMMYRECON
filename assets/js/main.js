(function () {
  function initMobileMenu() {
    var btn = document.querySelector('[data-menu-toggle]');
    var nav = document.querySelector('[data-mobile-nav]');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  }

  function formatGBP(num) {
    if (Math.abs(num) >= 1000000) {
      return '£' + (num / 1000000).toFixed(2).replace(/\.00$/, '') + 'm';
    }
    if (Math.abs(num) >= 1000) {
      return '£' + Math.round(num / 1000).toLocaleString('en-GB') + 'k';
    }
    return '£' + Math.round(num).toLocaleString('en-GB');
  }

  function initLeakageCalculator() {
    var form = document.querySelector('[data-leak-form]');
    if (!form) return;
    var volInput = form.querySelector('[name="annualVolume"]');
    var feePctInput = form.querySelector('[name="feeRate"]');
    var fxShareInput = form.querySelector('[name="fxShare"]');
    var reserveInput = form.querySelector('[name="heldReserves"]');
    function calculate() {
      var vol = Math.max(0, Number(volInput.value) || 0);
      var feeRate = Math.max(0, Number(feePctInput.value) || 0) / 100;
      var fxShare = Math.min(100, Math.max(0, Number(fxShareInput.value) || 0)) / 100;
      var reserves = Math.max(0, Number(reserveInput.value) || 0);
      var fxVol = vol * fxShare;
      var estFees = vol * feeRate;
      var settleLow = vol * 0.0005, settleHigh = vol * 0.002;
      var fxLow = fxVol * 0.002, fxHigh = fxVol * 0.005;
      var feeLow = estFees * 0.01, feeHigh = estFees * 0.03;
      var dupLow = vol * 0.0001, dupHigh = vol * 0.0005;
      var resLow = reserves * 0.10, resHigh = reserves * 0.30;
      var annualLow = settleLow + fxLow + feeLow + dupLow;
      var annualHigh = settleHigh + fxHigh + feeHigh + dupHigh;
      var setText = function(sel, val) { var el = document.querySelector(sel); if (el) el.textContent = val; };
      setText('[data-out-annual-low]', formatGBP(annualLow));
      setText('[data-out-annual-high]', formatGBP(annualHigh));
      setText('[data-out-oneoff-low]', formatGBP(resLow));
      setText('[data-out-oneoff-high]', formatGBP(resHigh));
      setText('[data-row-settlement]', formatGBP(settleLow) + ' – ' + formatGBP(settleHigh));
      setText('[data-row-fx]', formatGBP(fxLow) + ' – ' + formatGBP(fxHigh));
      setText('[data-row-fee]', formatGBP(feeLow) + ' – ' + formatGBP(feeHigh));
      setText('[data-row-dup]', formatGBP(dupLow) + ' – ' + formatGBP(dupHigh));
      setText('[data-row-reserve]', formatGBP(resLow) + ' – ' + formatGBP(resHigh));
    }
    form.addEventListener('input', calculate);
    calculate();
  }

  function initBlogFilters() {
    var buttons = document.querySelectorAll('[data-filter-cat]');
    var cards = document.querySelectorAll('[data-post-cat]');
    if (!buttons.length || !cards.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter-cat');
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        cards.forEach(function (card) {
          card.style.display = (cat === 'All' || card.getAttribute('data-post-cat') === cat) ? '' : 'none';
        });
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initLeakageCalculator();
    initBlogFilters();
  });
})();
