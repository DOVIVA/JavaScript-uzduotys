function bmi(Mark_mass, Mark_height, John_mass, John_height) {
  const mark_bmi = Mark_mass / (Mark_height * Mark_height);
  const john_bmi = John_mass / (John_height * John_height);

  //BMI kiek suprantu indeksas skaiciuojamas ugi pagal metrus, salygoje duoti centimetrai.
  //del to rankiniu budu pakeiciau salyga kitaip reiktu papildoma const pridet su ugio dalinimu is 100

  const who_higher = mark_bmi > john_bmi;

  return "Is Mark's BMI higher than John's? " + who_higher;
}
console.log(bmi(70, 1.85, 68, 1.87));

// ## 2. Mark and John are trying to compare their BMI (Body Mass Index), which is calculated using the formula: BMI = mass / height^2 = mass / (height \* height).(mass in kg and height in meter). Dont use if.

// Write function `compareBMI` whitch takes Mark's and John's mass and height.

// 1. Calculate both their BMIs.
// 2. Create a boolean variable containing information about whether Mark has a higher BMI than John.
// 3. Return a string containing the variable from step 2.

// (Something like "Is Mark's BMI higher than John's? true").

// - Example:
//   - compareBMI(70, 185, 68, 187) --> true
