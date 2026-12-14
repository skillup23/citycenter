const COUNTER_ID = 95623671;

export function reachGoal(goalName, params) {
  if (typeof window === 'undefined') return;

  if (typeof window.ym === 'function') {
    if (params) {
      window.ym(COUNTER_ID, 'reachGoal', goalName, params);
    } else {
      window.ym(COUNTER_ID, 'reachGoal', goalName);
    }
  }
}
