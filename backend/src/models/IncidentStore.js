// Simula una base de datos en memoria
const incidents = [];

const newId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const IncidentStore = {
  list() {
    return incidents;
  },
  get(id) {
    return incidents.find(i => i.id === id);
  },
  create(data) {
    const incident = { id: newId(), status: 'nuevo', createdAt: new Date().toISOString(), ...data };
    incidents.push(incident);
    return incident;
  },
  update(id, patch) {
    const index = incidents.findIndex(i => i.id === id);
    if (index === -1) return null;
    incidents[index] = { ...incidents[index], ...patch, updatedAt: new Date().toISOString() };
    return incidents[index];
  }
};

module.exports = IncidentStore;