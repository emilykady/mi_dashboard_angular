import { ComponentFixture, TestBed } from '@angular/core/testing';

// 1. Asegúrate de que la ruta sea correcta (si añadiste .component úsalo)
import { TopbarComponent } from './topbar'; 

describe('TopbarComponent', () => {
  // 2. Cambia 'Topbar' por 'TopbarComponent' en todas estas líneas
  let component: TopbarComponent;
  let fixture: ComponentFixture<TopbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 3. Aquí también debe ser el nombre completo de la clase
      imports: [TopbarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); 
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});