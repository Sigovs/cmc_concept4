/* ============================================================================
   Chicago Motor Cars — Concept 4

   The page has no entrance choreography, no scroll-linked sequence and no
   reveal system. That is the decision, not an omission: the subject is a
   stationary object in a still room, and a page whose headline is "some cars
   have to be seen standing still" cannot arrive by sliding in from the left.

   This file does exactly one thing, and it is a legibility fix rather than
   an effect: it tells the bar when it has left the hero.

   It also follows the ground: the closing act runs on the dark room tone, and
   a light bar held over it draws exactly the hard edge this rule exists to
   stop — so the bar takes that chapter's ground from the moment its own bottom
   edge reaches it.

   Splitting "the page moved" from "the header has left the section it opened
   over" matters because a bar that goes opaque early draws a hard horizontal
   edge through whatever it is crossing — on a full-height hero, through a
   letterform, for the entire length of the scroll. The threshold is the exact
   position at which the two bottom edges meet.

   With this script blocked the bar simply stays transparent and every route
   in it remains legible, because ink over the sweep measures 6.05:1 and ink
   over the floor measures 10.8:1. Nothing is hidden and nothing waits.
   ========================================================================= */

(function () {
  'use strict';

  var bar  = document.getElementById('bar');
  var hero = document.getElementById('hero');
  var dark = document.querySelector('.act');   // the closing act, where the ground changes
  if (!bar || !hero) return;

  var threshold = 0;
  var darkAt = Infinity;
  var ticking = false;

  function measure() {
    threshold = Math.max(0, hero.offsetHeight - bar.offsetHeight);
    darkAt = dark ? dark.offsetTop - bar.offsetHeight : Infinity;
  }

  function apply() {
    var y = window.scrollY;
    bar.classList.toggle('is-past', y >= threshold);
    bar.classList.toggle('is-dark', y >= darkAt);
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(apply);
  }

  measure();
  apply();

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); apply(); }, { passive: true });
})();
