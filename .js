const enviarDatos = async () => {
  const response = await fetch('TU_URL_DE_API/generar-canvas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      estudiante: "Tu Nombre",
      materia: "Matemáticas",
      prompt: "Hacer ejercicios de derivadas",
      fecha_inicio: "21/04",
      fecha_fin: "25/04"
    }),
  });

  if (response.ok) {
    const blob = await response.blob();
    // Aquí usas expo-sharing o expo-file-system para guardar/ver el PDF
  }
};