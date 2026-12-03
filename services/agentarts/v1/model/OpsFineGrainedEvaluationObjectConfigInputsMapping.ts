import { OpsFineGrainedEvaluationObjectConfigInputsMappingWorkflowInput } from './OpsFineGrainedEvaluationObjectConfigInputsMappingWorkflowInput';


export class OpsFineGrainedEvaluationObjectConfigInputsMapping {
    public input?: string;
    private 'workflow_input'?: OpsFineGrainedEvaluationObjectConfigInputsMappingWorkflowInput;
    public constructor() { 
    }
    public withInput(input: string): OpsFineGrainedEvaluationObjectConfigInputsMapping {
        this['input'] = input;
        return this;
    }
    public withWorkflowInput(workflowInput: OpsFineGrainedEvaluationObjectConfigInputsMappingWorkflowInput): OpsFineGrainedEvaluationObjectConfigInputsMapping {
        this['workflow_input'] = workflowInput;
        return this;
    }
    public set workflowInput(workflowInput: OpsFineGrainedEvaluationObjectConfigInputsMappingWorkflowInput  | undefined) {
        this['workflow_input'] = workflowInput;
    }
    public get workflowInput(): OpsFineGrainedEvaluationObjectConfigInputsMappingWorkflowInput | undefined {
        return this['workflow_input'];
    }
}