import { OpsEvaluatorVariableMapping } from './OpsEvaluatorVariableMapping';


export class OpsEvaluatorConfigInfo {
    private 'evaluator_id'?: string;
    private 'evaluator_version'?: string;
    private 'evaluator_name'?: string;
    private 'evaluator_variable_mapping'?: { [key: string]: OpsEvaluatorVariableMapping; };
    public constructor(evaluatorId?: string, evaluatorVersion?: string, evaluatorName?: string, evaluatorVariableMapping?: { [key: string]: OpsEvaluatorVariableMapping; }) { 
        this['evaluator_id'] = evaluatorId;
        this['evaluator_version'] = evaluatorVersion;
        this['evaluator_name'] = evaluatorName;
        this['evaluator_variable_mapping'] = evaluatorVariableMapping;
    }
    public withEvaluatorId(evaluatorId: string): OpsEvaluatorConfigInfo {
        this['evaluator_id'] = evaluatorId;
        return this;
    }
    public set evaluatorId(evaluatorId: string  | undefined) {
        this['evaluator_id'] = evaluatorId;
    }
    public get evaluatorId(): string | undefined {
        return this['evaluator_id'];
    }
    public withEvaluatorVersion(evaluatorVersion: string): OpsEvaluatorConfigInfo {
        this['evaluator_version'] = evaluatorVersion;
        return this;
    }
    public set evaluatorVersion(evaluatorVersion: string  | undefined) {
        this['evaluator_version'] = evaluatorVersion;
    }
    public get evaluatorVersion(): string | undefined {
        return this['evaluator_version'];
    }
    public withEvaluatorName(evaluatorName: string): OpsEvaluatorConfigInfo {
        this['evaluator_name'] = evaluatorName;
        return this;
    }
    public set evaluatorName(evaluatorName: string  | undefined) {
        this['evaluator_name'] = evaluatorName;
    }
    public get evaluatorName(): string | undefined {
        return this['evaluator_name'];
    }
    public withEvaluatorVariableMapping(evaluatorVariableMapping: { [key: string]: OpsEvaluatorVariableMapping; }): OpsEvaluatorConfigInfo {
        this['evaluator_variable_mapping'] = evaluatorVariableMapping;
        return this;
    }
    public set evaluatorVariableMapping(evaluatorVariableMapping: { [key: string]: OpsEvaluatorVariableMapping; }  | undefined) {
        this['evaluator_variable_mapping'] = evaluatorVariableMapping;
    }
    public get evaluatorVariableMapping(): { [key: string]: OpsEvaluatorVariableMapping; } | undefined {
        return this['evaluator_variable_mapping'];
    }
}