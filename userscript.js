// ==UserScript==
// @name        Grepobot modificado Nasaki!
// @namespace   Grepobot funcional Nasaki!
// @description Grepobot FREE PARA MANDAR ATAQUES! is a automated script that helps in Grepolis automaticaly!
// @autor       Nasaki
// @version     0.415
// @include     http://*.grepolis.*/*
// @include     https://*.grepolis.*/*
// ==/UserScript==

(function () {

  // Cria elemento <script> para carregar o JS do bot
  var script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = location.protocol + '//cdn.jsdelivr.net/gh/alexandre2017009p-star/bot7u8@5.99/Autobot.js';

  // Cria elemento <link> para carregar o CSS do bot
  var link = document.createElement('link');
  link.type = 'text/css';
  link.rel = 'stylesheet';
  link.href = location.protocol + '//cdn.jsdelivr.net/gh/alexandre2017009p-star/bot7u8@5.99/Autobot.css';

  // Injeta ambos no <head> da página
  var head = document.getElementsByTagName('head')[0];
  head.appendChild(script);
  head.appendChild(link);

  // Marca o head com atributo customizado
  head.setAttribute('xhttps', 1);

})();