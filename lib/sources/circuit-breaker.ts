export interface CircuitState{failures:number;openedAt:number|null;}
export function circuitDecision(state:CircuitState,now:number,threshold=5,cooldownMs=60_000){if(state.failures<threshold)return {allowed:true,probe:false};if(state.openedAt===null)return {allowed:false,probe:false};if(now-state.openedAt>=cooldownMs)return {allowed:true,probe:true};return {allowed:false,probe:false};}
export function recordCircuitSuccess():CircuitState{return {failures:0,openedAt:null};}
export function recordCircuitFailure(state:CircuitState,now:number,threshold=5):CircuitState{const failures=state.failures+1;return {failures,openedAt:failures>=threshold?(state.openedAt??now):null};}
