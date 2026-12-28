/**
 * Shared JavaScript & jQuery Interactions
 * Project: Deekshith K M - Portfolio, Resume & Bio-data Website
 * Features:
 *   1. Active navigation link highlighting (handles clean Vercel URLs)
 *   2. Dark / Light theme toggle persisted in localStorage
 *   3. Mobile hamburger menu toggle (with outside-click & Escape close)
 *   4. Sticky header scroll state
 *   5. Smooth fade-in animations on page load and scroll
 *   6. Animated skill progress bars on resume.html
 *   7. Print buttons for Resume and Bio-data
 *   8. Contact form validation and feedback toast on contact.html
 */

$(document).ready(function () {
  /* ------------------------------------------------------------
     1. Active Navigation Link Highlighting
     ------------------------------------------------------------ */
  const rawPath = window.location.pathname.split("/").pop() || "index.html";
  const currentPath = rawPath.includes(".") ? rawPath : `${rawPath}.html`;

  $(".nav-links a").each(function () {
    const linkHref = $(this).attr("href");
    if (linkHref === currentPath) {
      $(this).addClass("active").attr("aria-current", "page");
    }
  });

  /* ------------------------------------------------------------
     2. Dark / Light Mode Toggle with localStorage Persistence
     ------------------------------------------------------------ */
  const THEME_KEY = "deekshith_site_theme";
  const $themeBtn = $("#themeToggle");

  function applyTheme(theme) {
    if (theme === "dark") {
      $("html").attr("data-theme", "dark");
      $themeBtn.html('<span aria-hidden="true">☀️</span><span class="theme-label">Light</span>');
      $themeBtn.attr("aria-label", "Switch to Light Mode");
    } else {
      $("html").removeAttr("data-theme");
      $themeBtn.html('<span aria-hidden="true">🌙</span><span class="theme-label">Dark</span>');
      $themeBtn.attr("aria-label", "Switch to Dark Mode");
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  $themeBtn.on("click", function () {
    const isDark = $("html").attr("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, nextTheme);
    } catch (e) {}
    applyTheme(nextTheme);
  });

  /* ------------------------------------------------------------
     3. Mobile Hamburger Menu Toggle
     ------------------------------------------------------------ */
  const $menuToggle = $("#menuToggle");
  const $navLinks = $(".nav-links");

  function closeMenu() {
    $navLinks.removeClass("open");
    $menuToggle.removeClass("is-active").attr("aria-expanded", "false");
  }

  $menuToggle.on("click", function (event) {
    event.stopPropagation();
    const willOpen = !$navLinks.hasClass("open");
    $navLinks.toggleClass("open", willOpen);
    $(this).toggleClass("is-active", willOpen).attr("aria-expanded", String(willOpen));
  });

  // Close mobile menu when a link is clicked
  $navLinks.find("a").on("click", closeMenu);

  // Close mobile menu when clicking outside
  $(document).on("click", function (event) {
    if ($navLinks.hasClass("open") && !$(event.target).closest(".site-header").length) {
      closeMenu();
    }
  });

  // Close mobile menu on Escape key
  $(document).on("keydown", function (event) {
    if (event.key === "Escape" && $navLinks.hasClass("open")) {
      closeMenu();
      $menuToggle.trigger("focus");
    }
  });

  /* ------------------------------------------------------------
     4. Sticky Header Scroll Shadow
     ------------------------------------------------------------ */
  const $siteHeader = $("#siteHeader");

  function updateHeaderScroll() {
    $siteHeader.toggleClass("scrolled", $(window).scrollTop() > 8);
  }

  updateHeaderScroll();
  $(window).on("scroll", updateHeaderScroll);

  /* ------------------------------------------------------------
     5. Smooth Fade-In Animations on Load & Scroll
     ------------------------------------------------------------ */
  function revealVisibleElements() {
    const windowBottom = $(window).scrollTop() + $(window).height();

    $(".fade-in").each(function () {
      const elementTop = $(this).offset().top;
      if (elementTop < windowBottom - 20) {
        $(this).addClass("visible");
      }
    });
  }

  revealVisibleElements();
  $(window).on("scroll", revealVisibleElements);

  /* ------------------------------------------------------------
     6. Skill Bar Animation (resume.html)
     ------------------------------------------------------------ */
  if ($(".skill-fill").length > 0) {
    setTimeout(function () {
      $(".skill-fill").each(function () {
        const targetPercent = $(this).data("percent");
        $(this).css("width", targetPercent + "%");
      });
    }, 200);
  }

  /* ------------------------------------------------------------
     7. Print / Download Buttons (resume.html & biodata.html)
     ------------------------------------------------------------ */
  $("#printResumeBtn, #printBiodataBtn").on("click", function () {
    window.print();
  });

  /* ------------------------------------------------------------
     8. Contact Form Validation & Submission (contact.html)
     ------------------------------------------------------------ */
  const $contactForm = $("#contactForm");

  if ($contactForm.length > 0) {
    $contactForm.on("submit", function (event) {
      event.preventDefault();

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      function validateField($input, condition, errorMsg) {
        const $errorEl = $input.siblings(".error-text");
        if (!condition) {
          $input.addClass("input-error");
          $errorEl.text(errorMsg).show();
          isValid = false;
        } else {
          $input.removeClass("input-error");
          $errorEl.hide();
        }
      }

      const $name = $("#name");
      const $email = $("#email");
      const $subject = $("#subject");
      const $message = $("#message");

      validateField($name, $.trim($name.val()).length >= 2, "Please enter your full name (at least 2 characters).");
      validateField($email, emailRegex.test($.trim($email.val())), "Please enter a valid email address.");
      validateField($subject, $.trim($subject.val()).length >= 3, "Please enter a subject.");
      validateField($message, $.trim($message.val()).length >= 10, "Please enter a message (at least 10 characters).");

      if (isValid) {
        const senderName = $.trim($name.val());
        $("#toastMessage")
          .html(
            `<strong>Message sent!</strong> Thank you, ${$("<div>").text(senderName).html()}. Your message has been recorded (static demo).`
          )
          .fadeIn(300);

        $contactForm[0].reset();

        setTimeout(function () {
          $("#toastMessage").fadeOut(400);
        }, 6000);
      }
    });

    $contactForm.find(".form-control").on("input", function () {
      $(this).removeClass("input-error");
      $(this).siblings(".error-text").hide();
    });
  }
});
