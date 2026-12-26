/**
 * Shared JavaScript & jQuery Interactions
 * Project: Deekshith K M - Resume & Bio-data Website
 * Features:
 *   1. Active navigation link highlighting based on current page
 *   2. Dark / Light theme toggle persisted in localStorage
 *   3. Mobile hamburger menu toggle
 *   4. Smooth fade-in animations on page load and scroll
 *   5. Animated skill progress bars on resume.html
 *   6. Contact form validation and feedback toast on contact.html
 */

$(document).ready(function () {
  /* ------------------------------------------------------------
     1. Active Navigation Link Highlighting
     ------------------------------------------------------------ */
  const currentPath = window.location.pathname.split("/").pop() || "index.html";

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
      $themeBtn.html('<span aria-hidden="true">☀️</span> Light');
      $themeBtn.attr("aria-label", "Switch to Light Mode");
    } else {
      $("html").removeAttr("data-theme");
      $themeBtn.html('<span aria-hidden="true">🌙</span> Dark');
      $themeBtn.attr("aria-label", "Switch to Dark Mode");
    }
  }

  // Load saved preference on startup
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  $themeBtn.on("click", function () {
    const isDark = $("html").attr("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });

  /* ------------------------------------------------------------
     3. Mobile Hamburger Menu Toggle
     ------------------------------------------------------------ */
  const $menuToggle = $("#menuToggle");
  const $navLinks = $(".nav-links");

  $menuToggle.on("click", function () {
    $navLinks.toggleClass("open");
    const isExpanded = $navLinks.hasClass("open");
    $(this).attr("aria-expanded", isExpanded);
  });

  // Close mobile menu when a link is clicked
  $navLinks.find("a").on("click", function () {
    $navLinks.removeClass("open");
    $menuToggle.attr("aria-expanded", "false");
  });

  /* ------------------------------------------------------------
     4. Smooth Fade-In Animations on Load & Scroll
     ------------------------------------------------------------ */
  function revealVisibleElements() {
    const windowBottom = $(window).scrollTop() + $(window).height();

    $(".fade-in").each(function () {
      const elementTop = $(this).offset().top;
      if (elementTop < windowBottom - 30) {
        $(this).addClass("visible");
      }
    });
  }

  // Initial trigger on load, plus scroll listener
  revealVisibleElements();
  $(window).on("scroll", revealVisibleElements);

  /* ------------------------------------------------------------
     5. Skill Bar Animation (resume.html)
     ------------------------------------------------------------ */
  if ($(".skill-fill").length > 0) {
    // Small delay so the CSS width transition is clearly visible after page load
    setTimeout(function () {
      $(".skill-fill").each(function () {
        const targetPercent = $(this).data("percent");
        $(this).css("width", targetPercent + "%");
      });
    }, 200);
  }

  /* ------------------------------------------------------------
     6. Print / Download Resume Button (resume.html)
     ------------------------------------------------------------ */
  $("#printResumeBtn").on("click", function () {
    window.print();
  });

  /* ------------------------------------------------------------
     7. Contact Form Validation & Submission (contact.html)
     ------------------------------------------------------------ */
  const $contactForm = $("#contactForm");

  if ($contactForm.length > 0) {
    $contactForm.on("submit", function (event) {
      event.preventDefault(); // Prevent page reload

      let isValid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Helper to show or clear field errors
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

        // Automatically hide toast after 6 seconds
        setTimeout(function () {
          $("#toastMessage").fadeOut(400);
        }, 6000);
      }
    });

    // Clear error state as user types
    $contactForm.find(".form-control").on("input", function () {
      $(this).removeClass("input-error");
      $(this).siblings(".error-text").hide();
    });
  }
});
