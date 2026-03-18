function showDeptPage(deptId){
  document.querySelectorAll('.dept-page, .about-page, #departmentsPage').forEach(el => el.style.display = 'none');
  document.getElementById(deptId).style.display = 'block';
  window.scrollTo(0, 0);
}
function showAboutPage(){
  document.querySelectorAll('.dept-page, .about-page, #departmentsPage').forEach(el => el.style.display = 'none');
  document.getElementById('aboutPage').style.display = 'block';
  window.scrollTo(0, 0);
}
function showDepartmentsPage(){
  document.querySelectorAll('.dept-page, .about-page, #departmentsPage').forEach(el => el.style.display = 'none');
  document.getElementById('departmentsPage').style.display = 'block';
  window.scrollTo(0, 0);
}

// تعديل وحذف النقاط الفردية فقط
function editItem(button) {
  const item = button.closest('li');
  const textSpan = item.querySelector('.item-text');
  const currentText = textSpan.textContent.trim().replace(/\.$/, '');
  const newText = prompt("عدّل النص:", currentText);
  if (newText !== null && newText.trim() !== "") {
    textSpan.textContent = newText.trim() + '.';
  }
}

function deleteItem(button) {
  const item = button.closest('li');
  if (confirm("هل أنت متأكد من حذف هذه النقطة؟")) {
    item.remove();
  }
}