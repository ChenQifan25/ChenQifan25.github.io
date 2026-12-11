(function () {
  "use strict";

  // 移动端导航开关
  var toggle = document.getElementById("nav-toggle");
  var header = document.querySelector(".site-header");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // 点击导航链接后关闭移动端菜单
  var navLinks = document.querySelectorAll(".main-nav a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (header) header.classList.remove("nav-open");
    });
  });

  // 滚动显现动画（IntersectionObserver）
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  // 技能条填充动画
  var skillFills = document.querySelectorAll(".skill-fill");
  if ("IntersectionObserver" in window && skillFills.length) {
    var skillObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var fill = entry.target;
            var pct = fill.getAttribute("data-width") || "0";
            fill.style.width = pct + "%";
            skillObserver.unobserve(fill);
          }
        });
      },
      { threshold: 0.3 }
    );
    skillFills.forEach(function (fill) {
      skillObserver.observe(fill);
    });
  } else {
    skillFills.forEach(function (fill) {
      fill.style.width = (fill.getAttribute("data-width") || "0") + "%";
    });
  }
})();
