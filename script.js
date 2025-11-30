document.addEventListener('DOMContentLoaded', function () {
  const colorBox = document.getElementById('color-box');
  const changeColorBtn = document.getElementById('change-color-btn');

  if (!colorBox || !changeColorBtn) return;

  function getRandomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  }

  changeColorBtn.addEventListener('click', function () {
    const color = getRandomColor();
    colorBox.style.backgroundColor = color;
  });
});
