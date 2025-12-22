const items = document.querySelectorAll('.items');

items.forEach(item => {
  const question = item.querySelector('.question');

  question.addEventListener('click', () => {
    items.forEach(i => {
      if(i !== item){
        i.classList.remove('active');
      }
    });
    
    item.classList.toggle('active');
  });
});