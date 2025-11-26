/**
 * تعيين اتجاه الصفحة
 * @param {string} direction - اتجاه الصفحة ('ltr' أو 'rtl')
 */
export function setDirection(direction) {
  document.documentElement.setAttribute('dir', direction)
  document.documentElement.setAttribute('lang', direction === 'rtl' ? 'ar' : 'en')
}
