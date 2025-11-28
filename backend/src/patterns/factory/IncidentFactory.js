const NetworkIncident = require('./types/NetworkIncident');
const SoftwareIncident = require('./types/SoftwareIncident');
const HardwareIncident = require('./types/HardwareIncident');
const SecurityIncident = require('./types/SecurityIncident');

class IncidentFactory {
  static create({ type, title, description, priority, reporter }) {
    switch (type.toLowerCase()) {
      case 'network': return NetworkIncident({ title, description, priority, reporter });
      case 'software': return SoftwareIncident({ title, description, priority, reporter });
      case 'hardware': return HardwareIncident({ title, description, priority, reporter });
      case 'security': return SecurityIncident({ title, description, priority, reporter });
      default: throw new Error(`Tipo no soportado: ${type}`);
    }
  }
}

module.exports = IncidentFactory;