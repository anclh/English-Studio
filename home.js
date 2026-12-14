function redirectLessonLink(){
  if(/^#(?:lessons|review|lesson-\d+\/(?:cards|list|quiz))$/.test(location.hash)){
    location.replace('lessons.html'+location.hash);
  }
}
window.addEventListener('hashchange',redirectLessonLink);
redirectLessonLink();
