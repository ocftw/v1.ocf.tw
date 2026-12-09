document.querySelectorAll('#content img').forEach((image) => {
  const markSquareImage = () => {
    if (!image.naturalWidth || !image.naturalHeight) return;

    const aspectRatio = image.naturalWidth / image.naturalHeight;
    if (Math.abs(aspectRatio - 1) <= 0.02) {
      image.classList.add('story-image--square');
    }
  };

  if (image.complete) {
    markSquareImage();
  } else {
    image.addEventListener('load', markSquareImage, { once: true });
  }
});
