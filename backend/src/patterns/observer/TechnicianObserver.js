class TechnicianObserver {
  update(event) {
    const { type, data } = event;
    if (type === 'created') {
      console.log(`🔔 Incidencia creada: ${data.title} (${data.type})`);
    } else if (type === 'updated') {
      console.log(`🔔 Incidencia actualizada: ${data.id} → estado=${data.status}`);
    }
  }
}

module.exports = TechnicianObserver;