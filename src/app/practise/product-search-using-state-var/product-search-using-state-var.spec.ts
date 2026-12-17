import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductSearchUsingStateVar } from './product-search-using-state-var';

describe('ProductSearchUsingStateVar', () => {
  let component: ProductSearchUsingStateVar;
  let fixture: ComponentFixture<ProductSearchUsingStateVar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductSearchUsingStateVar],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductSearchUsingStateVar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
