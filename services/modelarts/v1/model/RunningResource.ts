import { Value } from './Value';


export class RunningResource {
    public infer?: Value;
    public notebook?: Value;
    public train?: Value;
    public warmUpTask?: Value;
    private 'x-infer'?: Value;
    public rl?: Value;
    public sum?: Value;
    public constructor() { 
    }
    public withInfer(infer: Value): RunningResource {
        this['infer'] = infer;
        return this;
    }
    public withNotebook(notebook: Value): RunningResource {
        this['notebook'] = notebook;
        return this;
    }
    public withTrain(train: Value): RunningResource {
        this['train'] = train;
        return this;
    }
    public withWarmUpTask(warmUpTask: Value): RunningResource {
        this['warmUpTask'] = warmUpTask;
        return this;
    }
    public withXInfer(xInfer: Value): RunningResource {
        this['x-infer'] = xInfer;
        return this;
    }
    public set xInfer(xInfer: Value  | undefined) {
        this['x-infer'] = xInfer;
    }
    public get xInfer(): Value | undefined {
        return this['x-infer'];
    }
    public withRl(rl: Value): RunningResource {
        this['rl'] = rl;
        return this;
    }
    public withSum(sum: Value): RunningResource {
        this['sum'] = sum;
        return this;
    }
}