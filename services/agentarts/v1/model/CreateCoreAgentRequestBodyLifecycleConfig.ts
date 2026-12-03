

export class CreateCoreAgentRequestBodyLifecycleConfig {
    private 'idle_session_timeout_sec'?: number;
    private 'max_alive_time_sec'?: number;
    public constructor() { 
    }
    public withIdleSessionTimeoutSec(idleSessionTimeoutSec: number): CreateCoreAgentRequestBodyLifecycleConfig {
        this['idle_session_timeout_sec'] = idleSessionTimeoutSec;
        return this;
    }
    public set idleSessionTimeoutSec(idleSessionTimeoutSec: number  | undefined) {
        this['idle_session_timeout_sec'] = idleSessionTimeoutSec;
    }
    public get idleSessionTimeoutSec(): number | undefined {
        return this['idle_session_timeout_sec'];
    }
    public withMaxAliveTimeSec(maxAliveTimeSec: number): CreateCoreAgentRequestBodyLifecycleConfig {
        this['max_alive_time_sec'] = maxAliveTimeSec;
        return this;
    }
    public set maxAliveTimeSec(maxAliveTimeSec: number  | undefined) {
        this['max_alive_time_sec'] = maxAliveTimeSec;
    }
    public get maxAliveTimeSec(): number | undefined {
        return this['max_alive_time_sec'];
    }
}