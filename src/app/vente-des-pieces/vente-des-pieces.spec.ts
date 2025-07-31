import { type ComponentFixture, TestBed } from "@angular/core/testing"
import { FormsModule } from "@angular/forms"
import { VenteDesPieces} from "./vente-des-pieces"

describe("VenteDesPiecesComponent", () => {
  let component: VenteDesPieces
  let fixture: ComponentFixture<VenteDesPieces>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule],
      declarations: [VenteDesPieces],
    }).compileComponents()

    fixture = TestBed.createComponent(VenteDesPieces)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it("should create", () => {
    expect(component).toBeTruthy()
  })

  it("should initialize with default values", () => {
    expect(component.selectedCategory).toBe("")
    expect(component.selectedBrand).toBe("")
    expect(component.searchQuery).toBe("")
    expect(component.viewMode).toBe("grid")
    expect(component.activeTab).toBe("electrique")
  })

  it("should filter parts when category changes", () => {
    const mockEvent = {
      target: { value: "electrique" },
    } as any

    component.onCategoryChange(mockEvent)

    expect(component.selectedCategory).toBe("electrique")
    expect(component.selectedBrand).toBe("")
    expect(component.filteredParts.length).toBeGreaterThan(0)
  })

  it('should show custom category input when "autre" is selected', () => {
    const mockEvent = {
      target: { value: "autre" },
    } as any

    component.onCategoryChange(mockEvent)

    expect(component.showCategoryInput).toBe(true)
    expect(component.selectedCategory).toBe("")
  })

  it("should filter parts by brand when brand changes", () => {
    // First select a category
    component.selectedCategory = "electrique"

    const mockEvent = {
      target: { value: "volvo-elec" },
    } as any

    component.onBrandChange(mockEvent)

    expect(component.selectedBrand).toBe("volvo-elec")
    expect(component.filteredParts.every((part) => part.brandId === "volvo-elec")).toBe(true)
  })

  it("should filter parts by search query", () => {
    component.searchQuery = "alternateur"
    component.onSearchChange()

    expect(
      component.filteredParts.every(
        (part) =>
          part.name.toLowerCase().includes("alternateur") ||
          part.reference.toLowerCase().includes("alternateur") ||
          part.description.toLowerCase().includes("alternateur"),
      ),
    ).toBe(true)
  })

  it("should return available brands for selected category", () => {
    component.selectedCategory = "electrique"
    const brands = component.getAvailableBrands()

    expect(brands.length).toBeGreaterThan(0)
    expect(
      brands.every((brand) => component.categories.find((cat) => cat.id === "electrique")?.brands.includes(brand)),
    ).toBe(true)
  })

  it("should change view mode", () => {
    component.setViewMode("list")
    expect(component.viewMode).toBe("list")

    component.setViewMode("grid")
    expect(component.viewMode).toBe("grid")
  })

  it("should change active tab", () => {
    component.setActiveTab("mecanique")
    expect(component.activeTab).toBe("mecanique")
  })

  it("should select brand from category", () => {
    component.selectBrandFromCategory("electrique", "volvo-elec")

    expect(component.selectedCategory).toBe("electrique")
    expect(component.selectedBrand).toBe("volvo-elec")
    expect(component.showCategoryInput).toBe(false)
    expect(component.showBrandInput).toBe(false)
  })

  it("should add part to cart", () => {
    spyOn(window, "alert")
    const mockPart = {
      id: "test-001",
      name: "Test Part",
      reference: "TEST-001",
      price: 100,
      inStock: true,
      image: "test.jpg",
      description: "Test description",
      brandId: "test-brand",
      categoryId: "test-category",
    }

    component.addToCart(mockPart)

    expect(window.alert).toHaveBeenCalledWith("Test Part ajouté au panier !")
  })

  it("should toggle mobile menu", () => {
    expect(component.mobileMenuOpen).toBe(false)

    component.toggleMobileMenu()
    expect(component.mobileMenuOpen).toBe(true)

    component.toggleMobileMenu()
    expect(component.mobileMenuOpen).toBe(false)
  })

  it("should reset all filters", () => {
    // Set some values
    component.selectedCategory = "electrique"
    component.selectedBrand = "volvo-elec"
    component.searchQuery = "test"
    component.customCategory = "custom"
    component.customBrand = "custom"
    component.showCategoryInput = true
    component.showBrandInput = true

    component.resetFilters()

    expect(component.selectedCategory).toBe("")
    expect(component.selectedBrand).toBe("")
    expect(component.searchQuery).toBe("")
    expect(component.customCategory).toBe("")
    expect(component.customBrand).toBe("")
    expect(component.showCategoryInput).toBe(false)
    expect(component.showBrandInput).toBe(false)
  })

  it("should have correct number of categories", () => {
    expect(component.categories.length).toBe(4)
    expect(component.categories.map((cat) => cat.id)).toEqual(["electrique", "mecanique", "hydraulique", "pneumatique"])
  })

  it("should have correct stats data", () => {
    expect(component.stats.length).toBe(4)
    expect(component.stats[0].text).toBe("Pièces en stock")
    expect(component.stats[1].text).toBe("Délai de livraison")
    expect(component.stats[2].text).toBe("Marques disponibles")
    expect(component.stats[3].text).toBe("Clients satisfaits")
  })
})
