import { UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  templateUrl: './hero-page.component.html',
  styleUrls: ['./hero-page.component.css'],
  imports: [UpperCasePipe],
})
export class HeroPageComponent {
  title: string = 'Hero Page';
  description: string = 'This is the hero page of the application.';
  name = signal('Ironman');
  age = signal(45);

  heroDescription= computed(() => {
    return `${this.name()} - ${this.age()}`;
  });

  capitalizedName = computed(() => {
    return this.name().toUpperCase();
  });


  changeHero(){
    this.name.set('Spiderman');
    this.age.set(22);
  }
  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }
  changeAge() {
    this.age.set(this.age() + 15);
  }
}
