module.exports = function NetworkIncident({ title, description, priority, reporter }) {
  return {
    type: 'network',
    title,
    description,
    priority,
    reporter,
    category: 'Infraestructura',
    slaHours: 8
  };
};