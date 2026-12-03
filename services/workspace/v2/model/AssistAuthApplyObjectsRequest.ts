import { ApplyObjectsForStrategy } from './ApplyObjectsForStrategy';


export class AssistAuthApplyObjectsRequest {
    public add?: Array<ApplyObjectsForStrategy>;
    private 'delete'?: Array<ApplyObjectsForStrategy>;
    private 'config_id'?: string;
    public constructor() { 
    }
    public withAdd(add: Array<ApplyObjectsForStrategy>): AssistAuthApplyObjectsRequest {
        this['add'] = add;
        return this;
    }
    public withDelete(_delete: Array<ApplyObjectsForStrategy>): AssistAuthApplyObjectsRequest {
        this['delete'] = _delete;
        return this;
    }
    public set _delete(_delete: Array<ApplyObjectsForStrategy>  | undefined) {
        this['delete'] = _delete;
    }
    public get _delete(): Array<ApplyObjectsForStrategy> | undefined {
        return this['delete'];
    }
    public withConfigId(configId: string): AssistAuthApplyObjectsRequest {
        this['config_id'] = configId;
        return this;
    }
    public set configId(configId: string  | undefined) {
        this['config_id'] = configId;
    }
    public get configId(): string | undefined {
        return this['config_id'];
    }
}