$(document).ready(function() {
   // Pegar id do elemento usando Jquery
   $('#mobile_btn').on('click', function() {
      $('#mobile_menu').toggleClass('active'); // Para alternar entre adicionar e remover a class active do elemento html
      $('#mobile_btn').find('i').toggleClass('fa-bars fa-x'); // alterna entre trocar os icones ao clicar-los
   });

   const sections = $('section'); // Pega todas as seções da página
   const navItems = $('.nav-item'); // Pega todos os itens de navegação

   // Adiciona um evento de scroll na janela
   $(window).on('scroll', () => {
      const header = $('header'); // Seleciona o elemento header
      const scrollPosition = $(window).scrollTop() - header.outerHeight(); // Pega a posição do scroll ajustada pela altura do header

      // Variavel para armazenar o indice da secao atual
      let activeSectionsIndex = 0;

      if (scrollPosition <= 0) {
         header.css("box-shadow", 'none'); // Adiciona funcionalidades css no javascript
      }else {
         header.css("box-shadow", "5px 1px 5px rgba(0, 0, 0, 0.1)"); // Adiciona sombra ao element header ao rolar a pagina
      }

      // Loop através de cada seção para determinar qual está atualmente visível
      sections.each(function(index) {
         const section = $(this);
         const sectionTop = section.offset().top - header.outerHeight(); // Ajusta pela altura do header
         const sectionBottom = sectionTop + section.outerHeight(); // Pega a parte inferior da seção
         
         if(scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            activeSectionsIndex = index;
            return false; // Sai do loop each
         }
      })

      navItems.removeClass("active"); // Remove a classe active de todos os itens de navegação
      $(navItems[activeSectionsIndex]).addClass('active'); // Remove a classe active de todos os itens de navegação
   }); 

   // Animacoes com Scroll Reveal 
   ScrollReveal().reveal("header", {
      origin: 'top', 
      duration: 2000,
      delay: 300,
      distance: "40%"
   })
   
   ScrollReveal().reveal('#cta, #testmonials_chefe',  {
      origin: 'left',
      duration: 2000,
      delay: 300,
      distance: "30%"
   });

   ScrollReveal().reveal("#banner, #feedbacks, #testmonials_content > .btn-default", {
      origin: 'right',
      TransitionEvent: 'transform 1s ease-in-out',
      duration: 2000,
      delay: 300,
      distance: "30%"
   })

   ScrollReveal().reveal("#menu > .section-title, .section-subtitle, #testmonials_content > h2, h3 ", {
      origin: 'bottom',
      duration: 1000,
      delay: 150,
      distance: '20%'
   })

   ScrollReveal().reveal(".dishes", {
      origin: "bottom",
      duration: 2000,
      delay: 300,
      distance: "30%",
   })

});