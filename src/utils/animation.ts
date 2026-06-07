export function createParticles(
  container: HTMLElement,
  x: number,
  y: number,
  count: number = 8
): void {
  const colors = ['#FF9F69', '#FFB6C1', '#FFD4B8', '#FF8A4A', '#98D8C8'];
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    const angle = (Math.PI * 2 * i) / count;
    const velocity = 30 + Math.random() * 30;
    const size = 6 + Math.random() * 6;
    
    particle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    `;
    
    document.body.appendChild(particle);
    
    requestAnimationFrame(() => {
      particle.style.transform = `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity - 20}px) scale(0)`;
      particle.style.opacity = '0';
    });
    
    setTimeout(() => particle.remove(), 600);
  }
}

export function animateNumber(
  element: HTMLElement,
  start: number,
  end: number,
  duration: number = 300
): void {
  const startTime = performance.now();
  
  function update(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (end - start) * easeOut);
    
    element.textContent = current.toString();
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}
