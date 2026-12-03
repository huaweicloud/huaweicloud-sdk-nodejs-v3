import { ApplyObjectsForStrategy } from './ApplyObjectsForStrategy';


export class CreateAssistAuthMethodConfigRequestBody {
    public name?: string;
    public priority?: number;
    private 'auth_type'?: string;
    private 'access_mode'?: string;
    private 'apply_objects'?: Array<ApplyObjectsForStrategy>;
    public description?: string;
    public enabled?: boolean;
    public constructor() { 
    }
    public withName(name: string): CreateAssistAuthMethodConfigRequestBody {
        this['name'] = name;
        return this;
    }
    public withPriority(priority: number): CreateAssistAuthMethodConfigRequestBody {
        this['priority'] = priority;
        return this;
    }
    public withAuthType(authType: string): CreateAssistAuthMethodConfigRequestBody {
        this['auth_type'] = authType;
        return this;
    }
    public set authType(authType: string  | undefined) {
        this['auth_type'] = authType;
    }
    public get authType(): string | undefined {
        return this['auth_type'];
    }
    public withAccessMode(accessMode: string): CreateAssistAuthMethodConfigRequestBody {
        this['access_mode'] = accessMode;
        return this;
    }
    public set accessMode(accessMode: string  | undefined) {
        this['access_mode'] = accessMode;
    }
    public get accessMode(): string | undefined {
        return this['access_mode'];
    }
    public withApplyObjects(applyObjects: Array<ApplyObjectsForStrategy>): CreateAssistAuthMethodConfigRequestBody {
        this['apply_objects'] = applyObjects;
        return this;
    }
    public set applyObjects(applyObjects: Array<ApplyObjectsForStrategy>  | undefined) {
        this['apply_objects'] = applyObjects;
    }
    public get applyObjects(): Array<ApplyObjectsForStrategy> | undefined {
        return this['apply_objects'];
    }
    public withDescription(description: string): CreateAssistAuthMethodConfigRequestBody {
        this['description'] = description;
        return this;
    }
    public withEnabled(enabled: boolean): CreateAssistAuthMethodConfigRequestBody {
        this['enabled'] = enabled;
        return this;
    }
}