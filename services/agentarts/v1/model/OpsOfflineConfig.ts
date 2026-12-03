import { OpsEvaluatorConfigInfo } from './OpsEvaluatorConfigInfo';


export class OpsOfflineConfig {
    private 'evaluator_config'?: Array<OpsEvaluatorConfigInfo>;
    public constructor(evaluatorConfig?: Array<OpsEvaluatorConfigInfo>) { 
        this['evaluator_config'] = evaluatorConfig;
    }
    public withEvaluatorConfig(evaluatorConfig: Array<OpsEvaluatorConfigInfo>): OpsOfflineConfig {
        this['evaluator_config'] = evaluatorConfig;
        return this;
    }
    public set evaluatorConfig(evaluatorConfig: Array<OpsEvaluatorConfigInfo>  | undefined) {
        this['evaluator_config'] = evaluatorConfig;
    }
    public get evaluatorConfig(): Array<OpsEvaluatorConfigInfo> | undefined {
        return this['evaluator_config'];
    }
}