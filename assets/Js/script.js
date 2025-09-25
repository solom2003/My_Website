// تفعيل الرابط الحالي في القائمة
function setActive(link) {
  // حفظ الرابط في التخزين المحلي
  localStorage.setItem('activePage', link.getAttribute('href'));
}

// عند تحميل الصفحة، يتم تفعيل العنصر المناسب تلقائيًا
window.onload = function() {
  const links = document.querySelectorAll('.navbar a');
  const currentPage = localStorage.getItem('activePage');

  links.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
};
