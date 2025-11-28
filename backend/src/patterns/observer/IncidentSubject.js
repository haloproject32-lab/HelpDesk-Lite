class IncidentSubject {
  constructor() {
    this.observers = new Set();
  }

  subscribe(observer) {
    this.observers.add(observer);
  }

  notify(event) {
    for (const obs of this.observers) {
      obs.update(event);
    }
  }
}

module.exports = IncidentSubject;