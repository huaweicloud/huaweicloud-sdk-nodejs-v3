import { EvaluationOpsTurn } from './EvaluationOpsTurn';


export class EvaluationOpsSynthesisItem {
    public id?: string;
    public turns?: Array<EvaluationOpsTurn>;
    private 'created_at'?: Date;
    public constructor() { 
    }
    public withId(id: string): EvaluationOpsSynthesisItem {
        this['id'] = id;
        return this;
    }
    public withTurns(turns: Array<EvaluationOpsTurn>): EvaluationOpsSynthesisItem {
        this['turns'] = turns;
        return this;
    }
    public withCreatedAt(createdAt: Date): EvaluationOpsSynthesisItem {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
}