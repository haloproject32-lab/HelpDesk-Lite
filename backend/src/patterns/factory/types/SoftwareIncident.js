module.exports = function SoftwareIncident({ title, description, priority, reporter }) {
  return {
    type: 'software',
    title,
    description,
    priority,
    reporter,
    category: 'Aplicaciones',
    slaHours: 24
  };
};