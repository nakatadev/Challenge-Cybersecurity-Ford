const clientes = [
  {
    clienteId: "cli_A1B2C3D4",
    nome: "Marina Alves",
    emailMascarado: "m***@email.com",
    telefoneMascarado: "******7890",
    vin: "1FA6P8TH0N5100001",
    marca: "Ford",
    modelo: "Territory",
    versao: "Titanium",
    riscoEvasao: "alto",
    historicoManutencao: [
      { data: "2025-11-10", tipo: "Revisao programada" },
      { data: "2026-03-18", tipo: "Troca de oleo" },
    ],
  },
  {
    clienteId: "cli_E5F6G7H8",
    nome: "Rafael Costa",
    emailMascarado: "r***@email.com",
    telefoneMascarado: "******4321",
    vin: "3FA6P0HD1JR100002",
    marca: "Ford",
    modelo: "Ranger",
    versao: "Limited",
    riscoEvasao: "medio",
    historicoManutencao: [{ data: "2026-01-22", tipo: "Diagnostico preventivo" }],
  },
];

module.exports = {
  clientes,
};

