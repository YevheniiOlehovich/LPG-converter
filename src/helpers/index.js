// export const componentData = {
//     "Метан": { M: 16.04, rho: 0.717 },
//     "Етан": { M: 30.07, rho: 1.26 },
//     "Пропан": { M: 44.10, rho: 2.01 },
//     "Ізобутан": { M: 58.12, rho: 2.51 },
//     "Н-Бутан": { M: 58.12, rho: 2.48 },
//     "Ізопентан": { M: 72.15, rho: 3.03 },
//     "Н-Пентан": { M: 72.15, rho: 2.95 },
//     "Гексани": { M: 86.00, rho: 3.50 },
// };

// // Масова → Молярна
// export function massToMolar(massFractions) {
//     const numerator = {};
//     let denom = 0;
//     for (const comp in massFractions) {
//         numerator[comp] = massFractions[comp] / componentData[comp].M;
//         denom += numerator[comp];
//     }
//     const result = {};
//     for (const comp in numerator) result[comp] = numerator[comp] / denom;
//     return result;
// }

// // Молярна → Масова
// export function molarToMass(molarFractions) {
//     const numerator = {};
//     let denom = 0;
//     for (const comp in molarFractions) {
//         numerator[comp] = molarFractions[comp] * componentData[comp].M;
//         denom += numerator[comp];
//     }
//     const result = {};
//     for (const comp in numerator) result[comp] = numerator[comp] / denom;
//     return result;
// }

// // Масова → Обʼємна (для зрідженого газу)
// export function massToVolume(massFractions) {
//     const numerator = {};
//     let denom = 0;
//     for (const comp in massFractions) {
//         numerator[comp] = massFractions[comp] / componentData[comp].rho;
//         denom += numerator[comp];
//     }
//     const result = {};
//     for (const comp in numerator) result[comp] = numerator[comp] / denom;
//     return result;
// }

// // Обʼємна → Масова (для зрідженого газу)
// export function volumeToMass(volumeFractions) {
//     const numerator = {};
//     let denom = 0;
//     for (const comp in volumeFractions) {
//         numerator[comp] = volumeFractions[comp] * componentData[comp].rho;
//         denom += numerator[comp];
//     }
//     const result = {};
//     for (const comp in numerator) result[comp] = numerator[comp] / denom;
//     return result;
// }

// // Молярна → Обʼємна через масову
// export function molarToVolume(molarFractions) {
//     return massToVolume(molarToMass(molarFractions));
// }

// // Обʼємна → Молярна через масову
// export function volumeToMolar(volumeFractions) {
//     return massToMolar(volumeToMass(volumeFractions));
// }





import { densityTable } from "./densityTable.js";

export const componentData = {
  "Метан": { M: 16.04 },
  "Етан": { M: 30.07 },
  "Пропан": { M: 44.10 },
  "Ізобутан": { M: 58.12 },
  "Н-Бутан": { M: 58.12 },
  "Ізопентан": { M: 72.15 },
  "Н-Пентан": { M: 72.15 },
  "Гексани": { M: 86.00 },
};

// 🔹 Маппінг компонентів на ключі у densityTable
const densityKeys = {
  "Метан": "methane_gas",
  "Етан": "ethane_liquid",
  "Пропан": "propane_liquid",
  "Ізобутан": "isobutane_liquid",
  "Н-Бутан": "n_butane_liquid",
  "Ізопентан": "isopentane_liquid",
  "Н-Пентан": "n_pentane_liquid",
  "Гексани": "n_hexane_liquid",
};

// 🔹 Інтерполяція густини за температурою
function getDensity(component, temperature) {
  const key = densityKeys[component];
  // знаходимо сусідні температури
  let lower = densityTable[0];
  let upper = densityTable[densityTable.length - 1];

  for (let i = 0; i < densityTable.length - 1; i++) {
    const t1 = densityTable[i].temperature_celsius;
    const t2 = densityTable[i + 1].temperature_celsius;
    if (temperature >= t1 && temperature <= t2) {
      lower = densityTable[i];
      upper = densityTable[i + 1];
      break;
    }
  }

  const t1 = lower.temperature_celsius;
  const t2 = upper.temperature_celsius;
  const rho1 = lower.densities_kg_m3[key];
  const rho2 = upper.densities_kg_m3[key];

  // лінійна інтерполяція
  const rho = rho1 + ((rho2 - rho1) * (temperature - t1)) / (t2 - t1);
  return rho;
}

// Масова → Молярна
export function massToMolar(massFractions) {
  const numerator = {};
  let denom = 0;
  for (const comp in massFractions) {
    numerator[comp] = massFractions[comp] / componentData[comp].M;
    denom += numerator[comp];
  }
  const result = {};
  for (const comp in numerator) result[comp] = numerator[comp] / denom;
  return result;
}

// Молярна → Масова
export function molarToMass(molarFractions) {
  const numerator = {};
  let denom = 0;
  for (const comp in molarFractions) {
    numerator[comp] = molarFractions[comp] * componentData[comp].M;
    denom += numerator[comp];
  }
  const result = {};
  for (const comp in numerator) result[comp] = numerator[comp] / denom;
  return result;
}

// Масова → Обʼємна з урахуванням температури
export function massToVolume(massFractions, temperature) {
  const numerator = {};
  let denom = 0;
  for (const comp in massFractions) {
    const rho = getDensity(comp, temperature);
    numerator[comp] = massFractions[comp] / rho;
    denom += numerator[comp];
  }
  const result = {};
  for (const comp in numerator) result[comp] = numerator[comp] / denom;
  return result;
}

// Обʼємна → Масова з урахуванням температури
export function volumeToMass(volumeFractions, temperature) {
  const numerator = {};
  let denom = 0;
  for (const comp in volumeFractions) {
    const rho = getDensity(comp, temperature);
    numerator[comp] = volumeFractions[comp] * rho;
    denom += numerator[comp];
  }
  const result = {};
  for (const comp in numerator) result[comp] = numerator[comp] / denom;
  return result;
}

// Молярна → Обʼємна через масову
export function molarToVolume(molarFractions, temperature) {
  return massToVolume(molarToMass(molarFractions), temperature);
}

// Обʼємна → Молярна через масову
export function volumeToMolar(volumeFractions, temperature) {
  return massToMolar(volumeToMass(volumeFractions, temperature));
}
