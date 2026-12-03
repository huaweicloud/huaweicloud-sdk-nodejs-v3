

export class CreateCoreCodeInterpreterRequestBodyRootCaCertificates {
    public name?: string;
    public id?: string;
    public constructor(name?: string, id?: string) { 
        this['name'] = name;
        this['id'] = id;
    }
    public withName(name: string): CreateCoreCodeInterpreterRequestBodyRootCaCertificates {
        this['name'] = name;
        return this;
    }
    public withId(id: string): CreateCoreCodeInterpreterRequestBodyRootCaCertificates {
        this['id'] = id;
        return this;
    }
}