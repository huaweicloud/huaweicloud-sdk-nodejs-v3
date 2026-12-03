

export class RuntimeConfig {
    private 'execution_time'?: number;
    public concurrency?: number;
    private 'continue_on_exception'?: boolean;
    public constructor(executionTime?: number) { 
        this['execution_time'] = executionTime;
    }
    public withExecutionTime(executionTime: number): RuntimeConfig {
        this['execution_time'] = executionTime;
        return this;
    }
    public set executionTime(executionTime: number  | undefined) {
        this['execution_time'] = executionTime;
    }
    public get executionTime(): number | undefined {
        return this['execution_time'];
    }
    public withConcurrency(concurrency: number): RuntimeConfig {
        this['concurrency'] = concurrency;
        return this;
    }
    public withContinueOnException(continueOnException: boolean): RuntimeConfig {
        this['continue_on_exception'] = continueOnException;
        return this;
    }
    public set continueOnException(continueOnException: boolean  | undefined) {
        this['continue_on_exception'] = continueOnException;
    }
    public get continueOnException(): boolean | undefined {
        return this['continue_on_exception'];
    }
}