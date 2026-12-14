/******/ (() => { // webpackBootstrap
/*!**************************************!*\
  !*** ./src/create-prototype/view.js ***!
  \**************************************/
/**
 * Use this file for JavaScript code that you want to run in the front-end
 * on posts/pages that contain this block.
 *
 * When this file is defined as the value of the `viewScript` property
 * in `block.json` it will be enqueued on the front end of the site.
 *
 * Example:
 *
 * ```js
 * {
 *   "viewScript": "file:./view.js"
 * }
 * ```
 *
 * If you're not making any changes to this file because your project doesn't need any
 * JavaScript running in the front-end, then you should delete this file and remove
 * the `viewScript` property from `block.json`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/#view-script
 */

document.querySelectorAll('.wp-block-create-block-create-prototype').forEach(block => {
  const options = block.querySelectorAll('.container-option');
  const activeContainer = block.querySelector('.active-container');
  const logoUpload = block.querySelector('.logo-upload');
  const brandInput = block.querySelector('.brand-name-input');
  const brandDisplay = block.querySelector('.brand-name-display');
  const logoDisplay = block.querySelector('.logo-display');
  options.forEach(option => {
    option.addEventListener('click', () => {
      options.forEach(o => o.classList.remove('active'));
      option.classList.add('active');
      activeContainer.src = option.dataset.src;
    });
  });
  logoUpload.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      logoDisplay.src = ev.target.result;
      logoDisplay.style.display = 'block';
      brandDisplay.textContent = '';
      brandInput.value = '';
    };
    reader.readAsDataURL(file);
  });
  brandInput.addEventListener('input', e => {
    brandDisplay.textContent = e.target.value || 'Ditt varumärke';
    logoDisplay.style.display = 'none';
    logoDisplay.src = '';
  });
});
/******/ })()
;
//# sourceMappingURL=view.js.map