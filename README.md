# Amer Karim - Work, Energy and Power

The work and energy chapter of the Thanawiya mechanics course as a working page: work at an angle,
kinetic energy, potential energy and the fall that turns one into the other, power, efficiency and the
braking distance of a car.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **W = F d cos(theta)**: at 60 degrees the work halves, at 90 degrees it is zero, at 180 it is negative,
  which is the point students lose marks on.
- **KE = 1/2 m v^2** both ways, and the speed a heavier body needs for the same energy.
- **PE = m g h** with g as an input, and the free-fall speed `v = sqrt(2 g h)`, with the two energies
  shown side by side and their difference (which comes out zero).
- **Power** as energy over time, and **efficiency** as a fraction and a percentage.
- **Braking distance**: the kinetic energy over the braking force, with the doubling of the speed shown
  next to it so the factor of four is visible.
- Refusals: a zero mass, time or force, and text that is not a number raise a clear message instead of a
  made-up answer.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/work.test.mjs` - the suite.

## License

MIT, Amer Karim.