import { Component, computed, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  templateUrl: './hero-page.html',
  styleUrl: './hero-page.css',
})
export class HeroPageComponent {
  name: WritableSignal<string> = signal('Ironman');
  age: WritableSignal<number> = signal(45);
  description: Signal<string> = computed(() => `${this.name()} - ${this.age()}`);

  changeHero(): void {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  resetForm(): void {
    this.name.set('Ironman');
    this.age.set(45);
  }

  changeAge(): void {
    this.age.set(60);
  }
}
