import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminProduit } from './admin-produit';

describe('AdminProduit', () => {
  let component: AdminProduit;
  let fixture: ComponentFixture<AdminProduit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminProduit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminProduit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
