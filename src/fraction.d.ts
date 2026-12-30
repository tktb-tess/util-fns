export interface RationalData {
    type: 'Rational';
    /** `[numerator, denominator]` */
    value: [string, string];
}
/**
 * Fraction (rational) class
 */
export declare class Rational {
    #private;
    static readonly name = "Rational";
    /**
     *
     * @param numerator
     * @param denominator
     */
    constructor(numerator: bigint, denominator: bigint);
    /**
     * Generates fraction from `number` decimal using continued fraction
     * @param value decimal
     * @param denominatorDigits limit of digits of denominator
     */
    static fromDecimal(value: number, denominatorDigits?: number): Rational;
    /**
     *
     * @returns A fraction multiplied by -1
     */
    minus(): Rational;
    /**
     *
     * @returns Inverse of this fraction
     */
    inverse(): Rational;
    /**
     *
     * @param right
     * @returns `this + right`
     */
    add(right: Rational): Rational;
    /**
     *
     * @param right
     * @returns `this - right`
     */
    substr(right: Rational): Rational;
    /**
     *
     * @param right
     * @returns `this * right`
     */
    multiply(right: Rational): Rational;
    /**
     *
     * @param right
     * @returns `this / right`
     */
    divide(right: Rational): Rational;
    /**
     * Returns mediant
     * @param this `a / b`
     * @param right `c / d`
     * @returns `(a + c) / (b + d)`
     */
    mediant(right: Rational): Rational;
    /**
     * Returns `number` type decimal
     * @returns decimal
     */
    toDecimal(): number;
    /**
     * returns `'numerator/denominator'`
     * @returns string form
     */
    toString(): string;
    valueOf(): number;
    toJSON(): RationalData;
    /**
     * makes instance from RationalData
     * @param data
     * @returns
     */
    static fromData(data: RationalData): Rational;
    /**
     * pases string whose form is `'numerator/denominator'`
     * @param fracStr
     * @returns
     */
    static parse(fracStr: string): Rational;
}
