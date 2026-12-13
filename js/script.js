$(function () {

  $("#showMore").on("click", function () {
    $("#moreAbout").slideToggle(350);
    $(this).text($(this).text() === "Show more" ? "Show less" : "Show more");
  });


  $(".reveal-card").hide().each(function (index) {
    $(this).delay(index * 120).fadeIn(450);
  });


  $("#contactForm").on("submit", function (event) {
    event.preventDefault();
    const form = this;
    if (!form.checkValidity()) {
      event.stopPropagation();
      $(form).addClass("was-validated");
      return;
    }
    $("#formSuccess").removeClass("d-none").hide().fadeIn(300);
    form.reset();
    $(form).removeClass("was-validated");
  });


  $('a[href^="#"]').on("click", function (event) {
    const target = $(this.getAttribute("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body").animate({scrollTop: target.offset().top - 75 }, 500);
    }
  });
  
});