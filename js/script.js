// NAV
function updateNav() {
  if ($(window).scrollTop() > 50) {
    $("nav").addClass("bg-[#1c1c1c]");
  } else {
    $("nav").removeClass("bg-[#1c1c1c]");
  }
}

// MOBILE MENU
function openMenu() {
  $("#mobile-menu")
    .addClass("flex")
    .removeClass("opacity-0 pointer-events-none");
  setTimeout(function () {
    $("#mobile-menu").addClass("is-open");
  }, 5);
  $("#icon-open").addClass("hidden");
}

function closeMenu() {
  $("#mobile-menu")
    .removeClass("is-open")
    .addClass("opacity-0 pointer-events-none");
  setTimeout(function () {
    $("#mobile-menu").removeClass("flex");
  }, 400);
  $("#icon-open").removeClass("hidden");
}

$("#menu-toggle").on("click", openMenu);
$("#menu-close").on("click", closeMenu);

$(document).ready(function () {
  updateNav();
  $(window).on("scroll", updateNav);

  // MARQUEE
  const $marquee = $(".marquee-track");
  if ($marquee.length) {
    const speed = 2;
    let position = 0;
    const totalWidth = $marquee[0].scrollWidth / 2;
    let paused = false;

    $marquee.on("mouseenter", () => (paused = true));
    $marquee.on("mouseleave", () => (paused = false));

    function tick() {
      if (!paused) {
        position -= speed;
        if (Math.abs(position) >= totalWidth) position = 0;
        $marquee.css("transform", `translateX(${position}px)`);
      }
      requestAnimationFrame(tick);
    }

    tick();
  }

  // THUMBNAILS
  $(".thumbnail").on("click", function () {
    const src = $(this).data("src");
    $("#main-image").attr("src", src);

    $(".thumbnail")
      .removeClass("border-2 border-brand-300")
      .addClass("border border-brand-700");

    $(this)
      .removeClass("border border-brand-700")
      .addClass("border-2 border-brand-300");
  });

  // BUNDLE SELECT
  $(".bundle-btn").on("click", function () {
    $(".bundle-btn")
      .removeClass("bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.2)]")
      .addClass("bg-transparent border-transparent");

    $(".bundle-btn .radio-circle")
      .removeClass("border-[rgba(255,255,255,0.6)]")
      .addClass("border-[rgba(255,255,255,0.25)]");

    $(".bundle-btn .radio-dot").addClass("hidden");

    $(this)
      .removeClass("bg-transparent border-transparent")
      .addClass("bg-[rgba(255,255,255,0.08)] border-[rgba(255,255,255,0.2)]");

    $(this)
      .find(".radio-circle")
      .removeClass("border-[rgba(255,255,255,0.25)]")
      .addClass("border-[rgba(255,255,255,0.6)]");

    $(this).find(".radio-dot").removeClass("hidden");
  });

  // EDITION BTN ARROW HOVER
  $(".btn-sky")
    .on("mouseenter", function () {
      $(this).find("svg").css("fill", "#16ADFA");
    })
    .on("mouseleave", function () {
      $(this).find("svg").css("fill", "#ffffff");
    });

  // ACCORDION
  $(".accordion-content").hide();

  $("#part-accordion .accordion-item")
    .first()
    .find(".accordion-content")
    .show();
  $("#part-accordion .accordion-item")
    .first()
    .find(".icon-plus")
    .addClass("hidden");
  $("#part-accordion .accordion-item")
    .first()
    .find(".icon-minus")
    .removeClass("hidden");
  $("#part-accordion .accordion-item").first().addClass("is-open");

  $("#faq-accordion .accordion-item").first().find(".accordion-content").show();
  $("#faq-accordion .accordion-item")
    .first()
    .find(".icon-plus")
    .addClass("hidden");
  $("#faq-accordion .accordion-item")
    .first()
    .find(".icon-minus")
    .removeClass("hidden");

  $(".accordion-trigger").on("click", function () {
    const $item = $(this).closest(".accordion-item");
    const $content = $item.find(".accordion-content");
    const $container = $(this).closest("#part-accordion, #faq-accordion");
    const isOpen = $content.is(":visible");

    $container.find(".accordion-content").slideUp(300);
    $container.find(".icon-plus").removeClass("hidden");
    $container.find(".icon-minus").addClass("hidden");
    $container.find(".accordion-item").removeClass("is-open");

    if (!isOpen) {
      $content.slideDown(300);
      $item.find(".icon-plus").addClass("hidden");
      $item.find(".icon-minus").removeClass("hidden");
      $item.addClass("is-open");
    }
  });
});
