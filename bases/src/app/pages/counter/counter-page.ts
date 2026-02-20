import { ChangeDetectionStrategy, Component, signal, WritableSignal } from '@angular/core';

@Component({
  templateUrl: './counter-page.html',
  styleUrl: './counter-page.css',
})
export class CounterPageComponent {
  counter: number = 0;
  counterSignal: WritableSignal<number> = signal(0);

  constructor() {
    setInterval(() => {
      console.log('tick');
      // this.counter += 1;
      this.counterSignal.update((value) => value + 1);
    }, 2000);
  }

  increase(): void {
    this.counter += 1;
    this.counterSignal.update((value) => value + 1);
  }

  decrease(): void {
    this.counter -= 1;
    this.counterSignal.update((value) => value - 1);
  }

  reset(): void {
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
