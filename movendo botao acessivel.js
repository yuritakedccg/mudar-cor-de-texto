document.addEventListener('DOMContentLoaded', () => {
  const accessibilityBtn = document.getElementById('accessibility-btn');
  const accessibilityOptions = document.getElementById('accessibility-options');

  accessibilityBtn.addEventListener('mouseenter', () => {
    accessibilityOptions.classList.remove('hidden');
  });

  // Você também pode adicionar um evento para esconder o menu quando o mouse sair
  // Isso é útil para uma melhor experiência do usuário
  accessibilityBtn.addEventListener('mouseleave', () => {
    // Você pode querer adicionar um pequeno delay aqui para evitar que o menu pisque
    setTimeout(() => {
      accessibilityOptions.classList.add('hidden');
    }, 300); // Esconde depois de 300ms
  });
});