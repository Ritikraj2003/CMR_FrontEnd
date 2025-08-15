import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterLeadComponent } from './master-lead.component';

describe('MasterLeadComponent', () => {
  let component: MasterLeadComponent;
  let fixture: ComponentFixture<MasterLeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MasterLeadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MasterLeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
