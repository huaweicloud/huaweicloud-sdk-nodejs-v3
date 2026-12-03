

export class CoreGatewayPolicyEngineConfiguration {
    private 'policy_engine_id'?: string;
    private 'policy_engine_name'?: string;
    public mode?: CoreGatewayPolicyEngineConfigurationModeEnum | string;
    public constructor(policyEngineId?: string, policyEngineName?: string, mode?: string) { 
        this['policy_engine_id'] = policyEngineId;
        this['policy_engine_name'] = policyEngineName;
        this['mode'] = mode;
    }
    public withPolicyEngineId(policyEngineId: string): CoreGatewayPolicyEngineConfiguration {
        this['policy_engine_id'] = policyEngineId;
        return this;
    }
    public set policyEngineId(policyEngineId: string  | undefined) {
        this['policy_engine_id'] = policyEngineId;
    }
    public get policyEngineId(): string | undefined {
        return this['policy_engine_id'];
    }
    public withPolicyEngineName(policyEngineName: string): CoreGatewayPolicyEngineConfiguration {
        this['policy_engine_name'] = policyEngineName;
        return this;
    }
    public set policyEngineName(policyEngineName: string  | undefined) {
        this['policy_engine_name'] = policyEngineName;
    }
    public get policyEngineName(): string | undefined {
        return this['policy_engine_name'];
    }
    public withMode(mode: CoreGatewayPolicyEngineConfigurationModeEnum | string): CoreGatewayPolicyEngineConfiguration {
        this['mode'] = mode;
        return this;
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CoreGatewayPolicyEngineConfigurationModeEnum {
    LOG_ONLY = 'LOG_ONLY',
    ENFORCE = 'ENFORCE'
}
