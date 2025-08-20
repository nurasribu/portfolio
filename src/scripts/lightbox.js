document.addEventListener("DOMContentLoaded", () => {
  const videos = document.querySelectorAll("video");
  const items = document.querySelectorAll(".item");
  const lightbox = document.getElementById("lightbox");
  const lightboxContent = lightbox.querySelector(".lightbox-content");
  const closeBtn = document.getElementById("lightbox-close");

  // Lazy load videos
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const video = entry.target;
        if (!video.src && video.dataset.src) {
          video.src = video.dataset.src;
          video.play().catch(() => console.log("Autoplay blocked"));
        }
        observer.unobserve(video);
      }
    });
  }, { threshold: 0.25 });

  videos.forEach(video => observer.observe(video));

  // Open lightbox on click
  items.forEach(item => {
    item.addEventListener("click", () => {
      lightbox.classList.add("active");
      const media = item.querySelector("video, img");
      if (media.tagName.toLowerCase() === "video") {
        const clone = media.cloneNode(true);
        clone.controls = true;
        clone.autoplay = true;
        lightboxContent.innerHTML = "";
        lightboxContent.appendChild(clone);
      } else {
        const clone = media.cloneNode(true);
        lightboxContent.innerHTML = "";
        lightboxContent.appendChild(clone);
      }
    });
  });

  // Close lightbox
  closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("active");
    lightboxContent.innerHTML = "";
  });

  // Close on background click
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove("active");
      lightboxContent.innerHTML = "";
    }
  });
});
