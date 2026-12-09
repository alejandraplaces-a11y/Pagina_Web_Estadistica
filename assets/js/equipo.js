(function () {
  "use strict";

  var PERSONAS = {
    genesis: {
      skin: "#EFC19E",
      skinShadow: "#DCA57E",
      hair: "#1B1715",
      shirt: "#8A6B47",
      lips: "#C97A6B",
      peinado: "lateral",
    },
    esther: {
      skin: "#F7D3BE",
      skinShadow: "#E3B69D",
      hair: "#C85A28",
      shirt: "#122620",
      lips: "#C46254",
      peinado: "partido",
      aro: true,
    },
    evelyn: {
      skin: "#F4C9AE",
      skinShadow: "#DFAC8D",
      hair: "#332219",
      shirt: "#1B2631",
      lips: "#BE6B63",
      peinado: "flequillo",
    },
    andrea: {
      skin: "#DF9E74",
      skinShadow: "#C58258",
      hair: "#1C1816",
      shirt: "#234238",
      lips: "#B36355",
      peinado: "largo",
    },
    melany: {
      skin: "#F2C29B",
      skinShadow: "#D8A37A",
      hair: "#5C3822",
      shirt: "#9E7B52",
      lips: "#C26E5E",
      peinado: "moño",
      lentes: true,
    },
  };

  // hairBack y hairFront comparten relleno y se solapan a propósito: la unión no deja huecos.
  var CABELLO = {
    lateral: function (c) {
      return {
        back:
          '<path d="M25 40 C22 62 23 84 30 97 L70 97 C77 84 78 62 75 40 C75 22 63 17 50 17 C37 17 25 22 25 40 Z" fill="' +
          c +
          '"/>',
        front:
          '<path d="M24 44 C24 25 35 17 50 17 C65 17 76 25 76 44 C76 56 75 68 71 77 L65 76 C67 64 67 52 66 43 C61 36 47 34 36 44 C34 53 34 64 35 76 L29 77 C25 68 24 56 24 44 Z" fill="' +
          c +
          '"/>',
      };
    },
    partido: function (c) {
      return {
        back:
          '<path d="M25 40 C21 58 22 78 27 92 C29 96 31 98 34 99 L66 99 C69 98 71 96 73 92 C78 78 79 58 75 40 C75 22 63 17 50 17 C37 17 25 22 25 40 Z" fill="' +
          c +
          '"/>',
        front:
          '<path d="M24 44 C24 25 35 17 50 17 C65 17 76 25 76 44 C76 56 75 68 71 77 L65 76 C67 64 67 52 66 43 C60 39 55 35 50 35 C45 35 40 39 34 43 C33 52 33 64 35 76 L29 77 C25 68 24 56 24 44 Z" fill="' +
          c +
          '"/>',
      };
    },
    flequillo: function (c) {
      return {
        back:
          '<path d="M25 40 C22 62 23 84 30 97 L70 97 C77 84 78 62 75 40 C75 22 63 17 50 17 C37 17 25 22 25 40 Z" fill="' +
          c +
          '"/>',
        front:
          '<path d="M24 44 C24 25 35 17 50 17 C65 17 76 25 76 44 C76 56 75 68 71 77 L65 76 C67 64 66 51 64 44 C58 40 42 40 36 44 C34 51 33 64 35 76 L29 77 C25 68 24 56 24 44 Z" fill="' +
          c +
          '"/>',
      };
    },
    largo: function (c) {
      return {
        back:
          '<path d="M25 40 C22 62 23 86 31 98 L69 98 C77 86 78 62 75 40 C75 22 63 17 50 17 C37 17 25 22 25 40 Z" fill="' +
          c +
          '"/>',
        front:
          '<path d="M24 44 C24 25 35 17 50 17 C65 17 76 25 76 44 C76 58 76 72 72 82 L66 81 C68 68 68 54 67 44 C60 38 55 34 50 34 C45 34 40 38 33 44 C32 54 32 68 34 81 L28 82 C24 72 24 58 24 44 Z" fill="' +
          c +
          '"/>',
      };
    },
    "moño": function (c) {
      return {
        back:
          '<circle cx="50" cy="14" r="10" fill="' +
          c +
          '"/><path d="M25 40 C22 62 23 84 30 97 L70 97 C77 84 78 62 75 40 C75 22 63 17 50 17 C37 17 25 22 25 40 Z" fill="' +
          c +
          '"/>',
        front:
          '<path d="M24 44 C24 25 35 17 50 17 C65 17 76 25 76 44 C76 56 75 66 71 75 L65 74 C67 62 67 50 66 42 C60 36 47 33 36 42 C34 50 34 62 35 74 L29 75 C25 66 24 56 24 44 Z" fill="' +
          c +
          '"/>',
      };
    },
  };

  function avatarSVG(persona, clave) {
    var cabello = CABELLO[persona.peinado](persona.hair);
    var lentes = persona.lentes
      ? '<g stroke="#122620" stroke-width="1.6" fill="rgba(255,255,255,0.22)">' +
        '<rect x="35.5" y="41.5" width="12.5" height="9" rx="4.2"/>' +
        '<rect x="52" y="41.5" width="12.5" height="9" rx="4.2"/>' +
        '<path d="M48 45.5 H52"/>' +
        "</g>"
      : "";
    var aro = persona.aro
      ? '<circle cx="52.6" cy="51.8" r="1.4" stroke="#E0B84C" stroke-width="1.25" fill="none"/>'
      : "";
    var clip = "avatar-clip-" + clave;

    return (
      '<svg class="avatar-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      "<defs><clipPath id=\"" +
      clip +
      '"><circle cx="50" cy="50" r="49"/></clipPath></defs>' +
      '<g clip-path="url(#' +
      clip +
      ')">' +
      cabello.back +
      '<rect x="44.5" y="58" width="11" height="15" rx="5" fill="' +
      persona.skin +
      '"/>' +
      '<path d="M44.5 62 Q50 66 55.5 62 L55.5 65 Q50 69 44.5 65 Z" fill="' +
      persona.skinShadow +
      '" opacity="0.65"/>' +
      '<path d="M23 99 C23 78 34 70 50 70 C66 70 77 78 77 99 Z" fill="' +
      persona.shirt +
      '"/>' +
      '<path d="M42 70 L50 79 L58 70" stroke="#F7F3EB" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="83" r="1.3" fill="#F7F3EB" opacity="0.8"/>' +
      '<path d="M29 75 C23 82 22 90 24 99" stroke="' +
      persona.shirt +
      '" stroke-width="9" stroke-linecap="round"/>' +
      "</g>" +
      '<g class="char-head">' +
      '<ellipse cx="30.5" cy="47.5" rx="3.4" ry="4.5" fill="' +
      persona.skin +
      '"/>' +
      '<ellipse cx="69.5" cy="47.5" rx="3.4" ry="4.5" fill="' +
      persona.skin +
      '"/>' +
      '<path d="M31.5 44 C31.5 32 39 27 50 27 C61 27 68.5 32 68.5 44 C68.5 55 60.5 63.5 50 63.5 C39.5 63.5 31.5 55 31.5 44 Z" fill="' +
      persona.skin +
      '"/>' +
      '<ellipse cx="38.5" cy="51.5" rx="3.8" ry="2.1" fill="#E07A5F" opacity="0.35"/>' +
      '<ellipse cx="61.5" cy="51.5" rx="3.8" ry="2.1" fill="#E07A5F" opacity="0.35"/>' +
      '<path d="M50 45.5 L48.8 51.5 Q50.3 52.8 51.6 51.6" stroke="' +
      persona.skinShadow +
      '" stroke-width="1.5" stroke-linecap="round" fill="none"/>' +
      '<g class="eyes-group">' +
      '<circle cx="42" cy="46" r="2.6" fill="#122620"/>' +
      '<circle cx="58" cy="46" r="2.6" fill="#122620"/>' +
      '<circle cx="42.9" cy="45" r="0.95" fill="#FFFFFF"/>' +
      '<circle cx="58.9" cy="45" r="0.95" fill="#FFFFFF"/>' +
      '<path d="M39.3 45.2 L37.6 44.4" stroke="#122620" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M60.7 45.2 L62.4 44.4" stroke="#122620" stroke-width="1.4" stroke-linecap="round"/>' +
      "</g>" +
      '<path d="M38 41.2 Q42 39.6 46 41.2" stroke="' +
      persona.hair +
      '" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
      '<path d="M54 41.2 Q58 39.6 62 41.2" stroke="' +
      persona.hair +
      '" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
      '<path d="M45.2 55.2 Q50 59.2 54.8 55.2" stroke="' +
      persona.lips +
      '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
      cabello.front +
      lentes +
      aro +
      "</g>" +
      '<g class="waving-arm">' +
      '<path d="M70 76 C78 70 84 62 86 54" stroke="' +
      persona.shirt +
      '" stroke-width="8.5" stroke-linecap="round"/>' +
      '<circle cx="86.5" cy="51" r="5" fill="' +
      persona.skin +
      '"/>' +
      '<path d="M84 46.5 L82.5 43.2 M86.5 46 L86.5 42.5 M89 46.8 L90.8 43.8" stroke="' +
      persona.skin +
      '" stroke-width="1.9" stroke-linecap="round"/>' +
      "</g>" +
      "</svg>"
    );
  }

  document.querySelectorAll(".avatar-wrapper[data-avatar]").forEach(function (wrapper) {
    var clave = wrapper.getAttribute("data-avatar");
    var persona = PERSONAS[clave];
    if (persona) wrapper.innerHTML = avatarSVG(persona, clave);
  });

  document.querySelectorAll(".member-card").forEach(function (card) {
    var temporizador;
    card.addEventListener(
      "touchstart",
      function () {
        card.classList.add("is-waving");
        clearTimeout(temporizador);
        temporizador = setTimeout(function () {
          card.classList.remove("is-waving");
        }, 1800);
      },
      { passive: true }
    );
  });
})();
