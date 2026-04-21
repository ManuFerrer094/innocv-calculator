import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should calculate a selected operation', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstNumber = 7;
    app.secondNumber = 6;
    app.selectedOperation = 'multiply';
    app.calculate();

    expect(app.result()?.value).toBe(42);
    expect(app.errorMessage()).toBe('');
  });

  it('should show an error for invalid numbers', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstNumber = '10';
    app.secondNumber = '';
    app.calculate();

    expect(app.result()).toBeNull();
    expect(app.errorMessage()).toBe('Please enter two valid numbers.');
  });

  it('should reset the calculator state', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    app.firstNumber = '9';
    app.secondNumber = '3';
    app.selectedOperation = 'divide';
    app.calculate();
    app.reset();

    expect(app.firstNumber).toBe('');
    expect(app.secondNumber).toBe('');
    expect(app.selectedOperation).toBe('add');
    expect(app.result()).toBeNull();
    expect(app.errorMessage()).toBe('');
  });
});
