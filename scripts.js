// Basic interactivity: menu toggle and footer year
document.addEventListener('DOMContentLoaded', function(){
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav');

  if(menuBtn){
    menuBtn.addEventListener('click', function(){
      if(nav.style.display === 'flex'){
        nav.style.display = '';
      } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '8px';
      }
    });
  }

  // set year in footer
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // Fallback: if profile image missing, use generated initials avatar
  const avatar = document.getElementById('avatar');
  avatar.addEventListener('error', function(){
    avatar.style.display = 'none';
    const parent = avatar.parentElement;
    const initials = document.createElement('div');
    initials.textContent = 'J M';
    initials.style.width = '64px';
    initials.style.height = '64px';
    initials.style.display = 'inline-flex';
    initials.style.alignItems = 'center';
    initials.style.justifyContent = 'center';
    initials.style.background = '#111827';
    initials.style.color = '#fff';
    initials.style.borderRadius = '12px';
    initials.style.fontWeight = '600';
    parent.insertBefore(initials, parent.firstChild);
  });
});
