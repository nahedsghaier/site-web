import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppOverviewCard } from './app-overview-card';

describe('AppOverviewCard', () => {
  let component: AppOverviewCard;
  let fixture: ComponentFixture<AppOverviewCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppOverviewCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppOverviewCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
