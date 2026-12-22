import { TestBed } from '@angular/core/testing';

import { SkeletonListComponent } from './skeleton-list.component';

describe('SkeletonListComponent', () => {
  it('pinta tantos marcadores como se indiquen', () => {
    const fixture = TestBed.createComponent(SkeletonListComponent);
    fixture.componentRef.setInput('count', 3);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelectorAll('nex-skeleton')).toHaveLength(3);
  });
});
