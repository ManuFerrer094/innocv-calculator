import { TestBed } from '@angular/core/testing';
import { CalculatorService } from './calculator.service';

describe('CalculatorService', () => {
  let service: CalculatorService;

  beforeEach(() => {
    service = TestBed.inject(CalculatorService);
  });

  it('should add two numbers', () => {
    const result = service.calculate({
      firstNumber: 10,
      secondNumber: 5,
      operation: 'add',
    });

    expect(result.value).toBe(15);
    expect(result.expression).toBe('10 + 5');
  });

  it('should subtract two numbers', () => {
    const result = service.calculate({
      firstNumber: 10,
      secondNumber: 5,
      operation: 'subtract',
    });

    expect(result.value).toBe(5);
    expect(result.expression).toBe('10 - 5');
  });

  it('should multiply two numbers', () => {
    const result = service.calculate({
      firstNumber: 10,
      secondNumber: 5,
      operation: 'multiply',
    });

    expect(result.value).toBe(50);
    expect(result.expression).toBe('10 x 5');
  });

  it('should divide two numbers', () => {
    const result = service.calculate({
      firstNumber: 10,
      secondNumber: 5,
      operation: 'divide',
    });

    expect(result.value).toBe(2);
    expect(result.expression).toBe('10 / 5');
  });

  it('should reject division by zero', () => {
    expect(() =>
      service.calculate({
        firstNumber: 10,
        secondNumber: 0,
        operation: 'divide',
      }),
    ).toThrow('Division by zero is not allowed.');
  });
});
