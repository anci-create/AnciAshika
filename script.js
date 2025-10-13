$(document).ready(function () {
  // ✅ Categories with fixed working images
  var categories = {
    nature: [
      "https://picsum.photos/id/1015/600/350",
      "https://picsum.photos/id/1016/600/350",
      "https://picsum.photos/id/1018/600/350"
    ],
    animals: [
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=600&h=350&q=80",
      "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?auto=format&fit=crop&w=600&h=350&q=80",
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=600&h=350&q=80"
    ],
    cars: [
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=600&h=350&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=600&h=350&q=80",
    ]
  };

  var currentImages = categories.nature; // default category
  var currentIndex = 0;
  var total = currentImages.length;
  var autoSlideInterval;

  function loadSlider(images) {
    $(".slider img").remove(); // clear old images
    $.each(images, function (index, src) {
      var img = $("<img>").attr("src", src);
      if (index === 0) img.addClass("active");
      $(".slider").append(img);
    });
    currentIndex = 0;
    total = images.length;
    resetAutoSlide();
  }

  function showSlide(index) {
    $(".slider img").removeClass("active").fadeOut();
    $(".slider img").eq(index).addClass("active").fadeIn();
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(function () {
      $(".next").click();
    }, 3000);
  }

  // Load default category
  loadSlider(currentImages);

  // Category button click
  $(".categories button").click(function () {
    $(".categories button").removeClass("active"); // remove old active
    $(this).addClass("active"); // highlight new active
    var cat = $(this).data("category");
    currentImages = categories[cat];
    loadSlider(currentImages);
  });

  // Next button
  $(".next").click(function () {
    currentIndex = (currentIndex + 1) % total;
    showSlide(currentIndex);
  });

  // Prev button
  $(".prev").click(function () {
    currentIndex = (currentIndex - 1 + total) % total;
    showSlide(currentIndex);
  });
});
