

export class CoreRunLivenessProbeConfig {
    private 'initial_delay_seconds'?: number;
    private 'timeout_seconds'?: number;
    private 'period_seconds'?: number;
    private 'success_threshold'?: number;
    private 'failure_threshold'?: number;
    private 'failure_threshold_seconds'?: number;
    private 'initial_delay_milliseconds'?: number;
    private 'timeout_milliseconds'?: number;
    private 'period_milliseconds'?: number;
    public constructor() { 
    }
    public withInitialDelaySeconds(initialDelaySeconds: number): CoreRunLivenessProbeConfig {
        this['initial_delay_seconds'] = initialDelaySeconds;
        return this;
    }
    public set initialDelaySeconds(initialDelaySeconds: number  | undefined) {
        this['initial_delay_seconds'] = initialDelaySeconds;
    }
    public get initialDelaySeconds(): number | undefined {
        return this['initial_delay_seconds'];
    }
    public withTimeoutSeconds(timeoutSeconds: number): CoreRunLivenessProbeConfig {
        this['timeout_seconds'] = timeoutSeconds;
        return this;
    }
    public set timeoutSeconds(timeoutSeconds: number  | undefined) {
        this['timeout_seconds'] = timeoutSeconds;
    }
    public get timeoutSeconds(): number | undefined {
        return this['timeout_seconds'];
    }
    public withPeriodSeconds(periodSeconds: number): CoreRunLivenessProbeConfig {
        this['period_seconds'] = periodSeconds;
        return this;
    }
    public set periodSeconds(periodSeconds: number  | undefined) {
        this['period_seconds'] = periodSeconds;
    }
    public get periodSeconds(): number | undefined {
        return this['period_seconds'];
    }
    public withSuccessThreshold(successThreshold: number): CoreRunLivenessProbeConfig {
        this['success_threshold'] = successThreshold;
        return this;
    }
    public set successThreshold(successThreshold: number  | undefined) {
        this['success_threshold'] = successThreshold;
    }
    public get successThreshold(): number | undefined {
        return this['success_threshold'];
    }
    public withFailureThreshold(failureThreshold: number): CoreRunLivenessProbeConfig {
        this['failure_threshold'] = failureThreshold;
        return this;
    }
    public set failureThreshold(failureThreshold: number  | undefined) {
        this['failure_threshold'] = failureThreshold;
    }
    public get failureThreshold(): number | undefined {
        return this['failure_threshold'];
    }
    public withFailureThresholdSeconds(failureThresholdSeconds: number): CoreRunLivenessProbeConfig {
        this['failure_threshold_seconds'] = failureThresholdSeconds;
        return this;
    }
    public set failureThresholdSeconds(failureThresholdSeconds: number  | undefined) {
        this['failure_threshold_seconds'] = failureThresholdSeconds;
    }
    public get failureThresholdSeconds(): number | undefined {
        return this['failure_threshold_seconds'];
    }
    public withInitialDelayMilliseconds(initialDelayMilliseconds: number): CoreRunLivenessProbeConfig {
        this['initial_delay_milliseconds'] = initialDelayMilliseconds;
        return this;
    }
    public set initialDelayMilliseconds(initialDelayMilliseconds: number  | undefined) {
        this['initial_delay_milliseconds'] = initialDelayMilliseconds;
    }
    public get initialDelayMilliseconds(): number | undefined {
        return this['initial_delay_milliseconds'];
    }
    public withTimeoutMilliseconds(timeoutMilliseconds: number): CoreRunLivenessProbeConfig {
        this['timeout_milliseconds'] = timeoutMilliseconds;
        return this;
    }
    public set timeoutMilliseconds(timeoutMilliseconds: number  | undefined) {
        this['timeout_milliseconds'] = timeoutMilliseconds;
    }
    public get timeoutMilliseconds(): number | undefined {
        return this['timeout_milliseconds'];
    }
    public withPeriodMilliseconds(periodMilliseconds: number): CoreRunLivenessProbeConfig {
        this['period_milliseconds'] = periodMilliseconds;
        return this;
    }
    public set periodMilliseconds(periodMilliseconds: number  | undefined) {
        this['period_milliseconds'] = periodMilliseconds;
    }
    public get periodMilliseconds(): number | undefined {
        return this['period_milliseconds'];
    }
}