const toggleButton = document.getElementById('toggle-btn')
const sidebar = document.getElementById('sidebar')

function toggleSidebar(){
  sidebar.classList.toggle('close')
  toggleButton.classList.toggle('rotate')
  closeAllSubMenus()
}

function toggleSubMenu(button){
  // Đóng tất cả các menu cha khác trước khi mở menu hiện tại
  if(!button.nextElementSibling.classList.contains('show')){
    closeAllSubMenus()
  }
  button.nextElementSibling.classList.toggle('show')
  button.classList.toggle('rotate')

  // Nếu sidebar đang đóng thì mở ra
  if(sidebar.classList.contains('close')){
    sidebar.classList.toggle('close')
    toggleButton.classList.toggle('rotate')
  }
}

function toggleSubMenu1(button){
  // Đóng tất cả các submenu cùng cấp (các nút dropdown trong cùng một menu cha)
  const parentLi = button.closest('li')
  const parentUl = parentLi.parentElement
  if(parentUl){
    const siblingLis = parentUl.querySelectorAll(':scope > li')
    siblingLis.forEach(li => {
      if(li !== parentLi){
        const siblingButton = li.querySelector('.dropdown-btn')
        if(siblingButton && siblingButton.classList.contains('rotate')){
          siblingButton.classList.remove('rotate')
        }
        const siblingSubMenu = li.querySelector(':scope > ul')
        if(siblingSubMenu && siblingSubMenu.classList.contains('show')){
          siblingSubMenu.classList.remove('show')
        }
      }
    })
  }

  // Toggle submenu hiện tại
  button.nextElementSibling.classList.toggle('show')
  button.classList.toggle('rotate')

  // Nếu sidebar đang đóng thì mở ra
  if(sidebar.classList.contains('close')){
    sidebar.classList.toggle('close')
    toggleButton.classList.toggle('rotate')
  }
}

function closeAllSubMenus(){
  // Đóng tất cả sub-menu (class show) và xoay icon
  Array.from(sidebar.getElementsByClassName('show')).forEach(ul => {
    ul.classList.remove('show')
    if(ul.previousElementSibling && ul.previousElementSibling.classList.contains('dropdown-btn')){
      ul.previousElementSibling.classList.remove('rotate')
    }
  })
}

// Làm click đổi màu chữ cho thẻ a (menu-link)
const links = document.querySelectorAll('.menu-link');
links.forEach(link => {
  link.addEventListener('click', function() {
    links.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});