module.exports = function SecurityIncident({ title, description, priority, reporter }) {
  return {
    type: 'security',
    title,
    description,
    priority,
    reporter,
    category: 'Seguridad',
    slaHours: 4
  };
};