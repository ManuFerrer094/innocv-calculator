export type Operation = 'add' | 'subtract' | 'multiply' | 'divide';

export interface OperationOption {
  readonly id: Operation;
  readonly label: string;
  readonly symbol: string;
}

export interface CalculationRequest {
  readonly firstNumber: number;
  readonly secondNumber: number;
  readonly operation: Operation;
}

export interface CalculationResult {
  readonly value: number;
  readonly expression: string;
}
