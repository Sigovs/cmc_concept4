/* =============================================================================
   CONCEPT 4 — the collection switch.

   One control, four cars. Switching changes the standing subject, the record in
   the rail, the name set behind the car and the specification column. The room
   never changes, because the room is the argument: every one of them is
   standing on Chicago Motor Cars' own floor.

   Keyboard: the collection is ONE tab stop, not four. Arrow keys move between
   cars, Home and End jump to the ends — the roving-tabindex pattern, so a
   keyboard visitor passes the collection in a single step and steps into it
   only if they want it.
   ========================================================================== */
(function () {
  'use strict';

  var CARS = [
    {
      id: 'regera',
      year: '2021', model: 'Regera', make: 'Koenigsegg', poster: 'REGERA',
      say: 'A direct-drive hybrid coupe from Ängelholm, finished in silver over black. ' +
           'Standing on the West Chicago floor.',
      spec: [
        'Twin-turbocharged V8 with three electric motors',
        'Direct Drive — single fixed ratio, no gearbox',
        'Carbon fibre monocoque',
        'Two seats, coupe',
        'Silver over black leather',
      ],
    },
    {
      id: 'svj',
      year: '2021', model: 'Aventador SVJ Roadster', make: 'Lamborghini', poster: 'AVENTADOR',
      say: 'The open version of Sant’Agata’s last naturally aspirated V12 car. ' +
           'Roof panels stow in the front compartment.',
      spec: [
        'Naturally aspirated 6.5-litre V12',
        'Seven-speed ISR, all-wheel drive',
        'ALA active aerodynamics',
        'Two seats, roadster',
        'Carbon roof panels, stowable',
      ],
    },
    {
      id: '812',
      year: '2023', model: '812 GTS', make: 'Ferrari', poster: '812 GTS',
      say: 'Maranello’s front-engined V12 with the roof folded away — the open ' +
           'car in a line that runs back to the 365 Daytona.',
      spec: [
        'Naturally aspirated 6.5-litre V12',
        'Seven-speed dual clutch, rear-wheel drive',
        'Retractable hardtop',
        'Two seats, spider',
        'Front-engined, transaxle layout',
      ],
    },
    {
      id: 'gt2rs',
      year: '2018', model: '911 GT2 RS', make: 'Porsche', poster: 'GT2 RS',
      say: 'The rear-wheel-drive, twin-turbocharged end of the 991 line, ' +
           'specified with the Weissach package.',
      spec: [
        'Twin-turbocharged 3.8-litre flat six',
        'Seven-speed PDK, rear-wheel drive',
        'Weissach package — magnesium wheels',
        'Two seats, coupe',
        'Rear-engined',
      ],
    },
  ];

  var picks = [].slice.call(document.querySelectorAll('.pick'));
  var stands = [].slice.call(document.querySelectorAll('.stand img'));
  var rooms = [].slice.call(document.querySelectorAll('.scene__media .ground'));
  var steps = [].slice.call(document.querySelectorAll('.step__car img'));
  if (!picks.length) return;

  var elYear = document.querySelector('.rec__year');
  var elModel = document.querySelector('.rec__model');
  var elMake = document.querySelector('.rec__make');
  var elSay = document.querySelector('.rec__say');
  var elPosterName = document.querySelector('.poster__name');
  var elPosterYear = document.querySelector('.poster__year');
  var elSpecList = document.querySelector('.spec__list');
  var live = document.getElementById('c4-live');

  var at = 0;

  /* the long names have to fit the frame they are set in — the poster is one
     line and a nine-letter name is not a six-letter one */
  function fit(name) {
    var n = name.replace(/\s/g, '').length;
    return n >= 9 ? '.60' : n >= 7 ? '.74' : n >= 6 ? '.90' : '1';
  }

  function show(i, moveFocus) {
    if (i < 0) i = CARS.length - 1;
    if (i >= CARS.length) i = 0;
    at = i;
    var c = CARS[i];

    picks.forEach(function (p, n) {
      var on = n === i;
      p.setAttribute('aria-current', on ? 'true' : 'false');
      p.tabIndex = on ? 0 : -1;
    });
    stands.forEach(function (img, n) { img.classList.toggle('is-on', n === i); });
    rooms.forEach(function (img, n) { img.classList.toggle('is-on', n === i); });
    steps.forEach(function (img, n) { img.classList.toggle('is-on', n === i); });

    elYear.textContent = c.year;
    elModel.textContent = c.model;
    elMake.textContent = c.make;
    elSay.textContent = c.say;
    elPosterName.textContent = c.poster;
    elPosterName.style.setProperty('--fit', fit(c.poster));
    elPosterYear.textContent = c.year;

    elSpecList.innerHTML = '';
    c.spec.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      elSpecList.appendChild(li);
    });

    if (live) live.textContent = c.year + ' ' + c.make + ' ' + c.model + ' — standing now.';
    if (moveFocus) picks[i].focus();
  }

  picks.forEach(function (p, i) {
    p.addEventListener('click', function () { show(i, false); });
  });

  /* one tab stop for the whole collection */
  var set = document.querySelector('.coll__set');
  set.addEventListener('keydown', function (e) {
    var k = e.key, next = null;
    if (k === 'ArrowRight' || k === 'ArrowDown') next = at + 1;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') next = at - 1;
    else if (k === 'Home') next = 0;
    else if (k === 'End') next = CARS.length - 1;
    if (next === null) return;
    e.preventDefault();
    show(next, true);
  });

  /* the rail's two arrows step the same collection */
  var prev = document.querySelector('.step__btn--prev');
  var nextBtn = document.querySelector('.step__btn--next');
  if (prev) prev.addEventListener('click', function () { show(at - 1, false); });
  if (nextBtn) nextBtn.addEventListener('click', function () { show(at + 1, false); });

  show(0, false);
}());
