import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PeticionesHttp } from './peticiones-http';

describe('PeticionesHttp', () => {
  let component: PeticionesHttp;
  let fixture: ComponentFixture<PeticionesHttp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PeticionesHttp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PeticionesHttp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
