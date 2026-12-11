import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const W = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("work is force times distance along the force", () => {
  close(W.work(10, 5), 50, 1e-12, "no angle given means the force is along the motion");
  close(W.work(10, 5, 60), 25, 1e-12, "at sixty degrees the work halves");
  close(W.work(10, 5, 90), 0, 1e-9, "a force at right angles does no work");
  close(W.work(10, 5, 180), -50, 1e-9, "a force against the motion takes energy away");
});

test("kinetic energy and the speed it implies", () => {
  close(W.kineticEnergy(2, 3), 9, 1e-12, "two kilograms at three metres a second");
  close(W.speedFromKE(9, 2), 3, 1e-12, "and back to the speed");
  close(W.massFromKE(9, 3), 2, 1e-12, "and back to the mass");
  assert.throws(() => W.kineticEnergy(0, 3), /أكبر من صفر/);
});

test("potential energy and the height it implies", () => {
  close(W.potentialEnergy(2, 5), 2 * 9.8 * 5, 1e-12, "with g = 9.8");
  close(W.potentialEnergy(2, 5, 10), 100, 1e-12, "with g given as ten");
  close(W.heightFromPE(98, 2), 5, 1e-12, "and back to the height");
});

test("a fall turns height into speed, and the two energies agree", () => {
  close(W.speedFromFall(5), Math.sqrt(2 * 9.8 * 5), 1e-12, "five metres of fall");
  close(W.heightForSpeed(Math.sqrt(2 * 9.8 * 5)), 5, 1e-12, "and back to the height");
  const b = W.fallBalance(3, 5);
  close(b.difference, 0, 1e-9, "the kinetic energy at the bottom equals the potential energy at the top");
});

test("power is energy over time, and force times speed", () => {
  close(W.power(600, 300), 2, 1e-12, "600 joules in five minutes");
  close(W.powerFromForce(20, 3), 60, 1e-12, "twenty newtons at three metres a second");
  close(W.energyFromPower(60, 10), 600, 1e-12, "and back to the energy");
});

test("efficiency is the useful energy over the energy put in", () => {
  close(W.efficiency(300, 400), 0.75, 1e-12, "three quarters");
  close(W.efficiencyPercent(300, 400), 75, 1e-12, "as a percentage");
  assert.throws(() => W.efficiency(300, 0), /أكبر من صفر/);
});

test("braking distance is the kinetic energy over the braking force", () => {
  close(W.brakingDistance(1000, 20, 5000), 40, 1e-12, "a tonne at twenty metres a second against five kilonewtons");
  close(W.brakingDistance(1000, 40, 5000), 160, 1e-9, "twice the speed is four times the distance");
});

test("nonsense input is refused, not guessed", () => {
  assert.throws(() => W.work("abc", 5), /مش رقم/);
  assert.throws(() => W.power(0, 10), /أكبر من صفر/);
  assert.throws(() => W.work(10, 5, "x"), /مش رقم/);
});