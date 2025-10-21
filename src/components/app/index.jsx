import { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Container,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
} from "@mui/material";

import {
  massToMolar,
  molarToMass,
  massToVolume,
  volumeToMass,
  molarToVolume,
  volumeToMolar,
} from "../../helpers/index.js";

// 🔹 Додали Метан і Гексани
const components = [
  "Метан",
  "Етан",
  "Пропан",
  "Ізобутан",
  "Н-Бутан",
  "Ізопентан",
  "Н-Пентан",
  "Гексани",
];

const dataTypes = ["масові", "молярні", "обʼємні"];

export default function App() {
  const [values, setValues] = useState({
    масові: {},
    молярні: {},
    "обʼємні": {},
  });

  const [selectedType, setSelectedType] = useState("масові");

  const formatValue = (num) => +(num * 100).toFixed(5); // дроби → %

  const handleChange = (type, name, value) => {
    if (/^\d*\.?\d*$/.test(value)) {
      const updated = { ...values[type], [name]: value };
      let newValues = { ...values, [type]: updated };

      const inputFractions = Object.fromEntries(
        Object.entries(updated).map(([k, v]) => [k, parseFloat(v) / 100 || 0])
      );

      if (type === "масові") {
        newValues.молярні = Object.fromEntries(
          Object.entries(massToMolar(inputFractions)).map(([k, v]) => [k, formatValue(v)])
        );
        newValues["обʼємні"] = Object.fromEntries(
          Object.entries(massToVolume(inputFractions)).map(([k, v]) => [k, formatValue(v)])
        );
      } else if (type === "молярні") {
        newValues.масові = Object.fromEntries(
          Object.entries(molarToMass(inputFractions)).map(([k, v]) => [k, formatValue(v)])
        );
        newValues["обʼємні"] = Object.fromEntries(
          Object.entries(molarToVolume(inputFractions)).map(([k, v]) => [k, formatValue(v)])
        );
      } else if (type === "обʼємні") {
        newValues.масові = Object.fromEntries(
          Object.entries(volumeToMass(inputFractions)).map(([k, v]) => [k, formatValue(v)])
        );
        newValues.молярні = Object.fromEntries(
          Object.entries(volumeToMolar(inputFractions)).map(([k, v]) => [k, formatValue(v)])
        );
      }

      setValues(newValues);
    }
  };

  const orderedTypes = [
    selectedType,
    ...dataTypes.filter((t) => t !== selectedType),
  ];

  const sumColumn = (type) => {
    const vals = Object.values(values[type] || []).map((v) => parseFloat(v) || 0);
    return vals.reduce((a, b) => a + b, 0).toFixed(5);
  };

  const getColumnTitle = (type) => {
    const capitalized = type[0].toUpperCase() + type.slice(1);
    return `${capitalized}, %`;
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 2 }}>
      <Paper elevation={2} sx={{ p: 2, borderRadius: 1 }}>
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          sx={{ fontWeight: 600, fontSize: "1.2rem" }}
        >
          Конвертер розрахунку компонентного складу для зрідженого газу
        </Typography>

        <Box sx={{ mt: 2, mb: 2, maxWidth: 300 }}>
          <FormControl fullWidth size="small">
            <InputLabel id="data-type-label">Тип вихідних даних</InputLabel>
            <Select
              labelId="data-type-label"
              value={selectedType}
              label="Тип вихідних даних"
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {dataTypes.map((t) => (
                <MenuItem key={t} value={t}>
                  {t[0].toUpperCase() + t.slice(1)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        <Grid container spacing={1}>
          {orderedTypes.map((type) => (
            <Grid item xs={12} md={4} key={type}>
              <Typography
                variant="subtitle1"
                sx={{ mb: 1, textAlign: "center", fontSize: "0.95rem", fontWeight: 500 }}
              >
                {getColumnTitle(type)}
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {components.map((name) => (
                  <TextField
                    key={name}
                    label={name}
                    size="small"
                    value={values[type][name] || ""}
                    onChange={(e) => handleChange(type, name, e.target.value)}
                    variant="outlined"
                    inputProps={{ inputMode: "decimal", pattern: "[0-9.]*" }}
                    disabled={type !== selectedType}
                  />
                ))}
              </Box>

              <Typography
                variant="subtitle2"
                sx={{ mt: 0.5, textAlign: "center", fontSize: "0.85rem", fontWeight: 500 }}
              >
                Сума: {sumColumn(type)} %
              </Typography>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Container>
  );
}
