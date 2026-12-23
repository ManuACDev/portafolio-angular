import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { EMPTY, of } from 'rxjs';
import { AppComponent } from './app.component';
import { FirestoreService } from './core/services/firestore.service';
import { routes } from './app.routes';
import { createSpyObj } from './testing/test-doubles';

describe('AppComponent', () => {
  beforeEach(async () => {
    const firestore = createSpyObj<FirestoreService>([
      'getCollection',
      'getDocumentById',
    ]);
    firestore.getCollection.mockReturnValue(of([]));
    firestore.getDocumentById.mockReturnValue(EMPTY);

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes), { provide: FirestoreService, useValue: firestore }],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renderiza todas las sections del portafolio', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = [
      'app-header',
      'app-about',
      'app-skills',
      'app-experience',
      'app-projects',
      'app-education',
      'app-contact',
    ];
    for (const selector of sections) {
      expect(compiled.querySelector(selector), selector).not.toBeNull();
    }
  });
});
