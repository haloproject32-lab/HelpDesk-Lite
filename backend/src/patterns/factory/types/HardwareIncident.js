module.exports = function HardwareIncident({ title, description, priority, reporter }) {
  return {
    type: 'hardware',
    title,
    description,
    priority,
    reporter,
    category: 'Equipos',
    slaHours: 16
  };
};