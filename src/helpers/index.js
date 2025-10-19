export const componentData = {
    "Етан": { M: 30.07, rho: 1.26 }, 
    "Пропан": { M: 44.10, rho: 2.01 },
    "Ізобутан": { M: 58.12, rho: 2.51 },
    "Н-Бутан": { M: 58.12, rho: 2.48 },
    "Ізопентан": { M: 72.15, rho: 3.03 },
    "Н-Пентан": { M: 72.15, rho: 2.95 },
    };

// Масова → Молярна (в частках)
export function massToMolar(massFractions) {
    const numerator = {};
    let denominator = 0;

    for (const comp in massFractions) {
        numerator[comp] = massFractions[comp] / componentData[comp].M;
        denominator += numerator[comp];
    }

    const molarFractions = {};
    for (const comp in numerator) {
        molarFractions[comp] = numerator[comp] / denominator;
    }

    return molarFractions;
}

// Молярна → Масова
export function molarToMass(molarFractions) {
    const numerator = {};
    let denominator = 0;

    for (const comp in molarFractions) {
        numerator[comp] = molarFractions[comp] * componentData[comp].M;
        denominator += numerator[comp];
    }

    const massFractions = {};
    for (const comp in numerator) {
        massFractions[comp] = numerator[comp] / denominator;
    }

    return massFractions;
}

// Масова → Обʼємна
export function massToVolume(massFractions) {
    const numerator = {};
    let denominator = 0;

    for (const comp in massFractions) {
        numerator[comp] = massFractions[comp] / componentData[comp].rho;
        denominator += numerator[comp];
    }

    const volumeFractions = {};
    for (const comp in numerator) {
        volumeFractions[comp] = numerator[comp] / denominator;
    }

    return volumeFractions;
}

// Обʼємна → Масова
export function volumeToMass(volumeFractions) {
    const numerator = {};
    let denominator = 0;

    for (const comp in volumeFractions) {
        numerator[comp] = volumeFractions[comp] * componentData[comp].rho;
        denominator += numerator[comp];
    }

    const massFractions = {};
    for (const comp in numerator) {
        massFractions[comp] = numerator[comp] / denominator;
    }

    return massFractions;
}

// Молярна ↔ Обʼємна через масову
export function molarToVolume(molarFractions) {
    return massToVolume(molarToMass(molarFractions));
}

export function volumeToMolar(volumeFractions) {
    return massToMolar(volumeToMass(volumeFractions));
}
