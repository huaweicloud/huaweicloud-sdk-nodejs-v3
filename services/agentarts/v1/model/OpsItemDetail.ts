import { OpsTurn } from './OpsTurn';


export class OpsItemDetail {
    public id?: string;
    public turns?: Array<OpsTurn>;
    private 'created_at'?: Date;
    private 'updated_at'?: Date;
    public constructor() { 
    }
    public withId(id: string): OpsItemDetail {
        this['id'] = id;
        return this;
    }
    public withTurns(turns: Array<OpsTurn>): OpsItemDetail {
        this['turns'] = turns;
        return this;
    }
    public withCreatedAt(createdAt: Date): OpsItemDetail {
        this['created_at'] = createdAt;
        return this;
    }
    public set createdAt(createdAt: Date  | undefined) {
        this['created_at'] = createdAt;
    }
    public get createdAt(): Date | undefined {
        return this['created_at'];
    }
    public withUpdatedAt(updatedAt: Date): OpsItemDetail {
        this['updated_at'] = updatedAt;
        return this;
    }
    public set updatedAt(updatedAt: Date  | undefined) {
        this['updated_at'] = updatedAt;
    }
    public get updatedAt(): Date | undefined {
        return this['updated_at'];
    }
}