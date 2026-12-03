

export class CompareItemData {
    private 'user_input'?: string;
    private 'user_output'?: string;
    public constructor() { 
    }
    public withUserInput(userInput: string): CompareItemData {
        this['user_input'] = userInput;
        return this;
    }
    public set userInput(userInput: string  | undefined) {
        this['user_input'] = userInput;
    }
    public get userInput(): string | undefined {
        return this['user_input'];
    }
    public withUserOutput(userOutput: string): CompareItemData {
        this['user_output'] = userOutput;
        return this;
    }
    public set userOutput(userOutput: string  | undefined) {
        this['user_output'] = userOutput;
    }
    public get userOutput(): string | undefined {
        return this['user_output'];
    }
}