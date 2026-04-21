import { Injectable } from '@angular/core';
import {
  CalculationRequest,
  CalculationResult,
  Operation,
  OperationOption,
} from './calculator.model';

@Injectable({ providedIn: 'root' })
export class CalculatorService {
  readonly operations: readonly OperationOption[] = [
    { id: 'add', label: 'Add', symbol: '+' },
    { id: 'subtract', label: 'Subtract', symbol: '-' },
    { id: 'multiply', label: 'Multiply', symbol: 'x' },
    { id: 'divide', label: 'Divide', symbol: '/' },
  ];

  calculate(request: CalculationRequest): CalculationResult {
    const { firstNumber, secondNumber, operation } = request;
    const symbol = this.getOperationSymbol(operation);
    const value = this.applyOperation(firstNumber, secondNumber, operation);

    return {
      value,
      expression: `${this.formatNumber(firstNumber)} ${symbol} ${this.formatNumber(secondNumber)}`,
    };
  }

  private applyOperation(firstNumber: number, secondNumber: number, operation: Operation): number {
    switch (operation) {
      case 'add':
        return firstNumber + secondNumber;
      case 'subtract':
        return firstNumber - secondNumber;
      case 'multiply':
        return firstNumber * secondNumber;
      case 'divide':
        if (secondNumber === 0) {
          throw new Error('Division by zero is not allowed.');
        }

        return firstNumber / secondNumber;
      default:
        return this.assertNever(operation);
    }
  }

  private getOperationSymbol(operation: Operation): string {
    return this.operations.find((option) => option.id === operation)?.symbol ?? '?';
  }

  private formatNumber(value: number): string {
    return Number.isInteger(value) ? value.toString() : value.toFixed(4).replace(/\.?0+$/, '');
  }

  private assertNever(value: never): never {
    throw new Error(`Unsupported operation: ${value}`);
  }
}
