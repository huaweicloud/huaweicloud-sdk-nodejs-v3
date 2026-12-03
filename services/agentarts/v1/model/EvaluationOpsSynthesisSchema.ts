

export class EvaluationOpsSynthesisSchema {
    public name?: string;
    public description?: string;
    private 'synthesis_requirement'?: string;
    public constructor(name?: string) { 
        this['name'] = name;
    }
    public withName(name: string): EvaluationOpsSynthesisSchema {
        this['name'] = name;
        return this;
    }
    public withDescription(description: string): EvaluationOpsSynthesisSchema {
        this['description'] = description;
        return this;
    }
    public withSynthesisRequirement(synthesisRequirement: string): EvaluationOpsSynthesisSchema {
        this['synthesis_requirement'] = synthesisRequirement;
        return this;
    }
    public set synthesisRequirement(synthesisRequirement: string  | undefined) {
        this['synthesis_requirement'] = synthesisRequirement;
    }
    public get synthesisRequirement(): string | undefined {
        return this['synthesis_requirement'];
    }
}