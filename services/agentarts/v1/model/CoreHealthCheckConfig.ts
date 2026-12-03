import { CoreRunLivenessProbeConfig } from './CoreRunLivenessProbeConfig';
import { CoreRunWarmUpProbeConfig } from './CoreRunWarmUpProbeConfig';


export class CoreHealthCheckConfig {
    public enabled?: boolean;
    public port?: number;
    private 'warm_up_probe'?: CoreRunWarmUpProbeConfig;
    private 'liveness_probe'?: CoreRunLivenessProbeConfig;
    public constructor() { 
    }
    public withEnabled(enabled: boolean): CoreHealthCheckConfig {
        this['enabled'] = enabled;
        return this;
    }
    public withPort(port: number): CoreHealthCheckConfig {
        this['port'] = port;
        return this;
    }
    public withWarmUpProbe(warmUpProbe: CoreRunWarmUpProbeConfig): CoreHealthCheckConfig {
        this['warm_up_probe'] = warmUpProbe;
        return this;
    }
    public set warmUpProbe(warmUpProbe: CoreRunWarmUpProbeConfig  | undefined) {
        this['warm_up_probe'] = warmUpProbe;
    }
    public get warmUpProbe(): CoreRunWarmUpProbeConfig | undefined {
        return this['warm_up_probe'];
    }
    public withLivenessProbe(livenessProbe: CoreRunLivenessProbeConfig): CoreHealthCheckConfig {
        this['liveness_probe'] = livenessProbe;
        return this;
    }
    public set livenessProbe(livenessProbe: CoreRunLivenessProbeConfig  | undefined) {
        this['liveness_probe'] = livenessProbe;
    }
    public get livenessProbe(): CoreRunLivenessProbeConfig | undefined {
        return this['liveness_probe'];
    }
}