//employees array

const employees = [
  { name: "Ashton", hourlyRate: 25, hoursWorked: 36 },
  { name: "Jessica", hourlyRate: 18, hoursWorked: 38 },
  { name: "Grace", hourlyRate: 30, hoursWorked: 45 },
];

//calc base pay

function calculateBasePay(rate, hours) {
  let basePay = 0;
  if (hours <= 40) {
    basePay = hours * rate;
  } else {
    basePay = 40 * rate;
  }

  return basePay;
}

// calc overtime pay

function calculateOvertimePay(rate, hours) {
  let overtimePay = 0;

  if (hours > 40) {
    let overtimeHours = hours - 40;
    overtimePay = overtimeHours * (rate * 1.5);
  } else {
    overtimePay = 0;
  }

  return overtimePay;
}

//calc taxes

function calculateTaxes(grossPay) {
  return grossPay * 0.15;
}

//payroll

function processPayroll(employee) {
  const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
  const overtimePay = calculateOvertimePay(
    employee.hourlyRate,
    employee.hoursWorked
  );
  const grossPay = basePay + overtimePay;
  const netPay = grossPay - calculateTaxes(grossPay);

  return {
    name: employee.name,
    basePay,
    overtimePay,
    grossPay,
    netPay,
  };
}

//loop

for (let employee of employees) {
  const payroll = processPayroll(employee);
  console.log(payroll);
}
