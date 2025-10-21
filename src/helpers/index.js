export const componentData = {
    "Метан": { M: 16.04, rho: 0.717 },
    "Етан": { M: 30.07, rho: 1.26 },
    "Пропан": { M: 44.10, rho: 2.01 },
    "Ізобутан": { M: 58.12, rho: 2.51 },
    "Н-Бутан": { M: 58.12, rho: 2.48 },
    "Ізопентан": { M: 72.15, rho: 3.03 },
    "Н-Пентан": { M: 72.15, rho: 2.95 },
    "Гексани": { M: 86.00, rho: 3.50 },
};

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

// Масова → Обʼємна (для зрідженого газу)
export function massToVolume(massFractions) {
    const numerator = {};
    let denom = 0;
    for (const comp in massFractions) {
        numerator[comp] = massFractions[comp] / componentData[comp].rho;
        denom += numerator[comp];
    }
    const result = {};
    for (const comp in numerator) result[comp] = numerator[comp] / denom;
    return result;
}

// Обʼємна → Масова (для зрідженого газу)
export function volumeToMass(volumeFractions) {
    const numerator = {};
    let denom = 0;
    for (const comp in volumeFractions) {
        numerator[comp] = volumeFractions[comp] * componentData[comp].rho;
        denom += numerator[comp];
    }
    const result = {};
    for (const comp in numerator) result[comp] = numerator[comp] / denom;
    return result;
}

// Молярна → Обʼємна через масову
export function molarToVolume(molarFractions) {
    return massToVolume(molarToMass(molarFractions));
}

// Обʼємна → Молярна через масову
export function volumeToMolar(volumeFractions) {
    return massToMolar(volumeToMass(volumeFractions));
}
