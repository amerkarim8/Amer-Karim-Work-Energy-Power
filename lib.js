// Amer Karim Work, Energy and Power - work, kinetic and potential energy, power, efficiency (no DOM)
(function (root) {
  'use strict';
  var G = 9.8;

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function nonNeg(v, name) {
    var n = real(v, name);
    if (n < 0) throw new Error('القيمة ' + name + ' مش ممكن تكون سالبة');
    return n;
  }

  // W = F d cos(theta), the angle between the force and the displacement, in degrees
  function work(force, distance, angleDeg) {
    var th = angleDeg === undefined ? 0 : real(angleDeg, 'الزاوية') * Math.PI / 180;
    return pos(force, 'القوة') * pos(distance, 'الإزاحة') * Math.cos(th);
  }

  function kineticEnergy(mass, speed) {
    return 0.5 * pos(mass, 'الكتلة') * pos(speed, 'السرعة') * pos(speed, 'السرعة');
  }
  function speedFromKE(ke, mass) {
    return Math.sqrt(2 * pos(ke, 'الطاقة الحركية') / pos(mass, 'الكتلة'));
  }
  function massFromKE(ke, speed) {
    return 2 * pos(ke, 'الطاقة الحركية') / (pos(speed, 'السرعة') * pos(speed, 'السرعة'));
  }

  function potentialEnergy(mass, height, g) {
    var gg = g === undefined ? G : pos(g, 'g');
    return pos(mass, 'الكتلة') * gg * pos(height, 'الارتفاع');
  }
  function heightFromPE(pe, mass, g) {
    var gg = g === undefined ? G : pos(g, 'g');
    return pos(pe, 'طاقة الوضع') / (pos(mass, 'الكتلة') * gg);
  }

  // Free fall: the speed gained from a height, and the height that gives a speed
  function speedFromFall(height, g) {
    var gg = g === undefined ? G : pos(g, 'g');
    return Math.sqrt(2 * gg * pos(height, 'الارتفاع'));
  }
  function heightForSpeed(speed, g) {
    var gg = g === undefined ? G : pos(g, 'g');
    return pos(speed, 'السرعة') * pos(speed, 'السرعة') / (2 * gg);
  }

  function power(workJ, seconds) {
    return pos(workJ, 'الشغل') / pos(seconds, 'الزمن');
  }
  function powerFromForce(force, speed) {
    return pos(force, 'القوة') * pos(speed, 'السرعة');
  }
  function energyFromPower(powerW, seconds) {
    return pos(powerW, 'القدرة') * pos(seconds, 'الزمن');
  }

  // Efficiency as a fraction and as a percentage
  function efficiency(usefulJ, inputJ) {
    return pos(usefulJ, 'الطاقة المفيدة') / pos(inputJ, 'الطاقة الداخلة');
  }
  function efficiencyPercent(usefulJ, inputJ) {
    return efficiency(usefulJ, inputJ) * 100;
  }

  // Braking: the work the brakes must do, and the distance for a given braking force
  function brakingDistance(mass, speed, force) {
    return kineticEnergy(mass, speed) / pos(force, 'قوة الفرملة');
  }

  // The energy balance of a fall with the height it lost, which must come out equal
  function fallBalance(mass, height, g) {
    var gg = g === undefined ? G : pos(g, 'g');
    var pe = potentialEnergy(mass, height, gg);
    var v = speedFromFall(height, gg);
    var ke = kineticEnergy(mass, v);
    return { potentialEnergy: pe, speed: v, kineticEnergy: ke, difference: ke - pe };
  }

  var api = {
    G: G,
    work: work,
    kineticEnergy: kineticEnergy,
    speedFromKE: speedFromKE,
    massFromKE: massFromKE,
    potentialEnergy: potentialEnergy,
    heightFromPE: heightFromPE,
    speedFromFall: speedFromFall,
    heightForSpeed: heightForSpeed,
    power: power,
    powerFromForce: powerFromForce,
    energyFromPower: energyFromPower,
    efficiency: efficiency,
    efficiencyPercent: efficiencyPercent,
    brakingDistance: brakingDistance,
    fallBalance: fallBalance,
    nonNeg: nonNeg
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.WorkEnergy = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);