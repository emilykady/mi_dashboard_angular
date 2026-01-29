import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router'; // Para que no falle el routerLink

// 1. Asegúrate de que el nombre del archivo y la clase sean correctos (con R)
import { SidebatComponent } from './sidebat'; 

describe('SidebarComponent', () => {
  let component: SidebatComponent;
  let fixture: ComponentFixture<SidebatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // 2. Importa el componente con el nombre real
      imports: [SidebatComponent],
      // 3. Añade esto para que los enlaces (routerLink) no den error en el test
      providers: [provideRouter([])] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(SidebatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Usa detectChanges en lugar de whenStable para tests simples
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});