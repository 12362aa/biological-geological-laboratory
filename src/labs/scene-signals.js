// One clock for the diagram, WebGL view, readouts and optional sound cues.
// Weak keys avoid keeping old lessons and their drawings alive.
const listeners = new WeakMap(), latest = new WeakMap();
export function watchScene(host, callback) {
  listeners.set(host, callback);
  if (latest.has(host)) callback(latest.get(host));
  return () => { if (listeners.get(host) === callback) listeners.delete(host); };
}
export function reportScene(host, state, phase, readings, paused, reason, control) {
  const frame = {state, phase, readings, paused, reason, control};
  latest.set(host, frame);
  listeners.get(host)?.(frame);
}