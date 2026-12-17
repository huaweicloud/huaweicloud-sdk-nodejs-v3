

export class CloudConnectionUsedSceneValue {
    private 'used_scene'?: CloudConnectionUsedSceneValueUsedSceneEnum | string;
    public constructor() { 
    }
    public withUsedScene(usedScene: CloudConnectionUsedSceneValueUsedSceneEnum | string): CloudConnectionUsedSceneValue {
        this['used_scene'] = usedScene;
        return this;
    }
    public set usedScene(usedScene: CloudConnectionUsedSceneValueUsedSceneEnum | string  | undefined) {
        this['used_scene'] = usedScene;
    }
    public get usedScene(): CloudConnectionUsedSceneValueUsedSceneEnum | string | undefined {
        return this['used_scene'];
    }
}

/**
    * @export
    * @enum {string}
    */
export enum CloudConnectionUsedSceneValueUsedSceneEnum {
    VPC = 'vpc',
    ER = 'er'
}
