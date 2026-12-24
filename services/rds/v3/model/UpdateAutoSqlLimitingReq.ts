

export class UpdateAutoSqlLimitingReq {
    private 'cpu_usage'?: number;
    private 'active_sessions'?: number;
    public condition?: string;
    public duration?: number;
    private 'start_time'?: string;
    private 'end_time'?: string;
    private 'session_allow'?: number;
    public user?: Array<string>;
    public db?: Array<string>;
    private 'clear_time'?: number;
    private 'is_keyword'?: boolean;
    private 'max_concurrency'?: number;
    private 'retain_sql_rule'?: boolean;
    private 'kill_session_switch'?: boolean;
    public constructor(duration?: number, startTime?: string, endTime?: string, sessionAllow?: number, clearTime?: number) { 
        this['duration'] = duration;
        this['start_time'] = startTime;
        this['end_time'] = endTime;
        this['session_allow'] = sessionAllow;
        this['clear_time'] = clearTime;
    }
    public withCpuUsage(cpuUsage: number): UpdateAutoSqlLimitingReq {
        this['cpu_usage'] = cpuUsage;
        return this;
    }
    public set cpuUsage(cpuUsage: number  | undefined) {
        this['cpu_usage'] = cpuUsage;
    }
    public get cpuUsage(): number | undefined {
        return this['cpu_usage'];
    }
    public withActiveSessions(activeSessions: number): UpdateAutoSqlLimitingReq {
        this['active_sessions'] = activeSessions;
        return this;
    }
    public set activeSessions(activeSessions: number  | undefined) {
        this['active_sessions'] = activeSessions;
    }
    public get activeSessions(): number | undefined {
        return this['active_sessions'];
    }
    public withCondition(condition: string): UpdateAutoSqlLimitingReq {
        this['condition'] = condition;
        return this;
    }
    public withDuration(duration: number): UpdateAutoSqlLimitingReq {
        this['duration'] = duration;
        return this;
    }
    public withStartTime(startTime: string): UpdateAutoSqlLimitingReq {
        this['start_time'] = startTime;
        return this;
    }
    public set startTime(startTime: string  | undefined) {
        this['start_time'] = startTime;
    }
    public get startTime(): string | undefined {
        return this['start_time'];
    }
    public withEndTime(endTime: string): UpdateAutoSqlLimitingReq {
        this['end_time'] = endTime;
        return this;
    }
    public set endTime(endTime: string  | undefined) {
        this['end_time'] = endTime;
    }
    public get endTime(): string | undefined {
        return this['end_time'];
    }
    public withSessionAllow(sessionAllow: number): UpdateAutoSqlLimitingReq {
        this['session_allow'] = sessionAllow;
        return this;
    }
    public set sessionAllow(sessionAllow: number  | undefined) {
        this['session_allow'] = sessionAllow;
    }
    public get sessionAllow(): number | undefined {
        return this['session_allow'];
    }
    public withUser(user: Array<string>): UpdateAutoSqlLimitingReq {
        this['user'] = user;
        return this;
    }
    public withDb(db: Array<string>): UpdateAutoSqlLimitingReq {
        this['db'] = db;
        return this;
    }
    public withClearTime(clearTime: number): UpdateAutoSqlLimitingReq {
        this['clear_time'] = clearTime;
        return this;
    }
    public set clearTime(clearTime: number  | undefined) {
        this['clear_time'] = clearTime;
    }
    public get clearTime(): number | undefined {
        return this['clear_time'];
    }
    public withIsKeyword(isKeyword: boolean): UpdateAutoSqlLimitingReq {
        this['is_keyword'] = isKeyword;
        return this;
    }
    public set isKeyword(isKeyword: boolean  | undefined) {
        this['is_keyword'] = isKeyword;
    }
    public get isKeyword(): boolean | undefined {
        return this['is_keyword'];
    }
    public withMaxConcurrency(maxConcurrency: number): UpdateAutoSqlLimitingReq {
        this['max_concurrency'] = maxConcurrency;
        return this;
    }
    public set maxConcurrency(maxConcurrency: number  | undefined) {
        this['max_concurrency'] = maxConcurrency;
    }
    public get maxConcurrency(): number | undefined {
        return this['max_concurrency'];
    }
    public withRetainSqlRule(retainSqlRule: boolean): UpdateAutoSqlLimitingReq {
        this['retain_sql_rule'] = retainSqlRule;
        return this;
    }
    public set retainSqlRule(retainSqlRule: boolean  | undefined) {
        this['retain_sql_rule'] = retainSqlRule;
    }
    public get retainSqlRule(): boolean | undefined {
        return this['retain_sql_rule'];
    }
    public withKillSessionSwitch(killSessionSwitch: boolean): UpdateAutoSqlLimitingReq {
        this['kill_session_switch'] = killSessionSwitch;
        return this;
    }
    public set killSessionSwitch(killSessionSwitch: boolean  | undefined) {
        this['kill_session_switch'] = killSessionSwitch;
    }
    public get killSessionSwitch(): boolean | undefined {
        return this['kill_session_switch'];
    }
}