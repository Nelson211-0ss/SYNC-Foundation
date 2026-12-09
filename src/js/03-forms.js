/* ---------- Forms ----------
   Fields use data-error="How to fix it" messages. Set data-endpoint on the <form>
   to a form service URL (e.g. Formspree, Netlify Forms, a WordPress handler) to send. */
document.querySelectorAll('form[data-sy-form]').forEach(function (form) {
  var status = form.querySelector('.sy-form__status');

  function check(input) {
    var field = input.closest('.sy-field');
    var err = document.getElementById(input.id + '-err');
    var ok = input.checkValidity();
    if (field) field.classList.toggle('has-error', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    if (err) err.textContent = ok ? '' : (input.getAttribute('data-error') || 'Please check this field.');
    return ok;
  }

  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    input.addEventListener('blur', function () { if (input.value) check(input); });
    input.addEventListener('input', function () {
      if (input.closest('.sy-field.has-error')) check(input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));
    var firstBad = null;
    inputs.forEach(function (input) { if (!check(input) && !firstBad) firstBad = input; });
    if (firstBad) { firstBad.focus(); return; }

    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) {
      status.className = 'sy-form__status is-info';
      status.textContent = 'Thank you. Online sending is not switched on yet, so this message has not been sent. Please contact us using the details on our Contact page.';
      status.hidden = false;
      status.focus();
      return;
    }
    var btn = form.querySelector('[type="submit"]');
    btn.disabled = true;
    fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); })
      .then(function () {
        form.reset();
        status.className = 'sy-form__status is-success';
        status.textContent = 'Thank you. Your message has been sent and our team will reply soon.';
      })
      .catch(function () {
        status.className = 'sy-form__status is-info';
        status.textContent = 'Sorry, your message could not be sent. Please try again, or contact us using the details on our Contact page.';
      })
      .then(function () { btn.disabled = false; status.hidden = false; status.focus(); });
  });
});
