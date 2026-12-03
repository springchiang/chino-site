/* 页面交互：产品 Tab、图集渲染、灯箱、移动端菜单 */
(function () {
  "use strict";

  var current = "belt";
  var galleryEl = document.getElementById("gallery");
  var introEl = document.getElementById("prodIntro");
  var countEl = document.getElementById("imgCount");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");

  function assetPath(prod, file) {
    var dir = { belt: "belt", press: "press", ceramic: "ceramic", beltpress: "beltpress", application: "application" }[prod];
    if (!dir) dir = "parts";
    return "assets/" + dir + "/" + file;
  }

  function render() {
    var data = SITE_DATA[current];
    introEl.innerHTML = "<h3>" + data.name + "</h3><p>" + data.intro + "</p>";

    var html = "";
    data.images.forEach(function (file) {
      var tag = current === "parts" && PART_TAGS[file] ? '<span class="tag">' + PART_TAGS[file] + "</span>" : "";
      html +=
        '<figure class="gallery-item" data-src="' + assetPath(current, file) + '">' +
        '<img src="' + assetPath(current, file) + '" alt="' + data.name + ' ' + file.replace(/\.jpg$/, "") + '" loading="lazy">' +
        tag +
        "</figure>";
    });
    galleryEl.innerHTML = html;
    countEl.textContent = data.images.length;
  }

  function switchTo(prod) {
    current = prod;
    document.querySelectorAll(".prod-tab").forEach(function (t) {
      t.classList.toggle("active", t.getAttribute("data-prod") === prod);
    });
    render();
  }

  document.getElementById("prodTabs").addEventListener("click", function (e) {
    var tab = e.target.closest(".prod-tab");
    if (tab) switchTo(tab.getAttribute("data-prod"));
  });

  /* 灯箱 */
  galleryEl.addEventListener("click", function (e) {
    var item = e.target.closest(".gallery-item");
    if (!item) return;
    lbImg.src = item.getAttribute("data-src");
    lightbox.classList.add("open");
  });
  document.getElementById("lbClose").addEventListener("click", function () {
    lightbox.classList.remove("open");
    lbImg.src = "";
  });
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") lightbox.classList.remove("open");
  });

  /* 移动端菜单 */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
  mainNav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") mainNav.classList.remove("open");
  });

  render();
})();
