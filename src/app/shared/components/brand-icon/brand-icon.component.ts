import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type BrandIconName = 'github' | 'linkedin';

// Iconos de marca que nex-icon no tiene (Simple Icons, CC0)
@Component({
  selector: 'app-brand-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  styleUrl: './brand-icon.component.scss',
  host: { 'aria-hidden': 'true', '[style.--brand-icon]': 'url()' }
})
export class BrandIconComponent {

  readonly name = input.required<BrandIconName>();

  protected readonly url = computed(() => `url(/assets/icons/${this.name()}.svg)`);

}
