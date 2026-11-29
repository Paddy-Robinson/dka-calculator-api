const fs = require("fs");

const anchorPoints = [
  4.81, 10.58, 13.12, 15.09, 17.01, 18.99,
  20.95, 23.02, 24.86, 26.64, 28.94, 31.37,
  33.95, 36.83, 40.19, 44.02, 47.98, 51.94,
  56.01, 60.26, 64.49, 68.58, 72.19, 74.95,
  76.77, 78.30, 80.09, 82.22, 84.22, 85.94,
  87.46, 88.88, 90.24, 91.41, 92.37, 93.11,
  93.67
];

const result = [];

for (let i = 0; i < anchorPoints.length - 1; i++) {
  const start = anchorPoints[i];
  const end = anchorPoints[i + 1];
  const step = (end - start) / 6;

  for (let m = 0; m < 6; m++) {
    result.push(Number((start + step * m).toFixed(3)));
  }
}

result.push(anchorPoints[anchorPoints.length - 1]);

const finalSlope =
  (anchorPoints[36] - anchorPoints[35]) / 6;

for (let month = 217; month <= 228; month++) {
  result.push(
    Number(
      (
        anchorPoints[36] +
        finalSlope * (month - 216)
      ).toFixed(3)
    )
  );
}

fs.writeFileSync(
  "femaleCalculationWeightLimits.json",
  JSON.stringify(result, null, 2)
);

console.log(`Generated ${result.length} values`);