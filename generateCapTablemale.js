const anchorPoints = [
  4.98, 10.95, 13.34, 15.25, 17.13, 18.99, 20.73, 22.43, 24.19,
  25.96, 27.99, 30.11, 32.38, 34.94, 37.93, 41.46, 45.46, 49.84,
  54.42, 58.98, 63.38, 67.56, 71.27, 74.46, 77.26, 80.01, 83.14,
  86.80, 90.88, 95.05, 98.81, 101.80, 103.76, 104.87, 105.71,
  106.58, 107.48
];

const result = [];

// months 0-216
for (let i = 0; i < anchorPoints.length - 1; i++) {
  const start = anchorPoints[i];
  const end = anchorPoints[i + 1];
  const step = (end - start) / 6;

  for (let m = 0; m < 6; m++) {
    result.push(Number((start + step * m).toFixed(3)));
  }
}

// final anchor at month 216
result.push(anchorPoints[anchorPoints.length - 1]);

// extrapolate months 217-228
const finalSlope =
  (anchorPoints[36] - anchorPoints[35]) / 6;

for (let month = 217; month <= 228; month++) {
  const value =
    anchorPoints[36] + finalSlope * (month - 216);

  result.push(Number(value.toFixed(3)));
}

console.log(result.length); // should be 229
console.log(JSON.stringify(result, null, 2));