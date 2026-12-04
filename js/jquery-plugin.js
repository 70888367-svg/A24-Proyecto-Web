/* Activación del plugin bxSlider en la portada A24.
   jQuery y bxSlider se cargan antes de este archivo en index.html. */
$(document).ready(function () {
  if ($(".bxslider").length) {
    $(".bxslider").bxSlider({
      mode: "fade",
      auto: true,
      pause: 4500,
      speed: 700,
      controls: true,
      pager: true,
      captions: false,
      adaptiveHeight: true,
      stopAutoOnClick: true
    });
  }
});
