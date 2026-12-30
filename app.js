$(function () {
  const profile = window.resumeProfile;
  const $menu = $('.nav-links');
  const $menuToggle = $('.menu-toggle');

  $('[data-profile]').each(function () {
    const key = $(this).attr('data-profile');
    if (profile[key] !== undefined) $(this).text(profile[key]);
  });
  $('[data-profile-university]').text(profile.university).toggle(Boolean(profile.university));
  $('[data-profile-performance]').text(profile.academicPerformance).toggle(Boolean(profile.academicPerformance));
  $('[data-profile-project-technologies]').text(profile.projectTechnologies);
  $('[data-profile-project-role]').text(profile.projectRole);
  $('[data-profile-contact]').each(function () {
    const key = $(this).attr('data-profile-contact');
    $(this).toggle(Boolean(profile[key]));
  });
  $('[data-profile-contact-block]').each(function () {
    $(this).toggle($(this).find('[data-profile-contact]:visible').length > 0);
  });
  $('[data-profile-link]').each(function () {
    const key = $(this).attr('data-profile-link');
    const value = profile[key];
    if (!value) {
      $(this).closest('[data-profile-contact]').hide();
    } else if (key === 'email') {
      $(this).attr('href', 'mailto:' + value).text(value);
    } else if (key === 'phone') {
      $(this).attr('href', 'tel:' + value).text(value);
    } else {
      try {
        const url = new URL(value);
        if (url.protocol === 'https:') $(this).attr({ href: url.href, target: '_blank', rel: 'noopener noreferrer' }).text(url.href);
        else $(this).replaceWith(document.createTextNode(value));
      } catch {
        $(this).replaceWith(document.createTextNode(value));
      }
    }
  });
  document.title = document.title.replace(/\s\|\s.*$/, ' | ' + profile.name);

  $menuToggle.on('click', function () {
    const isOpen = $menu.toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', String(isOpen));
  });

  $menu.find('a').on('click', function () {
    $menu.removeClass('open');
    $menuToggle.attr('aria-expanded', 'false');
  });

  $('#download-resume').on('click', function () {
    window.print();
  });

  if (new URLSearchParams(window.location.search).has('download')) window.print();

  $('#contact-form').on('submit', function (event) {
    event.preventDefault();
    const $form = $(this);
    const $message = $('#form-message');
    const name = $.trim($form.find('[name="name"]').val());
    const email = $.trim($form.find('[name="email"]').val());
    const note = $.trim($form.find('[name="message"]').val());
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    $message.removeClass('success').text('');
    if (!name || !email || !note) {
      $message.text('Please complete all fields before sending.');
      return;
    }
    if (!emailPattern.test(email)) {
      $message.text('Please enter a valid email address.');
      return;
    }
    if (!profile.email) {
      $message.text('Add your email address in assets/js/profile.js to enable the email draft.');
      return;
    }

    const subject = encodeURIComponent('Portfolio message from ' + name);
    const body = encodeURIComponent(note + '\n\nFrom: ' + name + ' (' + email + ')');
    $message.addClass('success').text('Your email app will open with this message ready to send.');
    window.location.href = 'mailto:' + encodeURIComponent(profile.email) + '?subject=' + subject + '&body=' + body;
  });
});
