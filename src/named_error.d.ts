export declare class NamedError<EName extends string> extends Error {
    static readonly name = "NamedError";
    readonly errName: EName;
    readonly name: EName;
    constructor(errName: EName, message: string, options?: ErrorOptions);
    toJSON(): {
        name: EName;
        message: string;
        stack: string | undefined;
        cause: string | undefined;
    };
}
