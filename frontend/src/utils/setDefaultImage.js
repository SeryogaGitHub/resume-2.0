import defaultImage from '@img/default.svg';

export const setDefaultImage = (event) => {
  const image = event.target;

  console.log(image);
  image.onerror = null;
  image.src = defaultImage;
  image.classList.add('rotate');
};