

export class ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN {
    private 'BusinessScenario'?: Array<string>;
    private 'Category'?: Array<string>;
    private 'Name'?: Array<string>;
    private 'Objective'?: Array<string>;
    private 'TargetType'?: Array<string>;
    public constructor() { 
    }
    public withBusinessScenario(businessScenario: Array<string>): ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN {
        this['BusinessScenario'] = businessScenario;
        return this;
    }
    public set businessScenario(businessScenario: Array<string>  | undefined) {
        this['BusinessScenario'] = businessScenario;
    }
    public get businessScenario(): Array<string> | undefined {
        return this['BusinessScenario'];
    }
    public withCategory(category: Array<string>): ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN {
        this['Category'] = category;
        return this;
    }
    public set category(category: Array<string>  | undefined) {
        this['Category'] = category;
    }
    public get category(): Array<string> | undefined {
        return this['Category'];
    }
    public withName(name: Array<string>): ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN {
        this['Name'] = name;
        return this;
    }
    public set name(name: Array<string>  | undefined) {
        this['Name'] = name;
    }
    public get name(): Array<string> | undefined {
        return this['Name'];
    }
    public withObjective(objective: Array<string>): ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN {
        this['Objective'] = objective;
        return this;
    }
    public set objective(objective: Array<string>  | undefined) {
        this['Objective'] = objective;
    }
    public get objective(): Array<string> | undefined {
        return this['Objective'];
    }
    public withTargetType(targetType: Array<string>): ShowOpsEvaluatorTemplateResponseBodyTemplateTagsZhCN {
        this['TargetType'] = targetType;
        return this;
    }
    public set targetType(targetType: Array<string>  | undefined) {
        this['TargetType'] = targetType;
    }
    public get targetType(): Array<string> | undefined {
        return this['TargetType'];
    }
}