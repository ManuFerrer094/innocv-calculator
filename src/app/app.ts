import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CalculatorService } from './calculator.service';
import { CalculationResult, Operation } from './calculator.model';

@Component({
  selector: 'app-root',
  imports: [DecimalPipe, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly calculator = inject(CalculatorService);

  readonly operations = this.calculator.operations;
  readonly result = signal<CalculationResult | null>(null);
  readonly errorMessage = signal('');
  readonly hasResult = computed(() => this.result() !== null && !this.errorMessage());

  firstNumber: string | number = '';
  secondNumber: string | number = '';
  selectedOperation: Operation = 'add';

  calculate(): void {
    this.errorMessage.set('');
    this.result.set(null);

    const firstNumber = this.parseNumber(this.firstNumber);
    const secondNumber = this.parseNumber(this.secondNumber);

    if (firstNumber === null || secondNumber === null) {
      this.errorMessage.set('Please enter two valid numbers.');
      return;
    }

    try {
      const result = this.calculator.calculate({
        firstNumber,
        secondNumber,
        operation: this.selectedOperation,
      });

      this.result.set(result);
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      );
    }
  }

  reset(): void {
    this.firstNumber = '';
    this.secondNumber = '';
    this.selectedOperation = 'add';
    this.result.set(null);
    this.errorMessage.set('');
  }

  private parseNumber(value: string | number): number | null {
    const normalizedValue = String(value).trim();

    if (!normalizedValue) {
      return null;
    }

    const parsedValue = Number(normalizedValue);

    return Number.isFinite(parsedValue) ? parsedValue : null;
  }
}
