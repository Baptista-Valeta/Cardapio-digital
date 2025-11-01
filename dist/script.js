$(document).ready(function() {
   // Pegar id do elemento usando Jquery
   $('#mobile_btn').on('click', function() {
      $('#mobile_menu').toggleClass('active'); // Para alternar entre adicionar e remover a class active do elemento html
      $('#mobile_btn').find('i').toggleClass('fa-x'); // alterna entre trocar os icones ao clicar-los
      console.log("TEST")
   });

   const sections = $('section'); // Pega todas as seções da página
   const navItems = $('.nav-item'); // Pega todos os itens de navegação

   // Adiciona um evento de scroll na janela
   $(window).on('scroll', () => {
      const header = $('header'); // Seleciona o elemento header
      const scrollPosition = $(window).scrollTop() - header.outerHeight(); // Pega a posição do scroll ajustada pela altura do header

      let activeSectionsIndex = 0;

      if (scrollPosition <= 0) {
         header.css("box-shadow", 'none'); // Adiciona funcionalidades css no javascript
      }else {
         header.css("box-shadow", "5px 1px 5px rgba(0, 0, 0, 0.1)"); // Adiciona sombra ao element header ao rolar a pagina
      }

      sections.each(function(index) {
         const section = $(this);
         const sectionTop = section.offset().top - 96; // Ajusta pela altura do header
         const sectionBottom = sectionTop + section.outerHeight(); // Pega a parte inferior da seção
         
         if(scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            activeSectionsIndex = index;
            return false; // Sai do loop each
         }
      })

      $(navItems[activeSectionsIndex]).addClass('active'); // Remove a classe active de todos os itens de navegação
   })
});