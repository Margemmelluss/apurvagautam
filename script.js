const answers = {
  code: '“I like turning a small annoyance into something I can use. Give me a repetitive task and I’ll probably start sketching a little app for it.”',
  offline: '“Hand me a mic! I’ve hosted quizzes at New Horizon and helped put on events with Interact. The best part is hearing a whole room get into it.”',
  next: '“Right now I’m doing my A Levels at St. Xavier’s. I want to study computer science and keep building software that people actually reach for.”'
};

const choices = document.querySelector('.choices');
if (choices) {
  const reply = document.getElementById('reply');
  choices.hidden = false;
  choices.addEventListener('click', (event) => {
    const selected = event.target.closest('button[data-topic]');
    if (!selected) return;
    for (const button of choices.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    reply.textContent = answers[selected.dataset.topic];
    reply.classList.remove('reply-in');
    requestAnimationFrame(() => requestAnimationFrame(() => reply.classList.add('reply-in')));
  });
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('checkpoint-in');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.25 });
  document.querySelectorAll('.timeline li').forEach((checkpoint) => observer.observe(checkpoint));
}
