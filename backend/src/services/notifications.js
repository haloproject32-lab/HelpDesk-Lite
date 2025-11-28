const IncidentSubject = require('../patterns/observer/IncidentSubject');
const TechnicianObserver = require('../patterns/observer/TechnicianObserver');

const subject = new IncidentSubject();
subject.subscribe(new TechnicianObserver());

module.exports = {
  notify: (event) => subject.notify(event)
};